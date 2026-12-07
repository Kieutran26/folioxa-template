/**
 * ============================================================================
 * FILE CẤU HÌNH NỘI DUNG PORTFOLIO (CHỈ CẦN SỬA FILE NÀY)
 * ============================================================================
 * Hướng dẫn nhanh:
 * 1. Đổi thông tin cá nhân, email, số điện thoại, ảnh đại diện bên dưới.
 * 2. Thay ảnh bằng cách chép file ảnh của bạn vào thư mục `assets/images/`
 *    hoặc `assets/projects/` rồi cập nhật tên file tương ứng.
 * 3. Lưu file này (Ctrl + S) và mở `index.html` trên trình duyệt để xem ngay!
 */

window.PORTFOLIO_DATA = {
  // 1. THÔNG TIN CHUNG & SEO
  site: {
    title: "Nguyễn Văn A — Hồ sơ năng lực Digital Marketing",
    description:
      "Hồ sơ năng lực Digital Marketing của Nguyễn Văn A — Nội dung gần gũi, SEO & tăng trưởng đa kênh.",
    brandName: "Nguyễn Văn A",
    wordmark: "NGUYEN VAN A",
    copyright: "© 2026 Nguyễn Văn A. Bảo lưu mọi quyền.",
    statusText: "available for work",
  },

  // 2. THÔNG TIN LIÊN HỆ & MẠNG XÃ HỘI
  contact: {
    role: "Chuyên viên Digital Marketing",
    badge: "DIGITAL MARKETING",
    tagline: "Digital Marketing · Nội dung gần gũi, SEO & tăng trưởng đa kênh",
    email: "hello@portchoice.site",
    phoneDisplay: "0901 234 567",
    phoneHref: "tel:+84901234567",
    location: "TP. Hồ Chí Minh, Việt Nam",
    footerBlurb:
      "Mình luôn sẵn sàng trò chuyện về Digital Marketing, nội dung thương hiệu hay ý tưởng tăng trưởng cho sản phẩm của bạn.",
    portraitImage: "./assets/images/contact-portrait.png",
    socials: [
      { label: "LinkedIn", icon: "linkedin", href: "./index.html#profile-contact" },
      { label: "X (Twitter)", icon: "x", href: "./index.html#profile-contact" },
      { label: "Dribbble", icon: "dribbble", href: "./index.html#profile-contact" },
      { label: "Behance", icon: "behance", href: "./index.html#profile-contact" },
      { label: "GitHub", icon: "github", href: "./index.html#profile-contact" },
    ],
  },

  // 3. PHẦN ĐẦU TRANG (HERO)
  hero: {
    profilePhoto: "./assets/images/avatar-profile.jpg",
    avatar3d: "./assets/images/avatar-3d.jpg",
    headlineLine1: "Chào bạn, mình là",
    headlineLine2: "Nguyễn Văn A mình làm về",
    headlineAccent: "Digital Marketing",
    headlineLine3: "và tăng trưởng thương hiệu",
    intro:
      "Chào bạn! Mình là Nguyễn Văn A — rất vui được đón bạn ghé thăm góc nhỏ này. Mình làm Digital Marketing, thích kể chuyện thương hiệu gần gũi và dùng dữ liệu để giúp sản phẩm tiếp cận đúng người, tăng trưởng bền vững.",
    ctaLabel: "Trò chuyện cùng mình",
    ctaHref: "#profile-contact",
  },

  // 4. GIỚI THIỆU & LỊCH SỬ LÀM VIỆC
  about: {
    heading: "Một chút về tôi",
    bio: "Mình là Nguyễn Văn A, hiện đang làm Digital Marketing. Mình thích kết hợp nội dung chân thành với dữ liệu thực tế — từ SEO, quảng cáo đa kênh đến tối ưu hành trình khách hàng — để mỗi chiến dịch đều tạo ra kết quả rõ ràng.",
    ctaLabel: "Liên hệ",
    ctaHref: "./contact.html",
    timelineSummary: "2025 — 2026 · 04 dự án",
    history: [
      {
        year: "2026",
        countLabel: "· 3 dự án",
        items: [
          {
            company: "Luma Coffee",
            scope: [
              "Xây dựng chân dung nhóm khách hàng văn phòng trẻ tại TP.HCM.",
              "Sản xuất chuỗi video ngắn TikTok & Reels giới thiệu trải nghiệm vị cà phê.",
              "Chạy quảng cáo Meta & TikTok Ads khoanh vùng bán kính cửa hàng.",
              "Đo lường đơn đặt thử trên landing page và tối ưu thông điệp mỗi tuần.",
            ],
            resultMetric: "+42%",
            resultLabel: "đơn đặt thử trong tháng đầu",
            resultDetail: "Đạt ROAS 3.4x và tăng trưởng mạnh lượt theo dõi tự nhiên.",
          },
          {
            company: "Mây Wear",
            scope: [
              "Triển khai Meta Catalog Ads & TikTok Shop cho bộ sưu tập Xuân–Hè.",
              "Cải thiện mô tả sản phẩm, bảng size rõ ràng và ưu đãi combo theo giỏ hàng.",
              "Thiết lập email tự động nhắc giỏ hàng bỏ quên và mã tri ân khách quay lại.",
              "Tối ưu SEO nhóm từ khóa thời trang công sở giúp tăng traffic tự nhiên.",
            ],
            resultMetric: "+38%",
            resultLabel: "tỷ lệ chuyển đổi đơn hàng",
            resultDetail: "Tỷ lệ khách hàng quay lại mua lần 2 cũng tăng thêm 26%.",
          },
          {
            company: "Bếp Xanh Organic",
            scope: [
              "Xây dựng bộ từ khóa theo cụm chủ đề (Topic Cluster) về thực phẩm sạch.",
              "Sản xuất hơn 60 bài hướng dẫn nấu ăn lành mạnh chuẩn SEO và dễ lưu lại.",
              "Đưa hơn 35 từ khóa chính vào Top 5 Google tìm kiếm tự nhiên.",
              "Kết hợp ebook thực đơn 7 ngày để thu thập danh sách email chăm sóc định kỳ.",
            ],
            resultMetric: "2.8x",
            resultLabel: "lượt truy cập tự nhiên sau 5 tháng",
            resultDetail: "Giúp thương hiệu giảm 40% chi phí phụ thuộc vào quảng cáo trả phí.",
          },
        ],
      },
      {
        year: "2025",
        countLabel: "· 1 dự án",
        items: [
          {
            company: "Sóng Nhạc Fest",
            scope: [
              "Lập lộ trình truyền thông 6 tuần theo 3 chặng: Teasing, Early Bird và Line-up.",
              "Chạy quảng cáo retargeting nhóm người đã xem trang bán vé nhưng chưa thanh toán.",
              "Phối hợp KOLs âm nhạc địa phương và email nhắc lịch mở bán ưu đãi.",
              "Theo dõi dữ liệu bán vé theo ngày để điều chỉnh ngân sách từng kênh kịp thời.",
            ],
            resultMetric: "−45%",
            resultLabel: "chi phí trên mỗi lượt mua vé (CPA)",
            resultDetail: "Toàn bộ vé Early Bird được bán hết chỉ sau 10 ngày mở bán.",
          },
        ],
      },
    ],
  },

  // 5. KỸ NĂNG & CÔNG CỤ
  skills: {
    heading: "Kỹ năng & công cụ",
    lead: "Những nền tảng quảng cáo, nội dung và đo lường mình dùng hằng ngày để giúp thương hiệu tăng trưởng đều đặn.",
    categories: [
      { id: "all", label: "Tất cả" },
      { id: "ads", label: "Quảng cáo" },
      { id: "content", label: "Nội dung & SEO" },
      { id: "data", label: "Dữ liệu & CRO" },
    ],
    items: [
      { name: "Google Ads", desc: "Search & Display", category: "ads", logo: "./assets/logos/googleads.svg" , iconBg: "#f4f8ff", glow: "rgba(66,133,244,.16)" },
      { name: "Meta Ads", desc: "FB & Instagram", category: "ads", logo: "./assets/logos/meta.svg" , iconBg: "#f0f7ff", glow: "rgba(6,104,225,.16)" },
      { name: "TikTok Ads", desc: "Short-form & Ads", category: "ads", logo: "./assets/logos/tiktok.svg" , iconBg: "#f5f5f3", glow: "rgba(24,24,23,.14)" },
      { name: "Google Analytics 4", desc: "Tracking & Funnel", category: "data", logo: "./assets/logos/googleanalytics.svg" , iconBg: "#fff8ef", glow: "rgba(227,116,0,.16)" },
      { name: "Semrush", desc: "SEO & Từ khóa", category: "content", logo: "./assets/logos/semrush.svg" , iconBg: "#fff5f0", glow: "rgba(255,100,45,.16)" },
      { name: "Notion", desc: "Content & Kế hoạch", category: "content", logo: "./assets/logos/notion.svg" , iconBg: "#f7f7f5", glow: "rgba(24,24,23,.13)" },
      { name: "Mailchimp", desc: "Email & Automation", category: "content", logo: "./assets/logos/mailchimp.svg" , iconBg: "#fffbea", glow: "rgba(217,170,0,.18)" },
      { name: "Looker Studio", desc: "Dashboard & KPI", category: "data", logo: "./assets/logos/looker.svg" , iconBg: "#f2f7ff", glow: "rgba(66,133,244,.16)" },
      { name: "HubSpot", desc: "CRM & Inbound", category: "content", logo: "./assets/logos/hubspot.svg" , iconBg: "#fff4f1", glow: "rgba(255,122,89,.16)" },
      { name: "Tag Manager", desc: "Tracking & CRO", category: "data", logo: "./assets/logos/googletagmanager.svg" , iconBg: "#f1f7ff", glow: "rgba(36,111,219,.16)" },
      { name: "YouTube", desc: "Video & Social", category: "ads", logo: "./assets/logos/youtube.svg" , iconBg: "#fff3f3", glow: "rgba(255,0,0,.14)" },
      { name: "Shopify", desc: "E-commerce Growth", category: "data", logo: "./assets/logos/shopify.svg" , iconBg: "#f3faee", glow: "rgba(149,191,71,.18)" },
    ],
  },

  // 6. CÁC DỰ ÁN TIÊU BIỂU (4 dự án đầu hiển thị ngoài trang chủ, cả 6 hiển thị ở trang Dự án)
  projects: [
    {
      slug: "luma-cold-brew",
      metricBadge: "+42% đơn đặt thử",
      featured: true,
      title: "Chiến dịch ra mắt Luma Cold Brew",
      client: "Luma Coffee Roasters",
      category: "Performance Ads & Social",
      year: "2026",
      highlight: "ROAS 3.4x trong tháng đầu",
      cover: "./assets/projects/cover-1.jpg",
      summary:
        "Ra mắt dòng cà phê ủ lạnh đóng chai tại TP.HCM bằng chuỗi video ngắn TikTok, quảng cáo Meta khoanh vùng văn phòng và trang đặt thử tối ưu chuyển đổi.",
      metrics: [
        { value: "+42%", label: "Đơn đặt thử vượt mục tiêu tháng đầu" },
        { value: "3.4x", label: "Tỷ suất sinh lời trên chi phí quảng cáo (ROAS)" },
        { value: "180K+", label: "Lượt xem tự nhiên trên TikTok & Reels" },
      ],
      context:
        "Thị trường cà phê tiện lợi cạnh tranh cao, thương hiệu Luma Coffee mới ra mắt chưa có độ nhận diện và ngân sách truyền thông còn giới hạn.",
      strategy: [
        "Xây dựng chân dung nhóm khách hàng văn phòng 23–32 tuổi tại quận 1, 3 và Bình Thạnh.",
        "Sản xuất 12 video ngắn TikTok & Reels xoay quanh tình huống “tỉnh táo 2 giờ chiều” với giọng điệu gần gũi.",
        "Chạy quảng cáo Meta & TikTok Ads khoanh vùng bán kính 3km quanh các tòa nhà văn phòng kèm ưu đãi combo dùng thử.",
        "Đo lường chuyển đổi từng sáng tạo bằng GA4 và tối ưu thông điệp hằng tuần.",
      ],
      tools: ["Meta Ads", "TikTok Ads", "GA4", "Looker Studio", "Canva"],
      gallery: [
        {
          image: "./assets/projects/cover-10.jpg",
          caption: "Bộ ấn phẩm sáng tạo & video ngắn chạy trên TikTok và Instagram Reels.",
        },
        {
          image: "./assets/projects/cover-11.jpg",
          caption: "Trang đích đặt thử Luma Cold Brew tối ưu thao tác đặt hàng trên di động.",
        },
      ],
    },
    {
      slug: "may-wear-ecommerce",
      metricBadge: "+38% tỷ lệ chuyển đổi",
      featured: true,
      title: "Tăng trưởng doanh số thời trang Mây Wear",
      client: "Mây Wear",
      category: "E-commerce & Retention",
      year: "2026",
      highlight: "+26% khách quay lại mua lần 2",
      cover: "./assets/projects/cover-2.jpg",
      summary:
        "Tối ưu toàn bộ phễu bán hàng đa kênh cho thương hiệu thời trang tối giản: Meta Catalog Ads, SEO bộ sưu tập và chuỗi email tự động chăm sóc giỏ hàng.",
      metrics: [
        { value: "+38%", label: "Tỷ lệ chuyển đổi đơn hàng trên website" },
        { value: "+26%", label: "Tỷ lệ khách hàng quay lại mua lần 2" },
        { value: "−22%", label: "Tỷ lệ bỏ giỏ hàng sau 60 ngày triển khai" },
      ],
      context:
        "Lưu lượng truy cập từ quảng cáo cao nhưng tỷ lệ bỏ giỏ hàng lớn và khách hàng ít quay lại mua lần thứ hai.",
      strategy: [
        "Cấu trúc lại tài khoản Meta Catalog Ads theo nhóm sản phẩm bán chạy và nhóm khách đã xem sản phẩm.",
        "Viết lại nội dung trang sản phẩm rõ chất liệu, bảng size thực tế và bổ sung gợi ý phối đồ combo.",
        "Thiết lập chuỗi 3 email tự động nhắc giỏ hàng bỏ quên và gửi mã ưu đãi sinh nhật cho khách cũ.",
        "Tối ưu SEO cho 25 trang danh mục thời trang công sở để tăng nguồn truy cập miễn phí.",
      ],
      tools: ["Meta Catalog Ads", "Email Automation", "SEO", "GA4", "CRO"],
      gallery: [
        {
          image: "./assets/projects/cover-12.jpg",
          caption: "Hình ảnh bộ sưu tập Xuân–Hè kết hợp Meta Catalog Ads theo hành vi xem.",
        },
        {
          image: "./assets/projects/cover-9.jpg",
          caption: "Trải nghiệm trang chi tiết sản phẩm và chuỗi email nhắc giỏ hàng bỏ quên.",
        },
      ],
    },
    {
      slug: "bep-xanh-organic-seo",
      metricBadge: "2.8x organic traffic",
      featured: true,
      title: "Tăng trưởng traffic tự nhiên Bếp Xanh",
      client: "Bếp Xanh Organic",
      category: "SEO & Inbound Content",
      year: "2025",
      highlight: "35+ từ khóa lọt Top 5 Google",
      cover: "./assets/projects/cover-3.jpg",
      summary:
        "Xây dựng chiến lược nội dung Topic Cluster chuẩn SEO và chuỗi ebook thực đơn lành mạnh giúp thương hiệu giảm phụ thuộc quảng cáo.",
      metrics: [
        { value: "2.8x", label: "Lưu lượng truy cập tự nhiên sau 5 tháng" },
        { value: "35+", label: "Từ khóa mục tiêu đạt vị trí Top 5 Google" },
        { value: "−40%", label: "Mức độ phụ thuộc vào ngân sách quảng cáo" },
      ],
      context:
        "Chi phí quảng cáo ngành thực phẩm sạch tăng liên tục, thương hiệu cần một kênh thu hút khách hàng bền vững và tiết kiệm hơn.",
      strategy: [
        "Nghiên cứu bộ từ khóa theo ý định tìm kiếm của gia đình trẻ quan tâm dinh dưỡng và thực đơn Eat Clean.",
        "Triển khai mô hình Topic Cluster với hơn 60 bài công thức dễ làm, hình ảnh rõ ràng và liên kết nội bộ mạch lạc.",
        "Tặng kèm ebook “Thực đơn 7 ngày lành mạnh” ngay trong bài viết để thu thập danh sách email chất lượng.",
        "Kiểm tra Technical SEO, tốc độ tải trang và tối ưu hiển thị đoạn trích nổi bật trên Google.",
      ],
      tools: ["Ahrefs", "Semrush", "Google Search Console", "Content SEO", "HubSpot"],
      gallery: [
        {
          image: "./assets/projects/cover-13.jpg",
          caption: "Hệ thống bài viết công thức nấu ăn chuẩn SEO và liên kết nội bộ theo cụm chủ đề.",
        },
        {
          image: "./assets/projects/cover-8.jpg",
          caption: "Ebook thực đơn 7 ngày lành mạnh giúp thu thập danh sách email chất lượng.",
        },
      ],
    },
    {
      slug: "song-nhac-fest-2025",
      metricBadge: "−45% CPA bán vé",
      featured: true,
      title: "Truyền thông & bán vé Sóng Nhạc 2025",
      client: "Sóng Nhạc Indie Fest",
      category: "Event Marketing & Ads",
      year: "2025",
      highlight: "Hết 100% vé Early Bird sau 10 ngày",
      cover: "./assets/projects/cover-4.jpg",
      summary:
        "Kế hoạch truyền thông 6 tuần theo 3 chặng mở bán vé, kết hợp KOLs âm nhạc địa phương, quảng cáo retargeting và email nhắc lịch sự kiện.",
      metrics: [
        { value: "−45%", label: "Chi phí trên mỗi lượt mua vé (CPA)" },
        { value: "100%", label: "Vé Early Bird bán hết chỉ trong 10 ngày" },
        { value: "3.200+", label: "Khán giả tham dự thực tế tại sự kiện" },
      ],
      context:
        "Thời gian truyền thông gấp rút trong 6 tuần, cần bán hết 3.000 vé với chi phí tiếp cận hợp lý.",
      strategy: [
        "Chia lộ trình truyền thông thành 3 chặng rõ ràng: Teasing tạo tò mò, mở bán Early Bird và công bố Line-up.",
        "Phối hợp 15 nhà sáng tạo nội dung âm nhạc địa phương chia sẻ playlist và câu chuyện hậu trường.",
        "Chạy quảng cáo retargeting nhóm người đã ghé trang bán vé nhưng chưa hoàn tất thanh toán.",
        "Cập nhật dashboard số lượng vé theo ngày để dồn ngân sách sang các nhóm quảng cáo hiệu quả nhất.",
      ],
      tools: ["Meta Ads", "Google Ads", "KOL Booking", "Email Marketing", "Looker Studio"],
      gallery: [
        {
          image: "./assets/projects/cover-10.jpg",
          caption: "Bộ key visual truyền thông đa kênh cho 3 chặng mở bán vé sự kiện.",
        },
        {
          image: "./assets/projects/cover-7.jpg",
          caption: "Trang đặt vé và luồng retargeting nhóm khán giả quan tâm sự kiện.",
        },
      ],
    },
    {
      slug: "tiem-banh-mua-thu",
      metricBadge: "+65% đơn đặt sớm",
      featured: false,
      title: "Chiến dịch Local SEO & đặt bánh dịp lễ",
      client: "Tiệm Bánh Mùa Thu",
      category: "Local SEO & Social",
      year: "2025",
      highlight: "Top 1 Google Maps khu vực quận 3",
      cover: "./assets/projects/cover-5.jpg",
      summary:
        "Tối ưu Google Business Profile, nội dung hình ảnh ấm cúng trên Instagram và chiến dịch đặt bánh sớm cho mùa Trung Thu & Giáng Sinh.",
      metrics: [
        { value: "+65%", label: "Đơn đặt bánh trước mùa lễ so với năm trước" },
        { value: "Top 1", label: "Hiển thị tìm kiếm Google Maps khu vực" },
        { value: "4.9★", label: "Điểm đánh giá trung bình từ 240+ khách hàng" },
      ],
      context:
        "Tiệm bánh thủ công có sản phẩm chất lượng nhưng ít khách mới biết đến ngoài tệp khách quen trong khu vực.",
      strategy: [
        "Tối ưu hồ sơ Google Maps với bộ ảnh sản phẩm, từ khóa khu vực và khuyến khích khách hàng để lại đánh giá thật.",
        "Xây dựng chuỗi bài viết kể chuyện nguyên liệu và hậu trường làm bánh trên Instagram & Facebook.",
        "Chạy quảng cáo bán kính 5km kèm ưu đãi đặt hộp quà sớm cho doanh nghiệp nhỏ.",
      ],
      tools: ["Google Maps SEO", "Instagram", "Meta Local Ads", "Canva"],
      gallery: [
        {
          image: "./assets/projects/cover-11.jpg",
          caption: "Bộ ảnh sản phẩm bánh thủ công tối ưu hiển thị trên Google Maps và Instagram.",
        },
        {
          image: "./assets/projects/cover-12.jpg",
          caption: "Chiến dịch quảng cáo bán kính 5km kèm ưu đãi đặt hộp quà doanh nghiệp.",
        },
      ],
    },
    {
      slug: "di-dau-cuoi-tuan",
      metricBadge: "12K+ subscribers",
      featured: false,
      title: "Phát triển cộng đồng & bản tin du lịch",
      client: "Đi Đâu Cuối Tuần",
      category: "Content & Newsletter",
      year: "2024",
      highlight: "Tỷ lệ mở email trung bình 48%",
      cover: "./assets/projects/cover-6.jpg",
      summary:
        "Xây dựng kênh nội dung gợi ý lịch trình du lịch ngắn ngày cho người đi làm, kết hợp SEO bài review và bản tin email gửi mỗi sáng thứ Sáu.",
      metrics: [
        { value: "12K+", label: "Người đăng ký bản tin tự nhiên sau 8 tháng" },
        { value: "48%", label: "Tỷ lệ mở email trung bình mỗi tuần" },
        { value: "14%", label: "Tỷ lệ nhấp vào lịch trình & ưu đãi đối tác" },
      ],
      context:
        "Nội dung du lịch thường khó giữ chân độc giả quay lại sau khi họ đã đọc xong một bài review đơn lẻ.",
      strategy: [
        "Tạo format bài viết lịch trình 48 giờ ngắn gọn, có chi phí dự kiến và bản đồ ghim sẵn địa điểm.",
        "Phát triển bản tin “Thứ Sáu đi đâu?” gửi định kỳ hàng tuần với giọng văn thân thiện như lời rủ của bạn bè.",
        "Hợp tác chéo cùng các homestay và quán cà phê địa phương để tặng mã ưu đãi độc quyền cho người đăng ký.",
      ],
      tools: ["Content Strategy", "SEO", "Newsletter", "Social Media", "GA4"],
      gallery: [
        {
          image: "./assets/projects/cover-13.jpg",
          caption: "Format bài viết lịch trình 48 giờ ngắn gọn, có chi phí dự kiến và bản đồ ghim.",
        },
        {
          image: "./assets/projects/cover-8.jpg",
          caption: "Bản tin email “Thứ Sáu đi đâu?” duy trì tỷ lệ mở trung bình 48%.",
        },
      ],
    },
  ],

  // 7. DỰ ÁN CÁ NHÂN (Gallery 3 tấm giãn mở)
  personalProjects: {
    heading: "Dự án cá nhân",
    lead: "Một vài dự án nhỏ và tài liệu mình tự làm để chia sẻ với cộng đồng làm Marketing — bạn cứ rê chuột để xem nhé!",
    items: [
      {
        num: "01",
        status: "Đang phát triển · 2026",
        title: "AdPulse Tracker",
        desc: "Mẫu bảng theo dõi ROAS, CPA và ngân sách quảng cáo đa kênh (Google, Meta, TikTok) gọn nhẹ trên Looker Studio & Sheets.",
        tags: ["Looker Studio", "GA4", "ROAS"],
        image: "./assets/projects/cover-7.jpg",
        href: "./projects.html",
      },
      {
        num: "02",
        status: "Chia sẻ miễn phí · 2025",
        title: "SEO Brief Kit",
        desc: "Bộ checklist nghiên cứu từ khóa và dàn ý bài viết chuẩn SEO tiếng Việt giúp đội nội dung triển khai nhanh và sát ý định tìm kiếm.",
        tags: ["SEO", "Ahrefs", "Content"],
        image: "./assets/projects/cover-8.jpg",
        href: "./projects.html",
      },
      {
        num: "03",
        status: "Bản tin tuần · 2025",
        title: "Growth Notes",
        desc: "Góc ghi chép gần gũi về các case study Digital Marketing, thử nghiệm A/B và bài học thực chiến mỗi tuần.",
        tags: ["Newsletter", "Case Study", "Growth"],
        image: "./assets/projects/cover-9.jpg",
        href: "./projects.html",
      },
    ],
  },

  // 8. CHỨNG CHỈ & CHUYÊN MÔN
  certificates: {
    heading: "Chứng chỉ & chuyên môn",
    items: [
      {
        year: "2026",
        issuer: "Google Skillshop",
        title: "Google Ads Search & Display Certified",
        desc: "Hoạch định từ khóa, tối ưu chiến dịch tìm kiếm & hiển thị, đấu thầu thông minh và đo lường chuyển đổi.",
        code: "GADS-2026-0842",
        bar: "linear-gradient(90deg,#4285F4 0%,#34A853 40%,#FBBC05 70%,#EA4335 100%)",
        logo: "./assets/logos/googleads.svg",
        skills: ["Search Ads", "Display Network", "Smart Bidding", "Conversion Tracking"],
      },
      {
        year: "2025",
        issuer: "Google Analytics Academy",
        title: "Google Analytics 4 (GA4) Certification",
        desc: "Thiết lập sự kiện đo lường hành trình khách hàng, đọc phễu chuyển đổi và phân tích hiệu quả đa kênh.",
        code: "GA4-89241",
        bar: "linear-gradient(90deg,#E37400 0%,#F9AB00 100%)",
        logo: "./assets/logos/googleanalytics.svg",
        skills: ["Event Tracking", "Funnel Analysis", "Attribution", "Looker Studio"],
      },
      {
        year: "2025",
        issuer: "Meta Blueprint",
        title: "Meta Certified Digital Marketing Associate",
        desc: "Xây dựng chiến dịch Facebook & Instagram Ads, thử nghiệm A/B nội dung và tối ưu chi phí tiếp cận.",
        code: "META-41902",
        bar: "linear-gradient(90deg,#0668E1 0%,#00C6FF 100%)",
        logo: "./assets/logos/meta.svg",
        skills: ["Meta Ads Manager", "A/B Testing", "Catalog Ads", "Retargeting"],
      },
      {
        year: "2024",
        issuer: "HubSpot Academy",
        title: "Inbound & Content Marketing Certified",
        desc: "Kể chuyện thương hiệu gần gũi, xây dựng phễu nội dung thu hút khách hàng tự nhiên và nuôi dưỡng qua email.",
        code: "HUB-2024-773",
        bar: "linear-gradient(90deg,#FF7A59 0%,#FFB088 100%)",
        logo: "./assets/logos/hubspot.svg",
        skills: ["Inbound Funnel", "Content Strategy", "Lead Nurturing", "Email Automation"],
      },
      {
        year: "2024",
        issuer: "Semrush Academy",
        title: "SEO & Keyword Strategy Specialist",
        desc: "Nghiên cứu từ khóa theo ý định tìm kiếm, tối ưu On-page SEO và kiểm tra sức khỏe kỹ thuật website.",
        code: "SEMR-11820",
        bar: "linear-gradient(90deg,#FF642D 0%,#FF9F43 100%)",
        logo: "./assets/logos/semrush.svg",
        skills: ["Keyword Research", "Topic Cluster", "On-page SEO", "Technical Audit"],
      },
      {
        year: "2023",
        issuer: "TikTok Academy",
        title: "TikTok Performance & Creative Marketing",
        desc: "Lên ý tưởng video ngắn tự nhiên, tối ưu 3 giây đầu và chạy quảng cáo chuyển đổi trên TikTok Ads.",
        code: "TTK-30519",
        bar: "linear-gradient(90deg,#181817 0%,#25F4EE 55%,#FE2C55 100%)",
        logo: "./assets/logos/tiktok.svg",
        skills: ["Short-form Creative", "Hook Optimization", "TikTok Ads", "TikTok Shop"],
      },
    ],
  },
};
