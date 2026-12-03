using System.Data;
using System.Text.Json;
using Dapper;

namespace FoodReview.Api.Data;

internal static class PlaceCatalogSeeder
{
    private sealed record MenuEntry(string Name, decimal? Price, string? Note);

    private sealed record CatalogPlace(
        string Slug, string Name, string Description, string Address, string AreaName,
        string CategorySlug, decimal? PriceMin, decimal? PriceMax, string? OpeningHours,
        double? Latitude, double? Longitude, string? CoverImageUrl, bool IsDemo,
        string? SourceUrl, List<MenuEntry> MenuItems, string? PhotoSourceUrl = null,
        string? PreviousCoverImageUrl = null, string? PreviousAddress = null, string? PreviousSourceUrl = null);

    public static async Task SeedAsync(IDbConnection conn, string contentRoot)
    {
        await using var file = File.OpenRead(Path.Combine(contentRoot, "Data", "catalog.json"));
        var places = await JsonSerializer.DeserializeAsync<List<CatalogPlace>>(file, JsonSerializerOptions.Web)
            ?? throw new InvalidDataException("Không đọc được danh sách quán trong catalog.json.");

        using var transaction = conn.BeginTransaction();
        foreach (var place in places)
        {
            var id = await conn.QuerySingleOrDefaultAsync<int?>(@"
                INSERT INTO Places (Slug, Name, Description, Address, AreaId, CategoryId,
                                    PriceMin, PriceMax, OpeningHours, Latitude, Longitude,
                                    CoverImageUrl, IsDemo, SourceUrl, PhotoSourceUrl, Status)
                SELECT @Slug, @Name, @Description, @Address, a.Id, c.Id,
                       COALESCE(@PriceMin, 0), COALESCE(@PriceMax, 0), @OpeningHours, @Latitude, @Longitude,
                       @CoverImageUrl, @IsDemo, @SourceUrl, @PhotoSourceUrl, 1
                FROM (SELECT Id FROM Areas WHERE Name = @AreaName ORDER BY Id LIMIT 1) a
                CROSS JOIN Categories c
                WHERE c.Slug = @CategorySlug
                ON CONFLICT (Slug) DO NOTHING
                RETURNING Id;", place, transaction);

            if (!id.HasValue)
            {
                await RefreshExistingPlaceAsync(conn, transaction, place);
                continue;
            }

            if (place.MenuItems.Count > 0)
            {
                await conn.ExecuteAsync(@"
                    INSERT INTO MenuItems (PlaceId, Name, Price, Note)
                    VALUES (@PlaceId, @Name, @Price, @Note);",
                    place.MenuItems.Select(item => new { PlaceId = id.Value, item.Name, Price = item.Price ?? 0, item.Note }),
                    transaction);
            }
        }
        transaction.Commit();
    }

    private static Task RefreshExistingPlaceAsync(IDbConnection conn, IDbTransaction transaction, CatalogPlace place)
    {
        // Replace a populated field only when it still matches the earlier catalog value.
        return conn.ExecuteAsync(@"
            UPDATE Places
            SET CoverImageUrl = CASE
                    WHEN NULLIF(CoverImageUrl, '') IS NULL OR CoverImageUrl = @PreviousCoverImageUrl
                    THEN COALESCE(@CoverImageUrl, CoverImageUrl) ELSE CoverImageUrl END,
                Address = CASE WHEN Address = @PreviousAddress THEN @Address ELSE Address END,
                SourceUrl = CASE WHEN SourceUrl = @PreviousSourceUrl THEN @SourceUrl ELSE SourceUrl END,
                PhotoSourceUrl = COALESCE(PhotoSourceUrl, @PhotoSourceUrl),
                OpeningHours = COALESCE(NULLIF(OpeningHours, ''), @OpeningHours, OpeningHours),
                PriceMin = CASE WHEN PriceMin = 0 AND PriceMax = 0 THEN COALESCE(@PriceMin, PriceMin) ELSE PriceMin END,
                PriceMax = CASE WHEN PriceMin = 0 AND PriceMax = 0 THEN COALESCE(@PriceMax, PriceMax) ELSE PriceMax END
            WHERE Slug = @Slug AND IsDemo = @IsDemo AND (
                ((NULLIF(CoverImageUrl, '') IS NULL OR CoverImageUrl = @PreviousCoverImageUrl)
                    AND @CoverImageUrl IS NOT NULL AND CoverImageUrl IS DISTINCT FROM @CoverImageUrl)
                OR (Address = @PreviousAddress AND Address <> @Address)
                OR (SourceUrl = @PreviousSourceUrl AND SourceUrl IS DISTINCT FROM @SourceUrl)
                OR (PhotoSourceUrl IS NULL AND @PhotoSourceUrl IS NOT NULL)
                OR (NULLIF(OpeningHours, '') IS NULL AND @OpeningHours IS NOT NULL)
                OR (PriceMin = 0 AND PriceMax = 0 AND @PriceMax > 0)
            );", place, transaction);
    }
}
