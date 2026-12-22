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
    subtitle: 'Kim y tế vô trùng 1 lần · Thao tác êm nhẹ tại nhà',
    description:
      'Lựa chọn khởi đầu lý tưởng cho cả người mới xỏ lần đầu lẫn khách muốn phối thêm lỗ thứ 2–3 dọc dái tai.',
    durationOrSpec: '30 phút · Tại nhà',
    healingTime: '6 – 8 tuần',
    painLevel: 'Nhẹ (2/10)',
    priceVnd: 250000,
    imageUrl: '/images/svc-ear-lobe.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ dái tai Lobe tối giản',
    badge: 'Phổ biến',
    featured: true,
    includes: [
      'Kim xỏ y tế vô trùng dùng 1 lần',
      'Khăn và dụng cụ sát khuẩn đóng gói riêng',
      'Hướng dẫn chăm sóc chi tiết sau xỏ',
    ],
  },
  {
    id: 'svc-helix',
    category: 'service',
    groupId: 'ear-cartilage',
    name: 'Xỏ Vành Tai (Helix)',
    positionTag: 'Vành tai',
    subtitle: 'Tư vấn vị trí chuẩn dáng tai · Phối đẹp với khuyên vòng & nụ',
    description:
      'Vị trí sụn ngoài thanh lịch, dễ tạo điểm nhấn riêng biệt khi kết hợp cùng cụm khuyên dái tai.',
    durationOrSpec: '35 phút · Tại nhà',
    healingTime: '4 – 6 tháng',
    painLevel: 'Vừa (4/10)',
    priceVnd: 320000,
    imageUrl: '/images/svc-ear-helix.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ vành tai Helix với khuyên phẳng',
    badge: 'Yêu thích',
    featured: true,
    includes: [
      'Đo và đánh dấu vị trí cân đối hai bên',
      'Kim xỏ chuyên dụng cho mô sụn',
      'Tư vấn lịch tái kiểm tra độ lành',
    ],
  },
  {
    id: 'svc-conch',
    category: 'service',
    groupId: 'ear-cartilage',
    name: 'Xỏ Sụn Trong (Conch)',
    positionTag: 'Sụn trong',
    subtitle: 'Kỹ thuật viên nhiều kinh nghiệm · Hạn chế cọ xát tóc',
    description:
      'Nằm gọn trong hốc tai trong, vừa tinh tế khi đeo nụ đá nhỏ vừa ấn tượng khi chuyển sang vòng sau khi lành.',
    durationOrSpec: '40 phút · Tại nhà',
    healingTime: '5 – 8 tháng',
    painLevel: 'Vừa (5/10)',
    priceVnd: 380000,
    imageUrl: '/images/svc-ear-conch.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ sụn trong Conch',
    featured: true,
    includes: [
      'Tư vấn kích thước thanh khuyên phù hợp độ dày sụn',
      'Vô trùng chuẩn studio ngay tại không gian của bạn',
      'Theo dõi chăm sóc qua hộp thư',
    ],
  },
  {
    id: 'svc-nose',
    category: 'service',
    groupId: 'face-nose',
    name: 'Xỏ Cánh Mũi (Nostril)',
    positionTag: 'Cánh mũi',
    subtitle: 'Đo góc chuẩn khuôn mặt · Vô trùng tuyệt đối',
    description:
      'Thực hiện cẩn trọng theo đường cong cánh mũi giúp khuyên ôm sát tự nhiên, thanh thoát khi nhìn trực diện lẫn góc nghiêng.',
    durationOrSpec: '35 phút · Tại nhà',
    healingTime: '3 – 6 tháng',
    painLevel: 'Vừa (4/10)',
    priceVnd: 350000,
    imageUrl: '/images/svc-nostril.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ cánh mũi Nostril tinh tế',
    featured: true,
    includes: [
      'Định vị tỉ lệ khuôn mặt trước khi xỏ',
      'Kim y tế siêu bén giảm sưng đỏ',
      'Hướng dẫn vệ sinh tránh kích ứng',
    ],
  },
  {
    id: 'prd-titanium-stud',
    category: 'product',
    groupId: 'jewelry',
    name: 'Khuyên Titanium ASTM F136',
    positionTag: 'Khuyên gắn kèm',
    subtitle: 'Ren trong an toàn cho lỗ mới · Không gỉ, không kích ứng',
    description:
      'Khuyên labret đế phẳng (flat-back) làm từ Titanium cấp độ cấy ghép ASTM F136, nhẹ và êm khi ngủ.',
    durationOrSpec: '1.2mm · Ren trong · Đế phẳng',
    priceVnd: 180000,
    imageUrl: '/images/prd-titanium-stud.jpg',
    imageAlt: 'Ảnh cận cảnh khuyên Titanium ASTM F136 đế phẳng',
    badge: 'Khuyên chuẩn',
    includes: ['Chất liệu Titanium ASTM F136', 'Chiều dài thanh chọn theo vị trí xỏ'],
  },
  {
    id: 'prd-saline-spray',
    category: 'product',
    groupId: 'aftercare',
    name: 'Xịt Muối Sinh Lý Chăm Sóc',
    positionTag: 'Chăm sóc sau xỏ',
    subtitle: 'Tia sương mịn giúp làm sạch dịu nhẹ hằng ngày',
    description:
      'Dung dịch nước muối sinh lý 0.9% vô trùng dạng xịt sương, giúp rửa trôi bụi bẩn mà không cần chạm tay trực tiếp.',
    durationOrSpec: 'Chai 100ml · Vòi sương mịn',
    priceVnd: 95000,
    imageUrl: '/images/prd-saline-spray.svg',
    imageAlt: 'Chai xịt muối sinh lý chăm sóc lỗ xỏ tối giản',
    includes: ['Nước muối sinh lý 0.9% vô trùng', 'Dùng được cho mọi vị trí xỏ'],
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
