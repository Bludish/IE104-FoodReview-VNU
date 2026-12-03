using System.ComponentModel.DataAnnotations;
using Dapper;
using FoodReview.Api.Data;
using FoodReview.Api.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FoodReview.Api.Controllers;

[ApiController]
[Route("api/contact")]
public class ContactController(IDbConnectionFactory factory) : ControllerBase
{
    [HttpPost]
    [RequestSizeLimit(32_768)]
    public async Task<ActionResult<ApiResponse<ContactReceipt>>> Submit(ContactSubmission submission)
    {
        var message = submission.Message.Trim();
        if (message.Length < 10)
        {
            return BadRequest(new ApiResponse<ContactReceipt>(false, "Nội dung cần ít nhất 10 ký tự."));
        }

        using var conn = factory.CreateConnection();
        var id = await conn.ExecuteScalarAsync<int>(@"
            INSERT INTO ContactMessages (Topic, Name, Email, PlaceName, Message)
            VALUES (@Topic, @Name, @Email, @PlaceName, @Message)
            RETURNING Id;", new
        {
            submission.Topic,
            Name = OptionalText(submission.Name),
            Email = OptionalText(submission.Email),
            PlaceName = OptionalText(submission.PlaceName),
            Message = message
        });
        return StatusCode(StatusCodes.Status201Created,
            new ApiResponse<ContactReceipt>(true, "Đã lưu góp ý.", new ContactReceipt(id)));
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("inbox")]
    public async Task<ActionResult<ApiResponse<PagedResult<ContactMessage>>>> Inbox(
        [FromQuery, Range(1, 1000000)] int page = 1,
        [FromQuery, Range(1, 50)] int pageSize = 12)
    {
        using var conn = factory.CreateConnection();
        var totalCount = await conn.ExecuteScalarAsync<int>("SELECT COUNT(1) FROM ContactMessages");
        var messages = (await conn.QueryAsync<ContactMessage>(@"
            SELECT Id, Topic, Name, Email, PlaceName, Message, CreatedAt
            FROM ContactMessages
            ORDER BY CreatedAt DESC, Id DESC
            LIMIT @PageSize OFFSET @Offset;",
            new { PageSize = pageSize, Offset = (page - 1) * pageSize })).AsList();
        var result = new PagedResult<ContactMessage>(messages, totalCount, page, pageSize,
            (int)Math.Ceiling(totalCount / (double)pageSize));
        return Ok(new ApiResponse<PagedResult<ContactMessage>>(true, "Đã tải hộp thư góp ý.", result));
    }

    private static string? OptionalText(string? value) => string.IsNullOrWhiteSpace(value) ? null : value.Trim();
}

public record ContactSubmission(
    [Required, RegularExpression("^(suggestion|correction|feedback)$")] string Topic,
    [MaxLength(100)] string? Name,
    [EmailAddress, MaxLength(254)] string? Email,
    [MaxLength(200)] string? PlaceName,
    [Required, StringLength(2000, MinimumLength = 10)] string Message);

public record ContactReceipt(int Id);

public class ContactMessage
{
    public int Id { get; set; }
    public string Topic { get; set; } = string.Empty;
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? PlaceName { get; set; }
    public string Message { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
