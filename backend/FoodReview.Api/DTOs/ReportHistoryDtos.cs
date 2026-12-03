using System.ComponentModel.DataAnnotations;

namespace FoodReview.Api.DTOs;

public record AutomaticReportRequest([Range(0, 3)] int Reason, [MaxLength(500)] string? Description);
public record MyReportDto(int Id, string Kind, int Reason, string? Description, int? Status,
    DateTime CreatedAt, DateTime? HandledAt, string? PlaceName, string? PlaceSlug, bool ReviewRemoved);
