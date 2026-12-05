import { useState } from "react";
import { Link } from "react-router-dom";
import { Photo } from "../../shared/ui/Photo";
import { priceRange, dateLabel } from "../../shared/format";

const pad = (n) => String(n).padStart(2, "0");
const authorOf = (review) =>
  review.author?.displayName || review.name || "Ẩn danh";

function detailRows(place) {
  return [
    {
      label: "Khoảng giá",
      value:
        place.priceMax === 0
          ? "Chưa có giá"
          : priceRange(place.priceMin, place.priceMax),
    },
    { label: "Giờ mở", value: place.openingHours || "Đang cập nhật" },
    {
      label: "Đánh giá",
      value: `★ ${Number(place.averageRating || 0).toFixed(1)} · ${
        place.reviewCount || 0
      } lượt`,
    },
  ];
}

function BookHead() {
  return (
    <div className="hp-section-head">
      <div>
        <span className="hp-eyebrow">Ngon hơn khi cùng chia sẻ</span>
        <h2 className="hp-section-title">Đánh giá nổi bật.</h2>
      </div>
      <Link className="hp-link hp-section-link" to="/cong-dong">
        Ghé cộng đồng →
      </Link>
    </div>
  );
}

/** Left page of a spread — the place. */
function LeftPage({ entry, page }) {
  const { place } = entry;
  return (
    <article className="hp-book-page hp-book-page--left">
      <div className="hp-book-pcontent">
        <span className="hp-book-kicker">Nổi bật</span>
        <div className="hp-book-photo">
          <Photo src={place.coverImageUrl} alt={place.name} />
        </div>
        <h3 className="hp-book-name">{place.name}</h3>
        <p className="hp-book-meta">
          {place.categoryName} · {place.areaName}
        </p>
        <p className="hp-book-addr">
          {place.address || place.areaName || "Đang cập nhật"}
        </p>
      </div>
      <span className="hp-book-pagenum hp-book-pagenum--l" aria-hidden="true">
        {pad(page)}
      </span>
    </article>
  );
}

/** Right page of a spread — the review. */
function RightPage({ entry, page }) {
  const { place, review } = entry;
  return (
    <article className="hp-book-page hp-book-page--right">
      <div className="hp-book-pcontent">
        <blockquote className="hp-book-quote">“{review.content}”</blockquote>
        <p className="hp-book-author">
          — {authorOf(review)}
          {review.createdAt ? `, ${dateLabel(review.createdAt)}` : ""}
        </p>
        <dl className="hp-book-details">
          {detailRows(place).map((row) => (
            <div className="hp-book-row" key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        <Link
          className="hp-book-cta"
          to={`/quan/${encodeURIComponent(place.slug)}`}
        >
          Xem quán →
        </Link>
      </div>
      <span className="hp-book-pagenum hp-book-pagenum--r" aria-hidden="true">
        {pad(page)}
      </span>
    </article>
  );
}

export function FeaturedBook({ entries = [], loading = false }) {
  const [index, setIndex] = useState(0);
  const [next, setNext] = useState(null);
  const list = entries.slice(0, 4);

  if (loading && !list.length) {
    return (
      <section className="hp-book-section" aria-label="Đánh giá nổi bật">
        <div className="hp-wrap">
          <BookHead />
          <div className="hp-book">
            <div className="hp-book-loading" role="status">
              Đang tải đánh giá nổi bật…
            </div>
          </div>
        </div>
      </section>
    );
  }
  if (!list.length) return null;

  const flipping = next !== null;
  const current = list[index];
  const target = list[next ?? index];
  const total = list.length * 2;
  const leftPage = index * 2 + 1;

  const flip = () => {
    if (flipping || list.length < 2) return;
    setNext((index + 1) % list.length);
  };
  const finishFlip = () => {
    setIndex((value) => next ?? value);
    setNext(null);
  };
  const jump = (value) => {
    if (!flipping) setIndex(value);
  };

  return (
    <section className="hp-book-section" aria-label="Đánh giá nổi bật">
      <div className="hp-wrap">
        <BookHead />
        <div className="hp-book">
          <div className="hp-book-stage">
            <div className="hp-book-spread">
              <LeftPage entry={current} page={leftPage} />
              <RightPage entry={target} page={(next ?? index) * 2 + 2} />
            </div>
            <span className="hp-book-spine" aria-hidden="true" />
            {flipping && (
              <div
                className="hp-book-leaf"
                onAnimationEnd={finishFlip}
                aria-hidden="true"
              >
                <div className="hp-book-leaf-face hp-book-leaf-face--front">
                  <RightPage entry={current} page={leftPage + 1} />
                </div>
                <div className="hp-book-leaf-face hp-book-leaf-face--back">
                  <LeftPage entry={target} page={(next ?? index) * 2 + 1} />
                </div>
              </div>
            )}
          </div>
          <div className="hp-book-foot">
            <div className="hp-book-bars">
              {list.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === index ? "on" : ""}
                  disabled={flipping}
                  onClick={() => jump(i)}
                  aria-label={`Mở trang ${i * 2 + 1}`}
                />
              ))}
            </div>
            <span className="hp-book-count">
              Trang {pad(leftPage)}–{pad(leftPage + 1)} · còn{" "}
              {pad(total - (leftPage + 1))}
            </span>
            <button
              className="hp-book-flip"
              type="button"
              onClick={flip}
              disabled={flipping || list.length < 2}
            >
              Lật trang →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
