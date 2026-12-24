export type CatalogCategory = 'service' | 'product';

export type MenuGroupId =
  | 'all'
  | 'ear-lobe'
  | 'ear-cartilage'
  | 'face-nose'
  | 'jewelry'
  | 'aftercare';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  targetGroup: MenuGroupId;
}

export interface MenuGroup {
  id: MenuGroupId;
  section: 'Vị trí xỏ khuyên' | 'Khuyên & Chăm sóc';
  label: string;
  subtitle: string;
}

export interface CatalogItem {
  id: string;
  category: CatalogCategory;
  groupId: Exclude<MenuGroupId, 'all'>;
  name: string;
  positionTag: string;
  subtitle: string;
  description: string;
  durationOrSpec: string;
  healingTime?: string;
  painLevel?: string;
  priceVnd: number;
  imageUrl: string;
  imageAlt: string;
  badge?: string;
  featured?: boolean;
  keywords?: string[];
  includes: string[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-studio',
    eyebrow: 'Studio tại nhà · Vô trùng chuẩn y tế',
    title: 'Tinh tế trong từng mũi kim, êm ái ngay tại nhà bạn',
    description:
      'Trải nghiệm bộ sưu tập dịch vụ xỏ khuyên theo vị trí và khuyên Titanium ASTM F136 được tuyển chọn riêng.',
    imageUrl: '/images/hero-studio-1.jpg',
    imageAlt: 'Bộ khuyên Titanium và vàng trên khay đá travertine trong ánh sáng tự nhiên',
    ctaLabel: 'Khám phá dịch vụ nổi bật',
    targetGroup: 'all',
  },
  {
    id: 'slide-ear-stack',
    eyebrow: 'Phối khuyên theo dáng tai',
    title: 'Thiết kế cụm tai cân đối & tối giản',
    description:
      'Từ dái tai cổ điển (Lobe) đến vành tai (Helix) và sụn trong (Conch) — tư vấn góc xỏ hài hòa khuôn mặt.',
    imageUrl: '/images/hero-studio-2.jpg',
    imageAlt: 'Cận cảnh phối khuyên Helix và Lobe tối giản với ánh sáng studio dịu nhẹ',
    ctaLabel: 'Xem nhóm xỏ sụn tai',
    targetGroup: 'ear-cartilage',
  },
];

export const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'all',
    section: 'Vị trí xỏ khuyên',
    label: 'Tất cả dịch vụ & sản phẩm',
    subtitle: 'Toàn bộ danh mục demo B1',
  },
  {
    id: 'ear-lobe',
    section: 'Vị trí xỏ khuyên',
    label: 'Dái tai (Lobe)',
    subtitle: 'Nhẹ nhàng, dễ phối nhiều khuyên',
  },
  {
    id: 'ear-cartilage',
    section: 'Vị trí xỏ khuyên',
    label: 'Sụn tai (Helix / Conch)',
    subtitle: 'Điểm nhấn cá tính trên vành và lòng tai',
  },
  {
    id: 'face-nose',
    section: 'Vị trí xỏ khuyên',
    label: 'Mũi (Nostril)',
    subtitle: 'Đo góc chuẩn, tinh tế và thanh thoát',
  },
  {
    id: 'jewelry',
    section: 'Khuyên & Chăm sóc',
    label: 'Khuyên Titanium F136',
    subtitle: 'Chuẩn an toàn cho lỗ xỏ mới',
  },
  {
    id: 'aftercare',
    section: 'Khuyên & Chăm sóc',
    label: 'Dung dịch chăm sóc',
    subtitle: 'Vệ sinh dịu nhẹ mỗi ngày',
  },
];

