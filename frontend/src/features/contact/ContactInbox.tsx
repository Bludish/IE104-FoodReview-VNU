import { useCallback, useState } from "react";
import { Pagination } from "../../shared/ui/Pagination";
import { ErrorState } from "../../shared/ui/States";
import { useResource } from "../../shared/hooks/useResource";
import { dateLabel } from "../../shared/format";
import { contactApi } from "./contactApi";
import { topics } from "./contactTopics";

export function ContactInbox() {
  const [page, setPage] = useState(1);
  const inbox = useResource(useCallback((signal) => contactApi.contactInbox(page, signal), [page]));
  return (
    <section className="contact-inbox" aria-labelledby="contact-inbox-title">
      <div className="community-feed-heading">
        <h2 id="contact-inbox-title">Hộp thư góp ý</h2>
        <button className="button secondary button-small" onClick={inbox.retry}>Tải lại</button>
      </div>
      {inbox.loading ? <p role="status">Đang tải hộp thư…</p>
        : inbox.error ? <ErrorState error={inbox.error} onRetry={inbox.retry} />
        : inbox.data?.items.length ? (
          <div className="contact-inbox-list">
            {inbox.data.items.map((item) => (
              <article key={item.id}>
                <div className="contact-inbox-meta">
                  <h3>{topics[item.topic]} {item.placeName && `· ${item.placeName}`}</h3>
                  <time dateTime={item.createdAt}>{dateLabel(item.createdAt)}</time>
                </div>
                <p>{item.message}</p>
                {(item.name || item.email) && <small>{[item.name, item.email].filter(Boolean).join(" · ")}</small>}
              </article>
            ))}
          </div>
        ) : <p className="muted">Chưa có lời nhắn trong hộp thư.</p>}
      <Pagination page={page} totalPages={inbox.data?.totalPages ?? 0} onChange={setPage} />
    </section>
  );
}
