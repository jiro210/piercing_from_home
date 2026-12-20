export type CatalogCategory = 'service' | 'product';

export interface CatalogItem {
  id: string;
  category: CatalogCategory;
  name: string;
  subtitle: string;
  durationOrSpec: string;
  priceVnd: number;
  badge?: string;
  accentBg: string;
  accentText: string;
}

export const DEMO_CATALOG: CatalogItem[] = [
  {
    id: 'svc-lobe-basic',
    category: 'service',
    name: 'Xỏ Dái Tai (Lobe)',
    subtitle: 'Dịch vụ xỏ tại nhà · Kim y tế vô trùng 1 lần',
    durationOrSpec: '30 phút · Tại nhà',
    priceVnd: 250000,
    badge: 'Phổ biến',
    accentBg: 'bg-amber-100',
    accentText: 'text-amber-900',
  },
  {
    id: 'svc-helix',
    category: 'service',
    name: 'Xỏ Vành Tai (Helix)',
    subtitle: 'Tư vấn vị trí chuẩn dáng tai · Kèm vệ sinh',
    durationOrSpec: '35 phút · Tại nhà',
    priceVnd: 320000,
    badge: 'Yêu thích',
    accentBg: 'bg-rose-100',
    accentText: 'text-rose-900',
  },
  {
    id: 'svc-conch',
    category: 'service',
    name: 'Xỏ Sụn Trong (Conch)',
    subtitle: 'Kỹ thuật viên nhiều kinh nghiệm · Ít sưng',
    durationOrSpec: '40 phút · Tại nhà',
    priceVnd: 380000,
    accentBg: 'bg-stone-200',
    accentText: 'text-stone-800',
  },
  {
    id: 'svc-nose',
    category: 'service',
    name: 'Xỏ Cánh Mũi (Nostril)',
    subtitle: 'Đo góc chuẩn khuôn mặt · Vô trùng tuyệt đối',
    durationOrSpec: '35 phút · Tại nhà',
    priceVnd: 350000,
    accentBg: 'bg-orange-100',
    accentText: 'text-orange-900',
  },
  {
    id: 'prd-titanium-stud',
    category: 'product',
    name: 'Khuyên Titanium ASTM F136',
    subtitle: 'An toàn cho lỗ mới xỏ · Không gỉ, không kích ứng',
    durationOrSpec: '1.2mm · Ren trong',
    priceVnd: 180000,
    badge: 'Khuyên chuẩn',
    accentBg: 'bg-emerald-100',
    accentText: 'text-emerald-900',
  },
  {
    id: 'prd-saline-spray',
    category: 'product',
    name: 'Xịt Muối Sinh Lý Chăm Sóc',
    subtitle: 'Hỗ trợ làm sạch dịu nhẹ hằng ngày sau xỏ',
    durationOrSpec: 'Chai 100ml',
    priceVnd: 95000,
    accentBg: 'bg-sky-100',
    accentText: 'text-sky-900',
  },
];

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}
