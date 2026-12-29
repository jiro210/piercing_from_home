import { moreCatalog, placeholder } from './moreCatalog';
export type CatalogCategory = 'service' | 'product';

export type MenuGroupId =
  | 'body' | 'all'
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
    subtitle: 'Toàn bộ danh mục',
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
    subtitle: 'Dái tai · Phần mềm ở dưới cùng',
    description: 'Lobe nằm ở phần thấp của tai. Ảnh minh họa giúp so một điểm nhấn đơn với cách phối nhiều điểm dọc dái tai.',
    durationOrSpec: '30 phút · Tại nhà',
    priceVnd: 250000,
    imageUrl: '/images/svc-ear-lobe.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ dái tai Lobe tối giản',
    badge: 'Phổ biến',
    featured: true,
    includes: ['Vị trí: dái tai', 'Nhóm: tai · dái tai'],
  },
  {
    id: 'svc-helix',
    category: 'service',
    groupId: 'ear-cartilage',
    name: 'Xỏ Vành Tai (Helix)',
    positionTag: 'Vành tai',
    subtitle: 'Sụn vành tai · Viền ngoài phía trên',
    description: 'Helix nằm trên viền sụn ngoài ở nửa trên tai, cao hơn cụm khuyên dái tai trong ảnh minh họa.',
    durationOrSpec: '35 phút · Tại nhà',
    priceVnd: 320000,
    imageUrl: '/images/svc-ear-helix.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ vành tai Helix với khuyên phẳng',
    badge: 'Yêu thích',
    featured: true,
    includes: ['Vị trí: viền ngoài phía trên', 'Nhóm: tai · sụn tai'],
  },
  {
    id: 'svc-conch',
    category: 'service',
    groupId: 'ear-cartilage',
    name: 'Xỏ Sụn Trong (Conch)',
    positionTag: 'Sụn trong',
    subtitle: 'Sụn trong · Vùng lõm giữa tai',
    description: 'Conch nằm trong vùng lõm giữa tai. Ảnh minh họa cho thấy vị trí sâu hơn so với Helix trên vành ngoài.',
    durationOrSpec: '40 phút · Tại nhà',
    priceVnd: 380000,
    imageUrl: '/images/svc-ear-conch.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ sụn trong Conch',
    featured: true,
    includes: ['Vị trí: hõm sụn giữa tai', 'Nhóm: tai · sụn tai'],
  },
  {
    id: 'svc-nose',
    category: 'service',
    groupId: 'face-nose',
    name: 'Xỏ Cánh Mũi (Nostril)',
    positionTag: 'Cánh mũi',
    subtitle: 'Cánh mũi · Điểm nhấn bên mũi',
    description: 'Nostril nằm ở một bên cánh mũi. Xem ảnh minh họa để hình dung vị trí điểm nhấn khi nhìn trực diện và nhìn nghiêng.',
    durationOrSpec: '35 phút · Tại nhà',
    priceVnd: 350000,
    imageUrl: '/images/svc-nostril.jpg',
    imageAlt: 'Ảnh tham khảo cận cảnh xỏ cánh mũi Nostril tinh tế',
    featured: true,
    includes: ['Vị trí: cánh mũi', 'Nhóm: mặt · mũi'],
  },
  {
    id: 'prd-titanium-stud',
    category: 'product',
    groupId: 'jewelry',
    name: 'Khuyên Titanium ASTM F136',
    positionTag: 'Khuyên gắn kèm',
    subtitle: 'Khuyên gắn kèm · Nụ đế phẳng',
    description: 'Mẫu khuyên labret đế phẳng với ren trong và thanh 1,2 mm. Danh mục mẫu ghi vật liệu là Titanium ASTM F136.',
    durationOrSpec: '1.2mm · Ren trong · Đế phẳng',
    priceVnd: 180000,
    imageUrl: '/images/prd-titanium-stud.jpg',
    imageAlt: 'Ảnh cận cảnh khuyên Titanium ASTM F136 đế phẳng',
    badge: 'Khuyên chuẩn',
    includes: ['Loại: khuyên labret đế phẳng', 'Vật liệu mẫu: Titanium ASTM F136'],
  },
  {
    id: 'prd-saline-spray',
    category: 'product',
    groupId: 'aftercare',
    name: 'Xịt Muối Sinh Lý Chăm Sóc',
    positionTag: 'Chăm sóc sau xỏ',
    subtitle: 'Sản phẩm gắn kèm · Chai dạng xịt',
    description: 'Mẫu chai 100 ml có vòi phun sương. Danh mục mẫu ghi thành phần là nước muối sinh lý 0,9%.',
    durationOrSpec: 'Chai 100ml · Vòi sương mịn',
    priceVnd: 95000,
    imageUrl: '/images/prd-saline-spray.svg',
    imageAlt: 'Chai xịt muối sinh lý chăm sóc lỗ xỏ tối giản',
    includes: ['Loại: dung dịch dạng xịt', 'Quy cách mẫu: chai 100 ml'],
  },
];

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

DEMO_CATALOG.push(...moreCatalog(DEMO_CATALOG));
DEMO_CATALOG.forEach((i) => { if (['svc-lip', 'svc-eyebrow', 'svc-navel', 'svc-tongue', 'prd-navel', 'prd-navel-ball', 'prd-tongue'].includes(i.id)) i.groupId = 'body'; });
MENU_GROUPS.splice(4, 0, { ...MENU_GROUPS[3], id: 'body', label: 'Môi, rốn, lưỡi, mày', subtitle: 'Vị trí ngoài tai, tư vấn kỹ trước khi xỏ' });
DEMO_CATALOG.forEach((i) => { if (i.imageUrl.endsWith('.svg')) i.imageUrl = placeholder(i.name); });
