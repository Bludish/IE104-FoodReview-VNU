import type { Place, PlaceDetail } from "../places/placeTypes";
import { placesApi } from "../places/placesApi";

export type AutomaticReview = {
  id: string;
  name: string;
  rating: number;
  content: string;
};

export const automaticReviewLabel = "Đánh giá tự động · Hư cấu";

const nicknames = [
  "Cơm Nắm", "Mây Nhỏ", "Gạo Rang", "Bắp Non", "Khoai Mật", "Trà Đào",
  "Mít Mật", "Đậu Xanh", "Bánh Bao", "Vừng Đen", "Chanh Muối", "Cốm Non",
];

const sharedExamples = [
  { rating: 4, content: "Lần đầu đi cùng nhóm bạn, mỗi người gọi một món. Mình thích phần của bạn bên cạnh hơn, chắc lần tới sẽ gọi món đó." },
  { rating: 3, content: "Đến đúng giờ trưa nên hơi ồn. Mình đi một mình thì ổn, còn muốn ngồi trò chuyện chắc sẽ chọn giờ vắng hơn." },
  { rating: 4, content: "Mình thử một phần nhỏ trước cho chắc. Thấy hợp khẩu vị nên lần tới có thể gọi món khác cùng nhóm bạn." },
  { rating: 3, content: "Mình phải chờ hơi lâu lúc đông khách. Lần sau nếu có tiết ngay sau đó, mình sẽ ghé sớm hơn." },
];

const mealExamples = [
  { rating: 5, content: "Tan học trễ nên chỉ muốn ăn một bữa nóng. Gọi một phần thôi mà no tới chiều, lần sau chắc rủ thêm bạn đi cùng." },
  { rating: 4, content: "Mình và bạn gọi hai món rồi chia nhau ăn. Đi hai người vui hơn vì thử được nhiều món trong một bữa." },
  { rating: 4, content: "Đi ăn giữa hai tiết nên mình gọi phần gọn nhẹ. Điều thích nhất là vẫn đủ no mà không bị nặng bụng." },
  { rating: 5, content: "Hôm đó trời mưa, được ăn món nóng thấy dễ chịu hẳn. Mình thích vị vừa phải, ăn đến cuối vẫn thấy ngon." },
  { rating: 3, content: "Phần ăn đủ no, vị hơi đậm so với khẩu vị của mình. Bạn đi cùng lại thích, nên chắc tùy người." },
  { rating: 4, content: "Mình mua mang đi vì sắp vào lớp. Ăn ngay thì ngon hơn. Để một lúc, phần giòn đã mềm đi khá nhiều." },
  { rating: 5, content: "Thích nhất là món được ăn lúc còn nóng. Một phần vừa đủ cho bữa trưa, không cần gọi thêm gì." },
  { rating: 4, content: "Mình hỏi trước vì ăn cay kém. Khi gọi món mới, mình sẽ tiếp tục hỏi kỹ để chọn đúng khẩu vị." },
  { rating: 4, content: "Mình thích vị của món chính hơn phần ăn kèm. Nếu đi cùng bạn, mình sẽ gọi thêm một món để chia." },
  { rating: 5, content: "Có bữa trống lịch nên mình ăn chậm rãi hơn mọi hôm. Phần ăn vừa sức, hợp cho một bữa nghỉ giữa ngày." },
  { rating: 3, content: "Món lên bàn còn nóng nhưng vị hơi ngọt với mình. Mình thích nêm nhẹ hơn để cảm nhận rõ từng phần của món." },
  { rating: 5, content: "Đi sau buổi học nhóm, cả bàn gọi vài món để ăn chung. Mình khoái nhất phần ăn kèm, vừa giòn vừa hợp với món chính." },
];

const drinkExamples = [
  { rating: 4, content: "Mình chọn ít đường để uống sau giờ học. Vị trà vẫn rõ, lần sau chắc mình sẽ thử thêm một loại topping." },
  { rating: 5, content: "Trời nóng nên mình gọi ly có đá. Uống một ngụm trên đường về ký túc xá là thấy tỉnh hẳn." },
  { rating: 3, content: "Ly mình gọi hơi ngọt so với khẩu vị. Lần sau mình sẽ hỏi trước xem có chỉnh được lượng đường không." },
  { rating: 4, content: "Mình ghé cùng bạn sau tiết cuối, mỗi người gọi một ly. Mình thích vị nhẹ hơn vì có thể uống từ từ mà không ngán." },
  { rating: 5, content: "Mình chọn vị quen thuộc cho buổi học nhóm. Ly vừa đủ uống trong lúc cả nhóm chia việc." },
  { rating: 4, content: "Mình mua mang đi. Uống sớm thì vị rõ hơn, đến lúc đá tan nhiều thì hơi nhạt." },
];

function takeRandom<T>(pool: T[], random: () => number) {
  return pool.splice(random() % pool.length, 1)[0];
}

export function automaticReviews(place: PlaceDetail): AutomaticReview[] {
  // Keep each place's selection stable across navigation and refresh.
  let seed = 2166136261;
  for (const char of place.slug) {
    seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
  }
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed >>> 8;
  }

  const categoryExamples = /trà sữa|cà phê/i.test(place.categoryName)
    ? drinkExamples
    : mealExamples;
  const phrases = [...sharedExamples, ...categoryExamples];
  const names = [...nicknames];
  const count = 2 + random() % 2;
  const dish = place.menuItems[0]?.name;
  if (dish) {
    phrases.push({
      rating: 4,
      content: `Mình gọi “${dish}” vì muốn thử một món mới. Lần sau mình sẽ rủ thêm một bạn để gọi hai món khác nhau rồi chia nhau thử.`,
    });
  }

  return Array.from({ length: count }, (_, index) => {
    const name = takeRandom(names, random);
    const { rating, content } = takeRandom(phrases, random);
    return { id: `auto-${place.id}-${index + 1}`, name, rating, content };
  });
}

export async function loadAutomaticReviewGroups(places: Place[], signal: AbortSignal) {
  return Promise.allSettled(places.map(async ({ slug }) => {
    const place = await placesApi.place(slug, signal);
    return place.status === 1 && !place.isDemo
      ? { place, reviews: automaticReviews(place) }
      : null;
  }));
}
