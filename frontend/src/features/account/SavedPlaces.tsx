import { Link } from "react-router-dom";
import { useFavorites } from "./FavoritesContext";
import { RestaurantCard } from "../places/RestaurantCard";
import { EmptyState, ErrorState, LoadingCards } from "../../shared/ui/States";

export function SavedPlaces() {
  const favorite = useFavorites();
  return (
    <section>
      <h2 className="account-section-title">Những quán bạn muốn ghé lại</h2>
      {favorite.loading ? (
        <LoadingCards count={3} />
      ) : favorite.error ? (
        <ErrorState
          error={new Error(favorite.error)}
          onRetry={favorite.retry}
        />
      ) : favorite.places.length ? (
        <div className="restaurant-grid saved-grid">
          {favorite.places.map((place) => (
            <RestaurantCard key={place.id} place={place} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Danh sách ngon đang chờ bạn"
          description="Bấm biểu tượng lưu ở một quán để thêm vào góc riêng của mình."
        >
          <Link to="/" className="button primary">
            Khám phá quán ngon
          </Link>
        </EmptyState>
      )}
    </section>
  );
}
