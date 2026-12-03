import { useId, useState } from "react";
import { useResource } from "../../shared/hooks/useResource";
import { placesApi } from "../places/placesApi";
import type { Place } from "../places/placeTypes";
import { ErrorState } from "../../shared/ui/States";
import { ReviewForm } from "../reviews/ReviewForm";

async function loadReviewablePlaces(signal: AbortSignal) {
  const places = new Map<number, Place>();
  for (let page = 1; ; page++) {
    const result = await placesApi.places({ PageIndex: page, PageSize: 100 }, signal);
    for (const place of result.items) {
      if (!place.isDemo && place.status === 1) places.set(place.id, place);
    }
    if (page >= result.totalPages) break;
  }
  return [...places.values()].sort((a, b) => a.name.localeCompare(b.name, "vi"));
}

export function AccountReviewComposer({ onSaved }: { onSaved: () => void }) {
  const titleId = useId();
  const places = useResource(loadReviewablePlaces);
  const [placeId, setPlaceId] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);

  function resetForm() {
    setPlaceId(undefined);
    setBusy(false);
    setDirty(false);
  }

  return (
    <section className="account-review-composer" aria-labelledby={titleId}>
      <h2 id={titleId}>Viết đánh giá quán</h2>
      {places.loading ? (
        <p role="status">Đang tải danh sách quán…</p>
      ) : places.error ? (
        <ErrorState error={places.error} onRetry={places.retry} />
      ) : places.data?.length ? (
        <>
          <label className="field">
            Quán bạn muốn đánh giá
            <select
              value={placeId ?? ""}
              disabled={busy}
              onChange={(event) => {
                const nextId = Number(event.target.value) || undefined;
                if (dirty && !window.confirm("Đổi quán và bỏ đánh giá đang viết?"))
                  return;
                setDirty(false);
                setPlaceId(nextId);
              }}
            >
              <option value="">Chọn quán</option>
              {places.data.map((place) => (
                <option key={place.id} value={place.id}>
                  {place.name} · {place.areaName}
                </option>
              ))}
            </select>
          </label>
          {placeId !== undefined && (
            <ReviewForm
              key={placeId}
              placeId={placeId}
              onBusyChange={setBusy}
              onDirtyChange={setDirty}
              onCancel={resetForm}
              onSaved={() => {
                resetForm();
                onSaved();
              }}
            />
          )}
        </>
      ) : (
        <p>Chưa có quán nào nhận đánh giá.</p>
      )}
    </section>
  );
}
