import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { accountApi } from "./accountApi";
import type { User } from "./accountTypes";
import { useToast } from "../../shared/ui/ToastContext";
import { uploadApi } from "../../shared/api/uploadApi";
import { dateLabel, errorMessage, validateImage } from "../../shared/format";
import { Photo } from "../../shared/ui/Photo";
import { Icon } from "../../shared/ui/Icon";

export function Profile({ user }: { user: User }) {
  const { refresh } = useAuth(),
    notify = useToast();
  const [name, setName] = useState(user.displayName),
    [avatar, setAvatar] = useState<File>();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <section className="profile-card">
      <h2>Hồ sơ của tôi</h2>
      <div className="profile-summary">
        <div className="profile-avatar">
          {user.avatarUrl ? (
            <Photo
              src={user.avatarUrl}
              alt={`Ảnh đại diện ${user.displayName}`}
            />
          ) : (
            <span>{user.displayName.charAt(0)}</span>
          )}
        </div>
        <div>
          <h3>{user.displayName}</h3>
          <p>{user.email}</p>
          {user.createdAt && (
            <small>Tham gia từ {dateLabel(user.createdAt)}</small>
          )}
        </div>
      </div>
      <div className="profile-stats">
        <div>
          <strong>{user.totalReviews ?? "—"}</strong>
          <span>Đánh giá đã viết</span>
        </div>
        <div>
          <strong>{user.totalFavorites ?? "—"}</strong>
          <span>Quán đã lưu</span>
        </div>
      </div>
      <Link to="/tai-khoan/danh-gia" className="button secondary profile-write-review">
        <Icon name="star" size={17} />
        Viết đánh giá quán
      </Link>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!name.trim()) {
            setError("Tên hiển thị không được để trống.");
            return;
          }
          setBusy(true);
          setError("");
          try {
            const avatarUrl = avatar
              ? (await uploadApi.upload(avatar)).url
              : undefined;
            await accountApi.profile(name.trim(), avatarUrl);
            await refresh();
            setAvatar(undefined);
            notify("Hồ sơ đã được cập nhật.");
          } catch (err) {
            setError(errorMessage(err));
          } finally {
            setBusy(false);
          }
        }}
      >
        <label className="field">
          Tên hiển thị
          <input
            name="displayName"
            autoComplete="nickname"
            required
            maxLength={100}
            disabled={busy}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="field">
          Ảnh đại diện mới
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              const invalid = validateImage(file);
              if (invalid) {
                setError(invalid);
                return;
              }
              setError("");
              setAvatar(file);
            }}
          />
        </label>
        {avatar && (
          <p className="form-description">
            Đã chọn: {avatar.name}{" "}
            <button
              type="button"
              className="text-button"
              onClick={() => setAvatar(undefined)}
            >
              Bỏ chọn
            </button>
          </p>
        )}
        <p className="form-description">
          Ảnh JPG, PNG, WebP, tối đa 5 MB. Email chưa hỗ trợ thay đổi.
        </p>
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}
        <button className="button primary" type="submit" disabled={busy}>
          {busy ? "Đang lưu…" : "Lưu hồ sơ"}
          <Icon name="check" size={17} />
        </button>
      </form>
    </section>
  );
}
