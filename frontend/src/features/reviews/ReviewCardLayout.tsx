import type { ReactNode } from "react";
import { Icon } from "../../shared/ui/Icon";

export function ReviewCardLayout({
  name,
  rating,
  content,
  meta,
  status,
  className = "",
  children,
}: {
  name: string;
  rating: number;
  content: string;
  meta: ReactNode;
  status?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <article className={`review-card ${className}`.trim()}>
      <div className="review-header">
        <span className="avatar-initial" aria-hidden="true">{name[0]}</span>
        <div>
          <h3>{name}</h3>
          <p>{meta}</p>
        </div>
        <span className="review-rating">
          <Icon name="star" size={16} />
          {rating}/5
        </span>
      </div>
      {status}
      <p className="review-content">{content}</p>
      {children}
    </article>
  );
}
