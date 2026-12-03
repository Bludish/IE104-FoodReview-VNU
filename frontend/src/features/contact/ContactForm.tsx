import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "../../shared/ui/Icon";
import { contactApi } from "./contactApi";
import type { ContactTopic } from "./contactTypes";
import { errorMessage } from "../../shared/format";
import { topics } from "./contactTopics";

export function ContactForm() {
  const sending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<number>();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const value = (key: string) => String(values.get(key) ?? "").trim();
    setError("");
    setReceipt(undefined);
    if (value("message").length < 10) {
      setError("Bạn hãy nhập nội dung ít nhất 10 ký tự.");
      return;
    }
    sending.current = true;
    setBusy(true);
    try {
      const result = await contactApi.sendContact({
        topic: value("topic") as ContactTopic,
        name: value("name") || undefined,
        email: value("email") || undefined,
        placeName: value("placeName") || undefined,
        message: value("message"),
      });
      form.reset();
      setReceipt(result.id);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      sending.current = false;
      setBusy(false);
    }
  };

  return (
    <section className="contact-form-card" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title">Gửi góp ý</h2>
      <form onSubmit={submit} aria-busy={busy}>
        <fieldset disabled={busy}>
          <label className="field">
            Chủ đề
            <select name="topic" defaultValue="suggestion">
              {Object.entries(topics).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <label className="field">
            Tên quán hoặc địa điểm <small>Không bắt buộc</small>
            <input name="placeName" maxLength={200} placeholder="Ví dụ: tên quán hoặc cổng KTX" />
          </label>
          <label className="field">
            Nội dung
            <textarea name="message" rows={5} required minLength={10} maxLength={2000}
              placeholder="Bạn muốn bổ sung hay sửa thông tin nào?" />
          </label>
          <div className="contact-form-fields">
            <label className="field">
              Tên của bạn <small>Không bắt buộc</small>
              <input name="name" autoComplete="name" maxLength={100} />
            </label>
            <label className="field">
              Email phản hồi <small>Không bắt buộc</small>
              <input name="email" type="email" autoComplete="email" maxLength={254} />
            </label>
          </div>
          <button className="button primary" type="submit">
            {busy ? "Đang gửi…" : "Gửi góp ý"} <Icon name="arrow" size={17} />
          </button>
        </fieldset>
        {error && <p role="alert" className="field-error contact-feedback">{error}</p>}
        {receipt !== undefined && (
          <p role="status" className="contact-feedback contact-success">Đã gửi góp ý. Mã tiếp nhận #{receipt}.</p>
        )}
      </form>
    </section>
  );
}
