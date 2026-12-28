// Cấu hình hồ sơ cá nhân — sửa trực tiếp file này rồi lưu/commit lên GitHub.
// KHÔNG cần chỉnh sửa hay mã hóa lại file index.html.
// Để ẩn một nút mạng xã hội, đặt giá trị thành chuỗi rỗng ''.
window.BIO_CONFIG = {
  // Thông tin cơ bản
  name: 'Phan Lâm Nguyên',
  tagline: 'chill guy',
  location: 'TP. Hồ Chí Minh',
  timezone: 'Asia/Ho_Chi_Minh',
  website: 'https://nguyenparis.id.vn',
  email: 'nguyendz290@gmail.com',

  // Ảnh (đường dẫn tính từ index.html hoặc URL https://...)
  // Đặt '' để dùng ảnh mặc định / hình vẽ SVG
  images: {
    background: '',
    avatar: './media/avatar/avatar.png',
    logo: '',
    discordBanner: ''
  },

  // Thẻ website nổi bật ở cột phải
  featured: {
    name: 'Nguyen Paris',
    url: '',
    description: ''
  },

  // Thẻ Discord (khi đồng bộ live qua japi.rest / Lanyard, tên và trạng thái sẽ tự cập nhật)
  discord: {
    tag: 'nguyen_dzz',
    bio: '',
    status: 'player'
  },

  // Các nút mạng xã hội hình tròn bên trái (đặt '' để ẩn)
  social: {
    discord: 'https://discord.com/users/616194434765291540',
    locket: 'https://locket.cam/nguyendzvcut',
    github: 'https://github.com/nguyendzz/',
    instagram: 'https://www.instagram.com/lwzngyn/',
    facebook: 'https://www.facebook.com/nguyenphwn/',
    tiktok: ''
  },

  // Mục Elsewhere (các thẻ lớn bên dưới)
  // scene có thể là: 'lake', 'city', 'banner', 'lanterns', 'meteors', 'twilight'
  highlightsTitle: 'Elsewhere',
  highlights: [
    { social: 'github', title: 'GitHub', description: '', url: '', image: '', scene: 'lake' },
    { social: 'instagram', title: 'Instagram', description: '', url: '', image: '', scene: 'city' },
    { social: 'locket', title: 'Locket', description: '', url: '', image: '', scene: 'banner' },
    { social: 'facebook', title: 'Facebook', description: '', url: '', image: '', scene: 'lanterns' },
    { social: 'tiktok', title: 'TikTok', description: '', url: 'https://www.tiktok.com/@lwzng', image: '', scene: 'meteors' }
  ],

  // Bảng màu chủ đạo & chu kỳ tự đổi màu (giây)
  colorCycleSeconds: 128,
  accents: [
    { color: '#FFAFC7', bright: '#FF8EB8', name: 'Hồng pastel' },
    { color: '#A8D8FF', bright: '#75BFFF', name: 'Băng xanh' },
    { color: '#CBB4FF', bright: '#AE91FF', name: 'Tím sương' },
    { color: '#9BF2D8', bright: '#62E6BE', name: 'Ngọc bạc hà' },
    { color: '#FFD2A6', bright: '#FFB26B', name: 'Cam đào ánh trăng' },
    { color: '#9BEEFF', bright: '#5CE1FF', name: 'Lam ngọc cực quang' },
    { color: '#F7B8FF', bright: '#EA8AFF', name: 'Tím phong lan' },
    { color: '#FFB3B3', bright: '#FF858E', name: 'San hô sương sớm' }
  ],

  // Nhạc nền & âm lượng mặc định (0 - 100)
  volume: 38,
  holdSound: true,
  tracks: [
    { title: 'Midnight Bloom', subtitle: 'Ambient lo-fi', src: './media/music/01.mp3', cover: '', bpm: 80, scene: 'city' },
    { title: 'Silver Lake', subtitle: 'Dream ambient', src: './media/music/02.mp3', cover: '', bpm: 72, scene: 'lake' },
    { title: 'When the Last Petal Falls', subtitle: 'Night lo-fi', src: './media/music/03.mp3', cover: '', bpm: 75, scene: 'twilight' }
  ]
};
