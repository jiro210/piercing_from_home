// Đối soát cọc từ webhook SePay (đủ 5 điều kiện, chống trùng) và thông báo Telegram
export async function notify(env, text) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return;
  await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text }) }).catch(() => {});
}

export async function sepay(req, env) {
  const reply = (status, body) => Response.json(body, { status });
  if (!env.SEPAY_API_KEY || !env.PAY_ACCOUNT) return reply(503, { success: false });
  if (req.headers.get('authorization') !== 'Apikey ' + env.SEPAY_API_KEY) return reply(401, { success: false });
  const raw = await req.text();
  let t;
  try { t = JSON.parse(raw); } catch { return reply(400, { success: false }); }
  if (t.id === undefined || t.id === null) return reply(400, { success: false });
  if (t.transferType !== 'in') return reply(200, { success: true });
  const db = env.DB;
  const tx = String(t.id);
  if (await db.prepare('SELECT 1 AS x FROM payments WHERE provider_tx_id=?').bind(tx).first()) return reply(200, { success: true });
  const code = (String(t.content || '').toUpperCase().match(/PX[0-9A-F]{8}/) || [null])[0];
  const b = code ? await db.prepare('SELECT * FROM bookings WHERE code=?').bind(code).first() : null;
  const now = Date.now();
  let result = 'MISMATCH';
  if (String(t.accountNumber) !== String(env.PAY_ACCOUNT)) result = 'WRONG_ACCOUNT';
  else if (b && t.transferAmount === b.deposit) {
    const waiting = b.status === 'AWAITING_DEPOSIT' || b.status === 'NEEDS_ADMIN_REVIEW';
    result = now > b.hold_until || b.status === 'EXPIRED' ? 'LATE' : waiting ? 'PAID' : 'EXTRA';
  }
  const steps = [db.prepare('INSERT INTO payments (provider_tx_id,code,amount,result,raw,created_at) VALUES (?,?,?,?,?,?)').bind(tx, code, Number(t.transferAmount) || 0, result, raw.slice(0, 4000), now)];
  if (b && result !== 'WRONG_ACCOUNT') {
    if (result === 'PAID') steps.push(db.prepare("UPDATE bookings SET status='DEPOSIT_PAID', note=NULL WHERE code=? AND status IN ('AWAITING_DEPOSIT','NEEDS_ADMIN_REVIEW')").bind(code));
    else {
      // chỉ giữ lại chỗ để chủ tiệm xem khi giờ đó chưa có đơn khác
      steps.push(db.prepare("UPDATE bookings SET status='NEEDS_ADMIN_REVIEW' WHERE code=? AND status IN ('AWAITING_DEPOSIT','EXPIRED') AND NOT EXISTS (SELECT 1 FROM bookings o WHERE o.code<>? AND o.status IN ('AWAITING_DEPOSIT','DEPOSIT_PAID','CONFIRMED','NEEDS_ADMIN_REVIEW') AND o.start_at < ? AND o.end_at > ?)").bind(code, code, b.end_at, b.start_at));
      steps.push(db.prepare('UPDATE bookings SET note=? WHERE code=?').bind(`Cần kiểm tra giao dịch: ${result} ${t.transferAmount}đ`, code));
    }
  }
  await db.batch(steps);
  await notify(env, `SePay ${result}: ${code ?? 'không có mã'} ${t.transferAmount}đ`);
  return reply(200, { success: true });
}
