# Cây thư mục `IE104-FoodReview-VNU`

Cây dưới đây liệt kê file nguồn, cấu hình mẫu, tài liệu, ảnh và kiểm thử. Các thư mục Git, dependency cài trên máy, kết quả build, ảnh kiểm thử và file môi trường cá nhân được bỏ qua.

```text
IE104-FoodReview-VNU/
├── backend/
│   └── FoodReview.Api/
│       ├── Controllers/  # Tuyến API, kiểm tra yêu cầu và quyền truy cập
│       │   ├── AdminController.cs
│       │   ├── AreasController.cs
│       │   ├── AuthController.cs
│       │   ├── CategoriesController.cs
│       │   ├── ChatController.cs
│       │   ├── ContactController.cs
│       │   ├── FavoritesController.cs
│       │   ├── MyReportsController.cs  # Điểm vào API báo cáo cá nhân
│       │   ├── PlacesController.cs
│       │   ├── ReviewReactionsController.cs
│       │   ├── ReviewRepliesController.cs  # Điểm vào API phản hồi
│       │   ├── ReviewsController.cs
│       │   └── UploadController.cs
│       ├── Data/  # Kết nối database và nạp danh mục
│       │   ├── catalog.json  # Danh mục mà API đọc để nạp vào PostgreSQL
│       │   ├── DbInitializer.cs  # Áp dụng schema và nạp dữ liệu khi API chạy
│       │   ├── IDbConnectionFactory.cs
│       │   ├── PlaceCatalogSeeder.cs  # Nạp danh mục seed vào PostgreSQL
│       │   ├── QueryRows.cs
│       │   └── ReviewTarget.cs  # Tìm đánh giá thật hoặc tự động theo khóa
│       ├── DTOs/  # Kiểu yêu cầu và kết quả API
│       │   ├── AreaCategoryDtos.cs
│       │   ├── AuthDtos.cs
│       │   ├── CommonDtos.cs
│       │   ├── InteractionDtos.cs
│       │   ├── PlaceDtos.cs
│       │   ├── RagDtos.cs
│       │   ├── ReportHistoryDtos.cs  # Dữ liệu lịch sử báo cáo và yêu cầu báo cáo tự động
│       │   ├── ReviewDtos.cs
│       │   └── ReviewReplyDtos.cs  # Dữ liệu gửi và nhận của phản hồi
│       ├── Helpers/
│       │   ├── GeoHelper.cs
│       │   └── RagBackgroundHelper.cs
│       ├── Models/  # Mô hình dữ liệu và trạng thái
│       │   ├── Area.cs
│       │   ├── Category.cs
│       │   ├── Enums.cs
│       │   ├── Favorite.cs
│       │   ├── MenuItem.cs
│       │   ├── Place.cs
│       │   ├── Report.cs
│       │   ├── Review.cs
│       │   ├── ReviewImage.cs
│       │   └── User.cs
│       ├── Properties/
│       │   └── launchSettings.json
│       ├── Services/  # Nghiệp vụ và truy vấn PostgreSQL
│       │   ├── AdminService.cs  # Nghiệp vụ và truy vấn dành cho Admin
│       │   ├── AuthService.cs
│       │   ├── CategoryAreaService.cs
│       │   ├── GeminiService.cs
│       │   ├── InteractionService.cs
│       │   ├── IServices.cs
│       │   ├── LocalFileStorageService.cs
│       │   ├── PlaceService.cs  # Lọc, sắp xếp và phân trang danh sách quán
│       │   ├── RagService.cs
│       │   ├── ReportService.cs  # Truy vấn lịch sử cá nhân và lưu báo cáo đánh giá tự động
│       │   ├── ReviewReplyService.cs  # Đọc, gửi và xóa phản hồi trong PostgreSQL
│       │   └── ReviewService.cs  # Đọc, tạo, cập nhật và xóa đánh giá
│       ├── wwwroot/
│       │   └── uploads/
│       │       └── .gitkeep
│       ├── appsettings.Development.json
│       ├── appsettings.json
│       ├── Dockerfile
│       ├── FoodReview.Api.csproj
│       ├── FoodReview.Api.http
│       └── Program.cs
├── data/
│   └── source/  # Dữ liệu thu thập phục vụ đối chiếu
│       └── restaurants.json  # Dữ liệu quán thu thập để đối chiếu
├── docs/  # Đặc tả, hướng dẫn kỹ thuật và schema PostgreSQL
│   ├── ARCHITECTURE-SPINE.md
│   ├── DATA_COLLECTION_GUIDE.md
│   ├── FRONTEND_TASK
│   ├── prd.md
│   ├── PROJECT-STRUCTURE.md  # Cây thư mục và hướng dẫn tìm mã
│   ├── schema.sql  # Cấu trúc PostgreSQL và các thay đổi hiện có
│   └── SERVICE_WORKFLOWS.md
├── frontend/
│   ├── docs/  # Đặc tả, hướng dẫn kỹ thuật và schema PostgreSQL
│   │   └── assets/
│   │       └── foodie-review-symbol.png
│   ├── legacy/  # Bản giao diện gốc và dấu kiểm đối chiếu
│   │   ├── baseline.json
│   │   └── code.original.html
│   ├── public/
│   │   ├── images/
│   │   │   ├── catalog-demo/  # Ảnh nhóm dùng cho đường dẫn cũ và kiểm thử
│   │   │   │   ├── drinks.jpg
│   │   │   │   ├── hotpot.jpg
│   │   │   │   ├── noodles.jpg
│   │   │   │   ├── rice.jpg
│   │   │   │   ├── snacks.jpg
│   │   │   │   └── vegetarian.jpg
│   │   │   ├── catalog-food/  # Ảnh bìa riêng theo slug quán
│   │   │   │   ├── banh-canh-bo-may.jpg
│   │   │   │   ├── banh-mi-ha-noi-cho-nhan-van.jpg
│   │   │   │   ├── banh-trang-mam-do.jpg
│   │   │   │   ├── banh-trang-ria-san.jpg
│   │   │   │   ├── bep-chay-la-ma.jpg
│   │   │   │   ├── bun-bo-bep-man.jpg
│   │   │   │   ├── bun-rieu-mau-gach.jpg
│   │   │   │   ├── chay-nam-nang.jpg
│   │   │   │   ├── coc-tra-gio-tan-hoc.jpg
│   │   │   │   ├── com-chay-bep-mua.jpg
│   │   │   │   ├── com-chay-hat-lanh.jpg
│   │   │   │   ├── com-chay-mam-hien.jpg
│   │   │   │   ├── com-ga-me-vang.jpg
│   │   │   │   ├── com-nha-mam-nho.jpg
│   │   │   │   ├── com-tam-bep-soi.jpg
│   │   │   │   ├── com-tam-mua-rao.jpg
│   │   │   │   ├── com-tho-may-nau.jpg
│   │   │   │   ├── hu-tieu-to-gom.jpg
│   │   │   │   ├── hu-tieu-tu-nhien.jpg
│   │   │   │   ├── lau-bep-ho-tieu.jpg
│   │   │   │   ├── lau-ca-44.jpg
│   │   │   │   ├── lau-chay-tam-dieu-3.jpg
│   │   │   │   ├── lau-ga-bep-rom.jpg
│   │   │   │   ├── lau-ga-mui-sa.jpg
│   │   │   │   ├── lau-ga-rau-ro.jpg
│   │   │   │   ├── lau-noi-thiec.jpg
│   │   │   │   ├── met-vat-buoi-chieu.jpg
│   │   │   │   ├── moc-lan-quan-com-tho-mi-singapore.jpg
│   │   │   │   ├── pho-chao-men-xanh.jpg
│   │   │   │   ├── sinh-to-bao-phuong.jpg
│   │   │   │   ├── tra-dao-mai-hien.jpg
│   │   │   │   ├── tra-mat-bau-cua.jpg
│   │   │   │   ├── tra-sua-hat-may.jpg
│   │   │   │   ├── tra-sua-mam-nau.jpg
│   │   │   │   ├── xien-gion-tan-me.jpg
│   │   │   │   └── xien-que-bep-tach.jpg
│   │   │   ├── participation/  # Ảnh minh họa các trang và nhân vật
│   │   │   │   ├── bap.jpg
│   │   │   │   ├── bun-bo.webp
│   │   │   │   ├── community.jpg
│   │   │   │   ├── contact.jpg
│   │   │   │   ├── mit.jpg
│   │   │   │   └── places.jpg
│   │   │   └── restaurant-illustrations/  # Ảnh món ăn dùng chung và trang ghi nguồn
│   │   │       ├── banh-mi-chao.jpg
│   │   │       ├── banh-uot.jpg
│   │   │       ├── bun-cha.jpg
│   │   │       ├── bun-dau-mam-tom.jpg
│   │   │       ├── com-ga.jpg
│   │   │       ├── credits.html
│   │   │       ├── pho.jpg
│   │   │       └── pizza.jpg
│   │   └── favicon.svg
│   ├── src/
│   │   ├── app/  # Định tuyến và bố cục toàn web
│   │   │   ├── App.tsx  # Định tuyến React
│   │   │   └── MainLayout.tsx  # Đầu trang, chân trang, menu tài khoản và hộp chat
│   │   ├── features/  # Mã nguồn theo nghiệp vụ
│   │   │   ├── account/  # Đăng nhập, hồ sơ, quán đã lưu, đánh giá và báo cáo cá nhân
│   │   │   │   ├── accountApi.ts  # Hàm gọi REST API của nhóm
│   │   │   │   ├── AccountReviewComposer.tsx  # Chọn quán để viết đánh giá từ Trang cá nhân
│   │   │   │   ├── accountTypes.ts  # Kiểu dữ liệu của nhóm
│   │   │   │   ├── AuthContext.tsx  # Trạng thái phiên đăng nhập
│   │   │   │   ├── FavoritesContext.tsx  # Trạng thái các quán đã lưu
│   │   │   │   ├── MyReports.tsx  # Hiển thị lịch sử báo cáo và trạng thái
│   │   │   │   ├── MyReviews.tsx  # Đánh giá đã viết và form đăng đánh giá
│   │   │   │   ├── Profile.tsx  # Xem và chỉnh sửa hồ sơ, cập nhật ảnh đại diện
│   │   │   │   └── SavedPlaces.tsx  # Danh sách quán đã lưu
│   │   │   ├── admin/  # Giao diện và API quản trị
│   │   │   │   ├── adminApi.ts  # Hàm gọi REST API của nhóm
│   │   │   │   ├── AdminDashboard.css  # Bố cục riêng của bảng quản trị
│   │   │   │   ├── AdminDashboard.tsx  # Điều khiển các mục quản trị và hộp xác nhận
│   │   │   │   └── adminTypes.ts  # Kiểu dữ liệu của nhóm
│   │   │   ├── assistant/  # Hộp chat và giao tiếp với API trợ lý
│   │   │   │   ├── assistantApi.ts  # Hàm gọi REST API của nhóm
│   │   │   │   ├── assistantTypes.ts  # Kiểu dữ liệu của nhóm
│   │   │   │   └── FoodAssistant.tsx  # Hộp chat và danh sách quán gợi ý
│   │   │   ├── contact/  # Form góp ý và hộp thư Admin
│   │   │   │   ├── contactApi.ts  # Hàm gọi REST API của nhóm
│   │   │   │   ├── ContactForm.tsx  # Nhập và gửi góp ý
│   │   │   │   ├── ContactInbox.tsx  # Đọc và phân trang góp ý cho Admin
│   │   │   │   ├── contactTopics.ts  # Nhãn chủ đề góp ý dùng chung
│   │   │   │   └── contactTypes.ts  # Kiểu dữ liệu của nhóm
│   │   │   ├── places/  # Danh sách, thẻ quán, bộ lọc và hình đầu trang
│   │   │   │   ├── FilterPanel.tsx  # Các điều khiển lọc danh sách quán
│   │   │   │   ├── FoodStory.css  # Kiểu hiển thị và hoạt ảnh bát mì
│   │   │   │   ├── FoodStory.tsx  # Minh họa bát mì và lời thoại
│   │   │   │   ├── Hero.tsx  # Khu vực đầu trang chủ
│   │   │   │   ├── placesApi.ts  # Hàm gọi REST API của nhóm
│   │   │   │   ├── placeTypes.ts  # Kiểu dữ liệu của nhóm
│   │   │   │   ├── RestaurantCard.tsx  # Thẻ quán và nút lưu
│   │   │   │   ├── SearchBar.tsx  # Ô tìm kiếm quán
│   │   │   │   └── usePlaceFilters.ts  # Đồng bộ bộ lọc với URL
│   │   │   ├── reports/  # API, kiểu dữ liệu và nhãn dùng chung cho báo cáo
│   │   │   │   ├── reportLabels.ts  # Tên lý do và trạng thái báo cáo
│   │   │   │   ├── reportsApi.ts  # Hàm gọi REST API của nhóm
│   │   │   │   └── reportTypes.ts  # Kiểu dữ liệu của nhóm
│   │   │   └── reviews/  # Đánh giá, ảnh, biểu cảm và phản hồi
│   │   │       ├── AutomaticReviewCard.tsx  # Thẻ đánh giá tự động có nhãn
│   │   │       ├── automaticReviews.ts  # Sinh nội dung minh họa ổn định theo quán
│   │   │       ├── FeaturedReviews.css  # Kiểu hiển thị phần nổi bật
│   │   │       ├── FeaturedReviews.tsx  # Danh sách đánh giá nổi bật và hộp xem đầy đủ
│   │   │       ├── ImageUploader.tsx  # Chọn và xem trước ảnh đính kèm
│   │   │       ├── ReviewCard.tsx  # Nội dung đánh giá và thao tác của tác giả
│   │   │       ├── ReviewCardLayout.tsx  # Bố cục chung của thẻ đánh giá
│   │   │       ├── ReviewForm.tsx  # Gửi và chỉnh sửa đánh giá
│   │   │       ├── ReviewInteractions.css  # Kiểu hiển thị thao tác và luồng phản hồi
│   │   │       ├── ReviewInteractions.tsx  # Biểu cảm, báo cáo và nút mở phản hồi
│   │   │       ├── ReviewReplies.tsx  # Đọc, gửi và xóa phản hồi
│   │   │       ├── reviewsApi.ts  # Hàm gọi REST API của nhóm
│   │   │       └── reviewTypes.ts  # Kiểu dữ liệu của nhóm
│   │   ├── pages/  # Điểm vào theo URL, ghép các thành phần
│   │   │   ├── AccountPage.tsx  # Điều hướng giữa bốn mục Trang cá nhân
│   │   │   ├── AdminPage.tsx  # Kiểm tra quyền truy cập trước khi mở bảng quản trị
│   │   │   ├── AuthPage.tsx  # Màn hình đăng nhập và đăng ký
│   │   │   ├── CommunityPage.tsx  # Bảng tin và bộ lọc đánh giá
│   │   │   ├── ContactPage.tsx  # Ghép form, phần hướng dẫn và hộp thư góp ý
│   │   │   ├── ExplorePage.tsx  # Ghép tìm kiếm, bộ lọc và danh sách quán
│   │   │   ├── InfoPage.tsx  # Thông tin website
│   │   │   └── PlaceDetailPage.tsx  # Ghép thông tin quán, menu, bản đồ và đánh giá
│   │   ├── shared/  # Thành phần và tiện ích dùng ở nhiều tính năng
│   │   │   ├── api/  # Nền HTTP, kiểu phản hồi chung và upload
│   │   │   │   ├── apiTypes.ts  # Dạng phản hồi chuẩn và dữ liệu phân trang
│   │   │   │   ├── http.ts  # Đính token, gửi HTTP và xử lý lỗi
│   │   │   │   └── uploadApi.ts  # Gửi tệp dưới dạng multipart
│   │   │   ├── hooks/  # Quản lý tải dữ liệu và chuyển động dùng chung
│   │   │   │   ├── useResource.ts  # Tải dữ liệu, tải lại và hủy yêu cầu cũ
│   │   │   │   └── useTilt.ts  # Điều khiển hiệu ứng nghiêng theo con trỏ
│   │   │   ├── ui/  # Thành phần giao diện dùng chung
│   │   │   │   ├── Brand.tsx
│   │   │   │   ├── ErrorBoundary.tsx
│   │   │   │   ├── Icon.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   ├── Pagination.tsx
│   │   │   │   ├── Photo.tsx
│   │   │   │   ├── Select.css
│   │   │   │   ├── Select.tsx
│   │   │   │   ├── States.tsx
│   │   │   │   └── ToastContext.tsx
│   │   │   └── format.ts  # Định dạng ngày, tiền và kiểm tra ảnh
│   │   ├── styles/  # CSS nền và các quy tắc giao diện dùng chung hiện có
│   │   │   └── global.css  # Kiểu nền và quy tắc hiển thị hiện có
│   │   └── main.tsx  # Khởi động React và gắn các provider
│   ├── tests/  # Kiểm thử React, hợp đồng API và trình duyệt
│   │   ├── e2e/
│   │   │   └── app.spec.ts
│   │   └── frontend.test.tsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── playwright.config.ts
│   ├── README.md
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── vitest.config.ts
├── .dockerignore
├── .env.example
├── .gitignore
├── docker-compose.yml  # Chạy PostgreSQL và API
├── GEMINI.md
├── PRD_Website_Review_Thuc_Pham_Lang_Dai_Hoc.pdf
├── README.md
└── todo-backend-core.md
```

