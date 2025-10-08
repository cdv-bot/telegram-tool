import { formatCurrency } from '../../utils/format';

export function generateGoldPriceHTML(data) {
  const html = `
  <b>📊 BẢNG GIÁ VÀNG MỚI NHẤT</b>
  <pre>
  ⏰ Cập nhật: ${new Date(Number(data.datetime) * 1000).toLocaleString('vi-VN')}
  
  🏅 Vàng miếng SJC:
    Mua vào : ${formatCurrency(data.buy_1c)}
    Bán ra  : ${formatCurrency(data.sell_1c)}
  
  💰 Vàng 1 lượng:
    Mua vào : ${formatCurrency(data.buy_1l)}
    Bán ra  : ${formatCurrency(data.sell_1l)}
  
  📦 Vàng 5 chỉ:
    Mua vào : ${formatCurrency(data.buy_5c)}
    Bán ra  : ${formatCurrency(data.sell_5c)}
  
  💍 Nhẫn 1 chỉ:
    Mua vào : ${formatCurrency(data.buy_nhan1c)}
    Bán ra  : ${formatCurrency(data.sell_nhan1c)}
  
  💎 Nữ trang:
    75%     : Mua ${formatCurrency(data.buy_nutrang_75)} | Bán ${formatCurrency(data.sell_nutrang_75)}
    99%     : Mua ${formatCurrency(data.buy_nutrang_99)} | Bán ${formatCurrency(data.sell_nutrang_99)}
    9999    : Mua ${formatCurrency(data.buy_nutrang_9999)} | Bán ${formatCurrency(data.sell_nutrang_9999)}
  </pre>
  <i>Đơn vị: VNĐ</i>
    `.trim();

  return html;
}
