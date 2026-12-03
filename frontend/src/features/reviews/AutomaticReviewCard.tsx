import { Link } from "react-router-dom";
import type { Place } from "../places/placeTypes";
import { automaticReviewLabel } from "./automaticReviews";
import type { AutomaticReview } from "./automaticReviews";
import { ReviewCardLayout } from "./ReviewCardLayout";
import { ReviewInteractions } from "./ReviewInteractions";

export function AutomaticReviewCard({ review, place, linkToPlace = false }: {
  review: AutomaticReview;
  place: Pick<Place, "name" | "slug">;
  linkToPlace?: boolean;
}) {
  return (
    <ReviewCardLayout
      className="automatic-review-card"
      name={review.name}
      rating={review.rating}
      content={review.content}
      meta={(
        <>
          {linkToPlace
            ? <Link to={`/quan/${encodeURIComponent(place.slug)}`}>{place.name}</Link>
            : place.name}
          {" "}
          <span className="automatic-review-label">{automaticReviewLabel}</span>
        </>
      )}
    >
      <ReviewInteractions reviewId={review.id} showReplies />
    </ReviewCardLayout>
  );
}
