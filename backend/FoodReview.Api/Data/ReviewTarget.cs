using System.Data;
using Dapper;

namespace FoodReview.Api.Data;

internal sealed record ReviewTarget(string Key, int? ReviewId, int PlaceId, string PlaceName)
{
    internal static async Task<ReviewTarget?> FindAsync(IDbConnection conn, string target, IDbTransaction? transaction = null)
    {
        var lockRows = transaction == null ? "" : " FOR SHARE";
        if (int.TryParse(target, out var reviewId) && reviewId > 0)
        {
            var place = await conn.QuerySingleOrDefaultAsync<PublishedPlace>("""
                SELECT p.Id, p.Name, p.Slug
                FROM Reviews r JOIN Places p ON p.Id = r.PlaceId
                WHERE r.Id = @ReviewId AND r.Status = 1 AND p.Status = 1
                """ + lockRows, new { ReviewId = reviewId }, transaction);
            return place == null ? null : new ReviewTarget(reviewId.ToString(), reviewId, place.Id, place.Name);
        }

        var parts = target.Split('-');
        if (parts.Length != 3 || parts[0] != "auto" ||
            !int.TryParse(parts[1], out var placeId) || placeId <= 0 ||
            !int.TryParse(parts[2], out var slot) || slot is < 1 or > 3)
            return null;

        var automaticPlace = await conn.QuerySingleOrDefaultAsync<PublishedPlace>("""
            SELECT Id, Name, Slug FROM Places WHERE Id = @PlaceId AND Status = 1
            """ + lockRows, new { PlaceId = placeId }, transaction);
        return automaticPlace != null && slot <= AutomaticReviewCount(automaticPlace.Slug)
            ? new ReviewTarget($"auto-{placeId}-{slot}", null, placeId, automaticPlace.Name)
            : null;
    }

    private static int AutomaticReviewCount(string slug)
    {
        // Same first seeded draw as automaticReviews.ts.
        uint seed = 2166136261u;
        foreach (var letter in slug.EnumerateRunes())
        {
            uint charCode = (uint)letter.Value;
            if (charCode > 0xffff)
                charCode = 0xd800 + ((charCode - 0x10000) >> 10);
            seed = unchecked((seed ^ charCode) * 16777619u);
        }
        seed = unchecked(seed * 1664525u + 1013904223u);
        return 2 + (int)((seed >> 8) % 2);
    }

    private sealed record PublishedPlace(int Id, string Name, string Slug);
}
