import { useState } from 'react';
import { DEMO_CATALOG } from '../data/demoCatalog';

const services = DEMO_CATALOG.filter((item) => item.category === 'service');
const demoDays = [
  { id: 'monday', label: 'Thứ Hai (mẫu)', times: ['10:00', '13:30', '16:00'] },
  { id: 'wednesday', label: 'Thứ Tư (mẫu)', times: ['09:30', '14:00', '17:30'] },
  { id: 'saturday', label: 'Thứ Bảy (mẫu)', times: ['09:00', '11:30', '15:00'] },
];

const fieldClass =
  'mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-line)] bg-white px-3 text-sm text-[#18181B]';

export function BookingDemo() {
  const [serviceId, setServiceId] = useState('');
  const [dayId, setDayId] = useState('');
  const [time, setTime] = useState('');
  const [summary, setSummary] = useState('');
  const service = services.find((item) => item.id === serviceId);
  const day = demoDays.find((item) => item.id === dayId);
  const canReview = Boolean(service && day?.times.includes(time));

  return (
    <section
      aria-labelledby="booking-demo-heading"
      className="rounded-2xl border border-[var(--color-line)] bg-white px-4 py-5 sm:px-6"
    >
      <h2 id="booking-demo-heading" className="font-display text-2xl font-semibold text-[#18181B]">
        Thử chọn lịch hẹn
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        Dữ liệu mẫu · Giờ Việt Nam · Lựa chọn này chỉ dùng để xem thử luồng đặt lịch.
      </p>
      <form
        className="mt-4 grid gap-3 sm:grid-cols-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (service && day?.times.includes(time)) {
            setSummary(`${service.name} · ${day.label} · ${time}`);
          }
        }}
      >
        <label className="text-sm font-semibold text-[#18181B]">
          Dịch vụ
          <select
            className={fieldClass}
            value={serviceId}
            onChange={(event) => {
              setServiceId(event.target.value);
              setTime('');
              setSummary('');
            }}
          >
            <option value="">Chọn dịch vụ</option>
            {services.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-[#18181B]">
          Ngày mẫu
          <select
            className={fieldClass}
            value={dayId}
            onChange={(event) => {
              setDayId(event.target.value);
              setTime('');
              setSummary('');
            }}
          >
            <option value="">Chọn ngày mẫu</option>
            {demoDays.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-[#18181B]">
          Giờ mẫu
          <select
            className={fieldClass}
            value={time}
            disabled={!service || !day}
            onChange={(event) => {
              setTime(event.target.value);
              setSummary('');
            }}
          >
            <option value="">Chọn giờ mẫu</option>
            {day?.times.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <div className="sm:col-span-3">
          <button type="submit" disabled={!canReview} className="min-h-[44px] rounded-full bg-[#18181B] px-4 text-sm font-semibold text-white disabled:opacity-50">
            Xem lựa chọn
          </button>
          <p role="status" className={summary ? 'mt-3 text-sm text-stone-700' : undefined}>
            {summary && `Lịch mẫu: ${summary}. Chưa tạo đơn hay giữ chỗ.`}
          </p>
        </div>
      </form>
    </section>
  );
}