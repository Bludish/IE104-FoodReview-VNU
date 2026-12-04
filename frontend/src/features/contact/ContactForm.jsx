import { useRef, useState } from "react";
import { Icon } from "../../shared/ui/Icon";
import { Select } from "../../shared/ui/Select";
import { contactApi } from "./contactApi";
import { errorMessage } from "../../shared/format";
import { topics } from "./contactTopics";

const defaultTopic = "suggestion";

export function ContactForm() {
  const sending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState();
  const [topic, setTopic] = useState(defaultTopic);

  const submit = async (event) => {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const value = (key) => String(values.get(key) ?? "").trim();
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
        topic,
        name: value("name") || undefined,
        email: value("email") || undefined,
        placeName: value("placeName") || undefined,
        message: value("message"),
      });
      form.reset();
      setTopic(defaultTopic);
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
          <div className="field">
            <span>Chủ đề <span className="contact-required" aria-hidden="true">*</span></span>
            <Select label="Chủ đề" value={topic} onChange={setTopic} disabled={busy} required inline>
              {Object.entries(topics).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </Select>
          </div>
          <label className="field">
            Tên quán hoặc địa điểm
            <input name="placeName" maxLength={200} placeholder="Ví dụ: tên quán hoặc cổng KTX" />
          </label>
          <label className="field">
            <span>Nội dung <span className="contact-required" aria-hidden="true">*</span></span>
            <textarea name="message" rows={5} required minLength={10} maxLength={2000}
              placeholder="Bạn muốn bổ sung hay sửa thông tin nào?" />
          </label>
          <div className="contact-form-fields">
            <label className="field">
              Tên của bạn
              <input name="name" autoComplete="name" maxLength={100} />
            </label>
            <label className="field">
              Email phản hồi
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
