import { Link } from "react-router-dom";
import { Icon } from "../shared/ui/Icon";
import { useAuth } from "../features/account/AuthContext";
import { ContactForm } from "../features/contact/ContactForm";
import { ContactInbox } from "../features/contact/ContactInbox";

export function ContactPage() {
  const { user } = useAuth();
  return (
    <div className="container page-space">
      <header className="participation-hero participation-hero-contact">
        <div className="participation-hero-copy">
          <h1>Liên hệ</h1>
          <p>Đề xuất một quán mới, báo thông tin cần cập nhật hoặc gửi góp ý cho FoodReview VNU.</p>
        </div>
        <figure className="participation-hero-image">
          <img src="/images/participation/contact.jpg" alt="Bạn sinh viên chibi viết góp ý bên máy tính có biểu tượng phong thư" width="1536" height="1024" />
        </figure>
      </header>
      <div className="contact-layout">
        <ContactForm />
        <aside className="participation-aside" aria-labelledby="contact-note-title">
          <Icon name="info" size={26} />
          <h2 id="contact-note-title">Thông tin giúp nhóm kiểm tra</h2>
          <ul>
            <li>Ghi tên quán và vị trí hoặc mốc gần quán.</li>
            <li>Nếu báo sai giá hay giờ mở cửa, ghi thông tin bạn thấy và thời điểm kiểm tra.</li>
          </ul>
          <p>Chỉ quản trị viên xem được lời nhắn. Bạn có thể để trống tên và email.</p>
          <Link to="/cong-dong" className="text-button">Xem đánh giá cộng đồng <Icon name="arrow" size={16} /></Link>
        </aside>
      </div>
      {user?.role.toLowerCase() === "admin" && <ContactInbox />}
    </div>
  );
}
