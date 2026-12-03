using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using FoodReview.Api.Services;
using FoodReview.Api.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FoodReview.Api.Controllers;

[ApiController]
[Route("api/review-replies")]
public class ReviewRepliesController(ReviewReplyService replies) : ControllerBase
{
    [HttpGet("{target}")]
    public async Task<ActionResult<ApiResponse<PagedResult<ReplyDto>>>> Get(string target,
        [FromQuery, Range(1, 1000000)] int page = 1)
    {
        var result = await replies.GetAsync(target, page);
        return result == null
            ? NotFound(new ApiResponse<PagedResult<ReplyDto>>(false, "Không tìm thấy đánh giá."))
            : Ok(new ApiResponse<PagedResult<ReplyDto>>(true, "Đã tải phản hồi.", result));
    }

    [Authorize]
    [HttpPost("{target}")]
    public async Task<ActionResult<ApiResponse<int>>> Create(string target, CreateReplyRequest request)
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var userId))
            return Unauthorized();
        var content = request.Content.Trim();
        if (content.Length == 0)
            return BadRequest(new ApiResponse<int>(false, "Bạn hãy nhập nội dung phản hồi."));

        var (found, id) = await replies.CreateAsync(target, userId, content);
        if (!found)
            return NotFound(new ApiResponse<int>(false, "Không tìm thấy đánh giá."));
        if (!id.HasValue)
            return StatusCode(403, new ApiResponse<int>(false, "Tài khoản không thể đăng phản hồi."));

        return StatusCode(201, new ApiResponse<int>(true, "Đã đăng phản hồi.", id.Value));
    }

    [Authorize]
    [HttpDelete("{id:int}")]
    public async Task<ActionResult<ApiResponse<bool>>> Delete(int id)
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var userId))
            return Unauthorized();
        return !await replies.DeleteAsync(id, userId)
            ? NotFound(new ApiResponse<bool>(false, "Không tìm thấy phản hồi của bạn."))
            : Ok(new ApiResponse<bool>(true, "Đã xóa phản hồi.", true));
    }
}
