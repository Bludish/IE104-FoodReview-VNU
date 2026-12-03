import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../account/AuthContext";
import { useResource } from "../../shared/hooks/useResource";
import { reviewsApi } from "./reviewsApi";
import { dateLabel, errorMessage } from "../../shared/format";
import { Pagination } from "../../shared/ui/Pagination";

const repliesChanged = "foodreview:replies-changed";

export function ReviewReplies({ target, open, id, login }: {
  target: number | string;
  open: boolean;
  id: string;
  login: string;
}) {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const replies = useResource(useCallback(
    (signal) => open ? reviewsApi.replies(target, page, signal) : Promise.resolve(null),
    [open, target, page],
  ), true);
  const { retry } = replies;

  useEffect(() => {
    if (!open) return;
    const sync = (event: Event) => {
      if ((event as CustomEvent<number | string>).detail === target) retry();
    };
    window.addEventListener(repliesChanged, sync);
    return () => window.removeEventListener(repliesChanged, sync);
  }, [open, target, retry]);

  const totalPages = replies.data?.totalPages;
  useEffect(() => {
    if (totalPages !== undefined && page > Math.max(1, totalPages)) {
      setPage(Math.max(1, totalPages));
    }
  }, [totalPages, page]);

  async function change(action: () => Promise<unknown>, success: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await action();
      setNotice(success);
      window.dispatchEvent(new CustomEvent(repliesChanged, { detail: target }));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = content.trim();
    if (!text) return;
    void change(async () => {
      await reviewsApi.createReply(target, text);
      setContent("");
      setPage(1);
    }, "Đã đăng phản hồi.");
  }

  return (
    <div className="review-thread" id={id} hidden={!open}>
      {open && (
        <>
          {user ? (
            <form className="review-reply-form" onSubmit={submit}>
              <label className="field">
                Viết phản hồi
                <textarea value={content} onChange={(event) => setContent(event.target.value)}
                  required maxLength={1000} rows={2} disabled={busy}
                  placeholder="Bạn muốn nói gì về đánh giá này?" />
              </label>
              <button type="submit" className="button primary button-small" disabled={busy || !content.trim()}>
                Gửi phản hồi
              </button>
            </form>
          ) : (
            <Link className="text-button" to={login}>Đăng nhập để trả lời</Link>
          )}
          {error && <p className="field-error" role="alert">{error}</p>}
          {notice && <p className="sr-only" role="status">{notice}</p>}
          {replies.loading && !replies.data && <p role="status">Đang tải phản hồi…</p>}
          {Boolean(replies.error) && (
            <p role="alert">Chưa tải được phản hồi. <button type="button" className="text-button" onClick={retry}>Thử lại</button></p>
          )}
          {replies.data?.items.length ? (
            <ul className="review-reply-list" aria-label="Phản hồi về đánh giá">
              {replies.data.items.map((reply) => (
                <li key={reply.id}>
                  <span className="avatar-initial" aria-hidden="true">{reply.authorName[0]}</span>
                  <div className="review-reply-body">
                    <div className="review-reply-meta">
                      <strong>{reply.authorName}</strong>
                      <time dateTime={reply.createdAt}>{dateLabel(reply.createdAt)}</time>
                    </div>
                    <p>{reply.content}</p>
                    {user?.id === reply.authorId && (
                      <button type="button" className="text-button danger" disabled={busy}
                        onClick={() => {
                          if (window.confirm("Xóa phản hồi này?")) {
                            void change(() => reviewsApi.deleteReply(reply.id), "Đã xóa phản hồi.");
                          }
                        }}>
                        Xóa phản hồi
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : !replies.loading && !replies.error && <p>Chưa có phản hồi.</p>}
          <Pagination page={page} totalPages={totalPages ?? 0} onChange={setPage} />
        </>
      )}
    </div>
  );
}