## Tìm đúng file khi sửa

| Công việc | File cần mở |
| --- | --- |
| Đổi cách hiện một thẻ quán | `frontend/src/features/places/RestaurantCard.tsx` |
| Đổi tiêu chí xếp quán trước khi phân trang | `backend/FoodReview.Api/Services/PlaceService.cs` |
| Đổi ô viết hoặc danh sách phản hồi | `frontend/src/features/reviews/ReviewReplies.tsx` |
| Đổi hợp đồng API phản hồi | `frontend/src/features/reviews/reviewsApi.ts` và `backend/FoodReview.Api/DTOs/ReviewReplyDtos.cs` |
| Đổi cách lưu hoặc tải phản hồi | `backend/FoodReview.Api/Services/ReviewReplyService.cs` |
| Đổi cách hiển thị lịch sử báo cáo | `frontend/src/features/account/MyReports.tsx` |
| Đổi nhãn trạng thái báo cáo trên nhiều trang | `frontend/src/features/reports/reportLabels.ts` |
| Đổi truy vấn lịch sử báo cáo | `backend/FoodReview.Api/Services/ReportService.cs` |
| Đổi thao tác kiểm duyệt | `frontend/src/features/admin/AdminDashboard.tsx` và `backend/FoodReview.Api/Services/AdminService.cs` |
| Đổi quy tắc gửi góp ý | `frontend/src/features/contact/ContactForm.tsx` và `backend/FoodReview.Api/Controllers/ContactController.cs` |

## Cách đặt file mới

- Đặt UI, các kiểu dữ liệu và hàm gọi API riêng cạnh nhau trong `frontend/src/features/<tính-năng>/`. Dùng `pages/` để ghép màn hình và xử lý điều hướng.
- Đặt thành phần dùng ở nhiều tính năng vào `frontend/src/shared/`. CSS riêng nên đi cùng tính năng. `styles/global.css` vẫn chứa các quy tắc cũ đang áp dụng toàn web.
- Backend dùng `Controllers/` cho HTTP, `Services/` cho nghiệp vụ và truy vấn, `DTOs/` cho định dạng yêu cầu hoặc phản hồi.
- Lưu dữ liệu thu thập ở `data/source/`. Khi cần nạp dữ liệu seed, cập nhật `backend/FoodReview.Api/Data/catalog.json` và kiểm tra quy trình nạp.
- Giữ `docs/schema.sql` tại đường dẫn được Docker và API dùng khi khởi động. Khi cần chuyển sang migration có phiên bản, có thể triển khai thành một đợt riêng để kiểm tra trên cơ sở dữ liệu hiện có.
