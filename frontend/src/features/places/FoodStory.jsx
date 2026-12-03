import { useState } from "react";
import "./FoodStory.css";

const storyMessages = [
  { name: "Mít", avatar: "mit.jpg", message: "Tan học ghé ăn bún nha!" },
  { name: "Bắp", avatar: "bap.jpg", message: "Chốt! Nhớ gọi thêm rau thơm." },
];

export function FoodStory() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className="hero-art food-story" data-paused={paused}>
      <div className="food-story-plate" aria-hidden="true" />
      <div className="food-story-shadow" aria-hidden="true" />
      <div className="food-story-dish">
        <img
          src="/images/participation/bun-bo.webp"
          alt="Tô bún bò chibi có hai nửa trứng làm mắt và một nụ cười"
          width="1120"
          height="747"
          fetchPriority="high"
        />
      </div>
      <svg className="food-story-steam" viewBox="0 0 150 100" aria-hidden="true">
        <path d="M36 91C8 71 55 56 34 31c-11-12-10-21-2-30" />
        <path d="M77 96c25-22-23-42-2-65 7-8 11-18 4-29" />
        <path d="M116 90c-16-17 20-29 4-49-8-10-7-19 2-28" />
      </svg>
      <ul className="food-story-bubbles" aria-label="Cuộc trò chuyện của Mít và Bắp">
        {storyMessages.map(({ name, avatar, message }) => (
          <li key={name}>
            <img src={`/images/participation/${avatar}`} alt="" width="112" height="112" />
            <div>
              <strong>{name}</strong>
              <p>{message}</p>
            </div>
          </li>
        ))}
      </ul>
      <button
        className="food-story-control"
        type="button"
        aria-label={paused ? "Tiếp tục hoạt ảnh món ăn" : "Tạm dừng hoạt ảnh món ăn"}
        onClick={() => setPaused((current) => !current)}
      >
        <span aria-hidden="true">{paused ? "▶" : "‖"}</span>
        {paused ? "Tiếp tục" : "Tạm dừng"}
      </button>
    </figure>
  );
}
