import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { AccountReviewComposer } from "./AccountReviewComposer";
import { reviewsApi } from "../reviews/reviewsApi";
import { ReviewCard } from "../reviews/ReviewCard";
import { positiveInt } from "../places/usePlaceFilters";
import { useResource } from "../../shared/hooks/useResource";
import { EmptyState, ErrorState } from "../../shared/ui/States";
import { Pagination } from "../../shared/ui/Pagination";

export function MyReviews() {
  const [params, setParams] = useSearchParams();
  const page = positiveInt(params.get("page"));
  const reviews = useResource(
    useCallback((signal: AbortSignal) => reviewsApi.myReviews(page, signal), [page]),
  );
  return (
    <section>
      <AccountReviewComposer
        onSaved={() => {
          if (page > 1) setParams({}, { replace: true });
          else reviews.retry();
        }}
      />
      <h2 className="account-section-title">Những bữa ăn bạn đã kể</h2>
      {reviews.loading ? (
        <p role="status">Đang tải đánh giá…</p>
      ) : reviews.error ? (
        <ErrorState error={reviews.error} onRetry={reviews.retry} />
      ) : reviews.data?.items.length ? (
        <>
          <div className="review-list">
            {reviews.data.items.map((review) => (
              <ReviewCard
                key={`${review.id}-${review.updatedAt}`}
                review={review}
                onChanged={reviews.retry}
                showStatus
              />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={reviews.data.totalPages}
            onChange={(value) => setParams({ page: String(value) })}
          />
        </>
      ) : page > 1 ? (
        <EmptyState
          title="Trang này chưa có đánh giá"
          description="Danh sách có thể đã thay đổi sau khi xóa một đánh giá."
        >
          <button className="button secondary" onClick={() => setParams({})}>
            Về trang đầu
          </button>
        </EmptyState>
      ) : (
        <EmptyState
          title="Trải nghiệm của bạn đáng được kể"
          description="Chọn quán ở trên để viết đánh giá đầu tiên."
        />
      )}
    </section>
  );
}
