import { useState } from "react";
import { mediaUrl } from "../api/http";
import { Icon } from "./Icon";

const illustrationPaths = [
  "/images/restaurant-illustrations/",
  "/images/catalog-demo/",
  "/images/catalog-food/",
];

export function Photo({
  src,
  alt,
  priority = false,
  className = "",
}) {
  const isIllustration = illustrationPaths.some((path) => src?.startsWith(path));
  const url = isIllustration ? src : mediaUrl(src);
  const [failedUrl, setFailedUrl] = useState();
  if (!url || failedUrl === url)
    return (
      <div
        className={`photo-fallback ${className}`}
        role="img"
        aria-label={`Chưa có ảnh: ${alt}`}
      >
        <Icon name="fork" size={32} />
        <span>Góc ngon đang chờ lên hình</span>
      </div>
    );
  return (
    <img
      src={url}
      alt={isIllustration ? `Hình món ăn gợi ý cho ${alt}` : alt}
      className={className}
      width="800"
      height="600"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailedUrl(url)}
    />
  );
}
