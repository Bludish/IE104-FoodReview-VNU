using System.ComponentModel.DataAnnotations;

namespace FoodReview.Api.DTOs;

public record CreateReplyRequest([Required, StringLength(1000)] string Content);
public record ReplyDto(int Id, int AuthorId, string AuthorName, string Content, DateTime CreatedAt);
