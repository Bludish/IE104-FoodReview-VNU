export const money = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
export const priceRange = (min, max) =>
  min === max ? money(min) : `${money(min)} – ${money(max)}`;
export function dateLabel(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Chưa có thời gian"
    : new Intl.DateTimeFormat("vi-VN", {
        day: "numeric",
        month: "numeric",
        year: "numeric",
        timeZone: "Asia/Ho_Chi_Minh",
      }).format(date);
}
export function safeReturnTo(value) {
  return value?.startsWith("/") &&
    !value.startsWith("//") &&
    !/[\\\u0000-\u001f]/.test(value) &&
    !value.startsWith("/dang-")
    ? value
    : "/";
}

/** Chỉ mở đường dẫn web tuyệt đối và không chứa thông tin đăng nhập. */
export function safeExternalUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password)
      return null;
    return url.href;
  } catch {
    return null;
  }
}
export const errorMessage = (error) =>
  error instanceof Error ? error.message : "Có lỗi xảy ra. Vui lòng thử lại.";
export function validateImage(file) {
  if (
    !/\.(jpe?g|png|webp)$/i.test(file.name) ||
    !["image/jpeg", "image/png", "image/webp"].includes(file.type)
  )
    return "Chỉ chấp nhận ảnh JPG, PNG hoặc WebP.";
  if (file.size > 5 * 1024 * 1024) return "Mỗi ảnh không được vượt quá 5 MB.";
  if (!file.size) return "Ảnh đã chọn không có dữ liệu.";
  return null;
}