export const DEMO_CATALOG: CatalogItem[] = [
  {
    id: 'svc-lobe-basic',
    category: 'service',
    groupId: 'ear-lobe',
    name: 'Xỏ Dái Tai (Lobe)',
    positionTag: 'Dái tai',
    subtitle: 'Vị trí cổ điển, dễ phối nụ đá hoặc vòng nhỏ dọc dái tai',
    description:
      'Điểm nhấn nằm ở phần dái tai phía dưới, phù hợp cả người mới lẫn khách muốn phối thêm lỗ thứ 2–3.',
    durationOrSpec: '30 phút · Tại nhà (mẫu)',
    priceVnd: 250000,
    imageUrl: '/images/svc-ear-lobe.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ dái tai Lobe tối giản',
    badge: 'Phổ biến',
    featured: true,
    keywords: ['lobe', 'dai tai', 'dái tai', 'ear lobe', 'tai'],
    includes: [
      'Tư vấn vị trí cân đối hai bên tai',
      'Dụng cụ đóng gói riêng theo quy chuẩn Demo',
      'Hướng dẫn chung sau buổi hẹn',
    ],
  },
  {
    id: 'svc-helix',
    category: 'service',
    groupId: 'ear-cartilage',
    name: 'Xỏ Vành Tai (Helix)',
    positionTag: 'Vành tai',
    subtitle: 'Tạo điểm nhấn dọc viền tai ngoài, hợp khuyên vòng & nụ nhỏ',
    description:
      'Vị trí nằm trên vành tai ngoài, dễ nhìn thấy khi vén tóc và kết hợp đẹp cùng cụm khuyên dái tai.',
    durationOrSpec: '35 phút · Tại nhà (mẫu)',
    priceVnd: 320000,
    imageUrl: '/images/svc-ear-helix.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ vành tai Helix với khuyên phẳng',
    badge: 'Yêu thích',
    featured: true,
    keywords: ['helix', 'vanh tai', 'vành tai', 'sun tai', 'sụn tai', 'cartilage'],
    includes: [
      'Đo và đánh dấu vị trí theo dáng tai',
      'Khuyên thử mẫu & tư vấn phối cụm tai',
      'Hướng dẫn chung sau buổi hẹn',
    ],
  },
  {
    id: 'svc-conch',
    category: 'service',
    groupId: 'ear-cartilage',
    name: 'Xỏ Sụn Trong (Conch)',
    positionTag: 'Sụn trong',
    subtitle: 'Điểm nhấn gọn trong hốc tai, hợp nụ đá nhỏ hoặc vòng ôm',
    description:
      'Vị trí nằm trong lòng tai giữa, nổi bật trực diện mà vẫn gọn gàng khi phối cùng các vị trí trên vành tai.',
    durationOrSpec: '40 phút · Tại nhà (mẫu)',
    priceVnd: 380000,
    imageUrl: '/images/svc-ear-conch.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ sụn trong Conch',
    featured: true,
    keywords: ['conch', 'sun trong', 'sụn trong', 'sun tai', 'sụn tai', 'cartilage'],
    includes: [
      'Tư vấn góc xỏ và kiểu dáng khuyên phù hợp',
      'Đánh dấu vị trí để khách duyệt trước',
      'Hướng dẫn chung sau buổi hẹn',
    ],
  },
  {
    id: 'svc-nose',
    category: 'service',
    groupId: 'face-nose',
    name: 'Xỏ Cánh Mũi (Nostril)',
    positionTag: 'Cánh mũi',
    subtitle: 'Điểm nhấn nhỏ trên đường cong cánh mũi, hợp nụ tối giản',
    description:
      'Vị trí nằm ở phần cánh mũi bên ngoài, tạo nét thanh thoát khi nhìn trực diện lẫn góc nghiêng.',
    durationOrSpec: '35 phút · Tại nhà (mẫu)',
    priceVnd: 350000,
    imageUrl: '/images/svc-nostril.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ cánh mũi Nostril tinh tế',
    featured: true,
    keywords: ['nostril', 'nose', 'canh mui', 'cánh mũi', 'mui', 'mũi'],
    includes: [
      'Định vị tỉ lệ khuôn mặt trước khi thực hiện',
      'Tư vấn dáng khuyên gắn kèm',
      'Hướng dẫn chung sau buổi hẹn',
    ],
  },
  {
    id: 'prd-titanium-stud',
    category: 'product',
    groupId: 'jewelry',
    name: 'Khuyên Titanium ASTM F136',
    positionTag: 'Khuyên gắn kèm',
    subtitle: 'Dòng khuyên labret đế phẳng để bạn khám phá cùng lịch xỏ',
    description:
      'Khuyên gắn kèm kiểu đế phẳng (flat-back), chất liệu Titanium ASTM F136 theo fixture mẫu của B1.',
    durationOrSpec: '1.2mm · Ren trong · Đế phẳng',
    priceVnd: 180000,
    imageUrl: '/images/prd-titanium-stud.jpg',
    imageAlt: 'Ảnh cận cảnh khuyên Titanium ASTM F136 đế phẳng',
    badge: 'Khuyên mẫu',
    keywords: ['titanium', 'astm f136', 'khuyen', 'khuyên', 'stud', 'labret', 'jewelry', 'trang suc'],
    includes: ['Chất liệu Titanium ASTM F136 (theo fixture mẫu)', 'Tùy chọn chiều dài thanh theo vị trí xỏ'],
  },
  {
    id: 'prd-saline-spray',
    category: 'product',
    groupId: 'aftercare',
    name: 'Xịt Muối Sinh Lý Chăm Sóc',
    positionTag: 'Phụ kiện chăm sóc',
    subtitle: 'Dạng xịt sương tiện mang theo khi khám phá danh mục chăm sóc',
    description:
      'Sản phẩm mẫu thuộc nhóm dung dịch chăm sóc dạng chai xịt 100ml để gắn kèm lịch hẹn trong bản Demo B1.',
    durationOrSpec: 'Chai 100ml · Vòi sương mịn',
    priceVnd: 95000,
    imageUrl: '/images/prd-saline-spray.svg',
    imageAlt: 'Chai xịt muối sinh lý chăm sóc lỗ xỏ tối giản',
    keywords: ['saline', 'nuoc muoi', 'nước muối', 'cham soc', 'chăm sóc', 'aftercare', 'spray'],
    includes: ['Phân loại chai xịt 100ml (mẫu Demo)', 'Tham khảo gắn kèm cùng lịch xỏ'],
  },
];

export const SAFETY_PROCESS_STEPS = [
  'Tư vấn vị trí và chọn khuyên phù hợp dáng tai / khuôn mặt',
  'Sát khuẩn và đánh dấu vị trí để bạn duyệt trước khi xỏ',
  'Sử dụng kim vô trùng dùng một lần, mở trực tiếp trước mặt bạn',
  'Hướng dẫn chăm sóc sau xỏ và hẹn kiểm tra độ lành',
] as const;

export const MATERIAL_NOTES = [
  {
    name: 'Titanium ASTM F136',
    note: 'Nhẹ, an toàn, phù hợp cho lỗ xỏ mới.',
  },
  {
    name: 'Vàng 14K / 18K đặc',
    note: 'Chọn vàng đặc; không dùng loại mạ cho lỗ xỏ mới.',
  },
  {
    name: 'Bạc 925',
    note: 'Chỉ nên đeo khi lỗ xỏ đã lành hẳn.',
  },
] as const;

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}
