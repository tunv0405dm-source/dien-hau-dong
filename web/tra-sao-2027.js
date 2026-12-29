/* Công cụ đột phá Tết Đinh Mùi 2027:
   /vi/tra-sao-giai-han-2027/ — Pure-JS 100% client-side, tải siêu nhẹ trên mobile.
   Tra cứu Sao chiếu mệnh (Cửu Diệu), Hạn năm (Bát Hạn), ngày/hướng cúng & Văn khấn cúng sao chuẩn. */
module.exports = function buildTraSao2027({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  const TU = '/vi/tra-sao-giai-han-2027/';
  const URL_PAGE = DOM + TU;
  const COVER = '/web/img/uploads/bai25-gia-tien-cover.jpg';
  const TITLE = 'Tra Cứu Sao Chiếu Mệnh & Hạn Năm Đinh Mùi 2027 + Văn Khấn Cúng Sao Chuẩn';
  const DESC = 'Công cụ tra cứu miễn phí sao chiếu mệnh (Cửu Diệu) và hạn năm (Bát Hạn) năm Đinh Mùi 2027 theo năm sinh 1940–2026 và giới tính: tính tuổi mụ chuẩn, hướng/ngày cúng sao, số nến, màu bài vị và văn khấn cúng sao có nút sao chép 1 chạm.';

  const STARS_STATIC = [
    { name: 'Thái Dương', level: 'Tốt (Cát tinh)', day: '27 ÂL', dir: 'Chính Đông', candles: '12', color: 'Vàng / Đỏ', male: '14, 23, 32, 41, 50, 59, 68, 77', female: '16, 25, 34, 43, 52, 61, 70, 79' },
    { name: 'Thái Âm', level: 'Tốt (Cát tinh)', day: '26 ÂL', dir: 'Chính Tây', candles: '7', color: 'Vàng', male: '17, 26, 35, 44, 53, 62, 71, 80', female: '13, 22, 31, 40, 49, 58, 67, 76' },
    { name: 'Mộc Đức', level: 'Tốt (Cát tinh)', day: '25 ÂL', dir: 'Chính Đông', candles: '20', color: 'Xanh lá', male: '18, 27, 36, 45, 54, 63, 72, 81', female: '12, 21, 30, 39, 48, 57, 66, 75' },
    { name: 'Thổ Tú', level: 'Trung bình', day: '19 ÂL', dir: 'Chính Tây', candles: '5', color: 'Vàng', male: '11, 20, 29, 38, 47, 56, 65, 74', female: '14, 23, 32, 41, 50, 59, 68, 77' },
    { name: 'Thủy Diệu', level: 'Trung bình', day: '21 ÂL', dir: 'Chính Bắc', candles: '7', color: 'Đen / Xanh dương', male: '12, 21, 30, 39, 48, 57, 66, 75', female: '18, 27, 36, 45, 54, 63, 72, 81' },
    { name: 'Vân Hớn', level: 'Trung bình', day: '29 ÂL', dir: 'Chính Nam', candles: '15', color: 'Đỏ', male: '15, 24, 33, 42, 51, 60, 69, 78', female: '11, 20, 29, 38, 47, 56, 65, 74' },
    { name: 'La Hầu', level: 'Xấu (Hung tinh)', day: '08 ÂL', dir: 'Chính Bắc', candles: '9', color: 'Vàng', male: '10, 19, 28, 37, 46, 55, 64, 73', female: '15, 24, 33, 42, 51, 60, 69, 78' },
    { name: 'Kế Đô', level: 'Xấu (Hung tinh)', day: '18 ÂL', dir: 'Chính Tây', candles: '21', color: 'Vàng', male: '16, 25, 34, 43, 52, 61, 70, 79', female: '10, 19, 28, 37, 46, 55, 64, 73' },
    { name: 'Thái Bạch', level: 'Xấu (Hung tinh)', day: '15 ÂL', dir: 'Chính Tây', candles: '8', color: 'Trắng', male: '13, 22, 31, 40, 49, 58, 67, 76', female: '17, 26, 35, 44, 53, 62, 71, 80' }
  ];

  const FAQS = [
    {
      q: 'Cách tính tuổi mụ và sao chiếu mệnh năm Đinh Mùi 2027 như thế nào?',
      a: 'Tuổi mụ (tuổi âm lịch) năm 2027 được tính theo công thức 2027 - năm sinh + 1. Dựa vào tuổi mụ và giới tính (Nam hoặc Nữ), tra theo vòng tuần hoàn 9 năm của Cửu Diệu (La Hầu, Thổ Tú, Thủy Diệu, Thái Bạch, Thái Dương, Vân Hớn, Kế Đô, Thái Âm, Mộc Đức) để biết sao chiếu mệnh.'
    },
    {
      q: 'Năm 2027 gặp sao xấu (La Hầu, Kế Đô, Thái Bạch) có nên lo lắng không?',
      a: 'Không nên hoảng sợ hay mê tín. Trong văn hóa cổ truyền, lễ dâng sao đầu năm mang ý nghĩa nhắc nhở bản thân sống điều độ, giữ lời nói điềm tĩnh, chăm sóc sức khỏe và tài chính cẩn trọng hơn chứ không phải phép thuật định đoạt số phận.'
    },
    {
      q: 'Cúng sao đầu năm vào ngày nào trong năm Đinh Mùi 2027?',
      a: 'Thông thường các gia đình làm lễ nghinh sao hoặc dâng sao vào dịp Rằm tháng Giêng (Tết Nguyên Tiêu, Thứ Bảy 20/02/2027 dương lịch) hoặc đúng ngày kỵ hàng tháng của từng sao (ví dụ Thái Bạch ngày 15 ÂL, La Hầu mồng 8 ÂL, Kế Đô ngày 18 ÂL).'
    },
    {
      q: 'Sao Thái Bạch cúng hướng nào và thắp bao nhiêu ngọn nến?',
      a: 'Theo Tập Văn Cúng Gia Tiên (NXB Hồng Đức, tr. 48), sao Thái Bạch cúng vào ngày 15 âm lịch hàng tháng, hướng về chính Tây, bài vị màu trắng và thắp 8 ngọn nến xếp theo sơ đồ truyền thống.'
    },
    {
      q: 'Trẻ em dưới 10 tuổi có tính Hạn (Bát Hạn) năm 2027 không?',
      a: 'Theo lệ cổ truyền, vòng 8 hạn (Huỳnh Tuyền, Tam Kheo, Ngũ Mộ, Thiên Tinh, Tán Tận, Thiên La, Địa Võng, Diêm Vương) thường bắt đầu tính từ 10 tuổi mụ trở lên. Trẻ nhỏ dưới 10 tuổi chủ yếu giữ nếp sinh hoạt, dinh dưỡng và sức khỏe bình thường.'
    }
  ];

  const starRowsHtml = STARS_STATIC.map(s => `<tr>
    <td><strong style="color:#f6dc96">${esc(s.name)}</strong></td>
    <td>${esc(s.level)}</td>
    <td>${esc(s.day)}</td>
    <td>${esc(s.dir)}</td>
    <td>${esc(s.candles)}</td>
    <td>${esc(s.color)}</td>
    <td>${esc(s.male)}</td>
    <td>${esc(s.female)}</td>
  </tr>`).join('');

  const faqHtml = FAQS.map(f => `<details class="ts-faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');

  const ld = ldTag({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': URL_PAGE + '#app',
        name: TITLE,
        description: DESC,
        url: URL_PAGE,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        inLanguage: HL.vi,
        isAccessibleForFree: true,
        image: abs(COVER),
        publisher: ADELA_ORG,
        about: THUC_THE
      },
      ADELA_ORG,
      ORG,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + '/vi/' },
          { '@type': 'ListItem', position: 2, name: 'Đi lễ đầu năm 2027', item: DOM + '/vi/di-le-dau-nam-2027/' },
          { '@type': 'ListItem', position: 3, name: 'Tra cứu sao hạn 2027', item: URL_PAGE }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  });

  const than = `<style>
.ts-wrap{max-width:960px;margin:0 auto;padding:24px 18px 54px;color:#f4e9dc}
.ts-hero{background:linear-gradient(145deg,rgba(128,24,24,.9),rgba(36,16,16,.95));border:1px solid rgba(230,181,82,.45);border-radius:18px;padding:24px 22px;margin-bottom:20px}
.ts-hero h1{margin:0 0 10px;color:#f6dc96;font:700 clamp(1.45rem,3.4vw,2.05rem)/1.28 Georgia,serif}
.ts-hero p{margin:0;color:#eadccd;line-height:1.65;font-size:.98rem}
.ts-card{background:rgba(36,16,16,.88);border:1px solid rgba(230,181,82,.3);border-radius:16px;padding:20px;margin-bottom:20px}
.ts-form{display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end}
@media(max-width:680px){.ts-form{grid-template-columns:1fr}}
.ts-field label{display:block;font-size:.9rem;color:#f6dc96;font-weight:600;margin-bottom:6px}
.ts-field select{width:100%;padding:11px 12px;border-radius:10px;border:1px solid rgba(230,181,82,.45);background:#1b0b0a;color:#fff;font-size:1rem}
.ts-btn{padding:11px 20px;border-radius:10px;border:0;background:#e6b552;color:#281106;font-weight:700;font-size:1rem;cursor:pointer;white-space:nowrap}
.ts-btn:hover{filter:brightness(1.06)}
.ts-btn-sub{padding:9px 14px;border-radius:10px;border:1px solid rgba(230,181,82,.45);background:transparent;color:#f6dc96;font-weight:600;font-size:.92rem;cursor:pointer}
.ts-btn-sub:hover{background:rgba(230,181,82,.12)}
.ts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:14px 0}
.ts-kpi{background:#1a0a09;border:1px solid rgba(230,181,82,.25);border-radius:12px;padding:12px 14px}
.ts-kpi span{display:block;font-size:.82rem;color:#c9b8a6;margin-bottom:4px}
.ts-kpi strong{font-size:1.08rem;color:#f6dc96}
.ts-badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.8rem;font-weight:700;margin-left:8px;vertical-align:middle}
.ts-good{background:rgba(46,160,92,.22);color:#8ff0b0;border:1px solid rgba(90,210,130,.45)}
.ts-mid{background:rgba(230,181,82,.18);color:#f6dc96;border:1px solid rgba(230,181,82,.45)}
.ts-bad{background:rgba(210,60,60,.22);color:#ffb0b0;border:1px solid rgba(235,95,95,.45)}
.ts-prayer{white-space:pre-line;background:#160807;border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:16px;line-height:1.72;color:#f2e6d8;font-size:.96rem;margin:12px 0}
.ts-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.ts-note{background:rgba(230,181,82,.09);border-left:3px solid #e6b552;padding:11px 14px;border-radius:8px;color:#eadccd;font-size:.92rem;line-height:1.6;margin:12px 0}
.ts-tbl-wrap{overflow-x:auto}
.ts-tbl{width:100%;border-collapse:collapse;font-size:.88rem}
.ts-tbl th,.ts-tbl td{border:1px solid rgba(230,181,82,.22);padding:8px 10px;text-align:left;vertical-align:top}
.ts-tbl th{background:#2d1412;color:#f6dc96;white-space:nowrap}
.ts-faq{background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px}
.ts-faq summary{cursor:pointer;font-weight:600;color:#f6dc96}
.ts-faq p{margin:8px 0 0;color:#eadccd;line-height:1.65}
.ts-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.ts-links a{display:inline-block;padding:8px 13px;border-radius:10px;background:rgba(230,181,82,.1);border:1px solid rgba(230,181,82,.32);color:#f6dc96;text-decoration:none;font-size:.9rem}
.ts-links a:hover{background:rgba(230,181,82,.2)}
.ts-toast{font-size:.88rem;color:#8ff0b0;margin-left:6px;font-weight:600}
</style>
<main class="ts-wrap">
  <nav style="font-size:.88rem;color:#c9b8a6;margin-bottom:12px"><a href="${rel(TU, '/vi/')}" style="color:#f6dc96;text-decoration:none">Trang chủ</a> › <a href="${rel(TU, '/vi/di-le-dau-nam-2027/')}" style="color:#f6dc96;text-decoration:none">Đi lễ đầu năm 2027</a> › <span>Tra cứu sao hạn 2027</span></nav>
  <section class="ts-hero">
    <h1>Tra Cứu Sao Chiếu Mệnh &amp; Hạn Năm Đinh Mùi 2027</h1>
    <p>Chọn <strong>năm sinh (1940–2026)</strong> và <strong>giới tính</strong> để xem ngay tuổi mụ năm 2027, sao Cửu Diệu, Bát Hạn, ngày &amp; hướng cúng sao, số nến, màu bài vị cùng bài <strong>văn khấn cúng sao chuẩn</strong>. Công cụ chạy 100% trên thiết bị, giữ tinh thần <em>“Kính mà không mê — Tin mà vẫn tự chủ”</em>.</p>
  </section>

  <section class="ts-card" aria-label="Biểu mẫu tra cứu sao hạn 2027">
    <form class="ts-form" id="tsForm">
      <div class="ts-field">
        <label for="tsYear">Năm sinh dương lịch (1940–2026)</label>
        <select id="tsYear" name="nam"></select>
      </div>
      <div class="ts-field">
        <label for="tsGender">Giới tính</label>
        <select id="tsGender" name="gt">
          <option value="nam">Nam</option>
          <option value="nu">Nữ</option>
        </select>
      </div>
      <button class="ts-btn" type="submit" id="tsSubmit">Tra cứu ngay</button>
    </form>
  </section>

  <section class="ts-card" id="tsResult" aria-live="polite"></section>

  <section class="ts-card">
    <h2 style="margin:0 0 12px;color:#f6dc96;font:700 1.25rem/1.3 Georgia,serif">Bảng tra nhanh Cửu Diệu (9 sao chiếu mệnh) theo tuổi mụ</h2>
    <p style="margin:0 0 12px;color:#eadccd;font-size:.93rem;line-height:1.6">Bảng dưới đây giúp đối chiếu nhanh theo tuổi mụ (tuổi âm lịch = <code>2027 - năm sinh + 1</code>). Số nến, hướng và ngày cúng sao Thái Bạch đối chiếu theo <em>Tập Văn Cúng Gia Tiên (NXB Hồng Đức, tr. 48)</em>.</p>
    <div class="ts-tbl-wrap">
      <table class="ts-tbl">
        <thead><tr><th>Sao</th><th>Tính chất</th><th>Ngày cúng</th><th>Hướng</th><th>Nến</th><th>Màu bài vị</th><th>Tuổi mụ Nam</th><th>Tuổi mụ Nữ</th></tr></thead>
        <tbody>${starRowsHtml}</tbody>
      </table>
    </div>
  </section>

  <section class="ts-card">
    <h2 style="margin:0 0 12px;color:#f6dc96;font:700 1.25rem/1.3 Georgia,serif">Câu hỏi thường gặp về sao hạn Tết Đinh Mùi 2027</h2>
    ${faqHtml}
  </section>

  <aside class="ts-card">
    <h2 style="margin:0 0 8px;color:#f6dc96;font:700 1.15rem/1.3 Georgia,serif">Tìm hiểu sâu &amp; công cụ Tết Đinh Mùi 2027</h2>
    <p style="margin:0;color:#eadccd;font-size:.92rem;line-height:1.6">Phân biệt rõ tục dâng sao tại gia (giao thoa dân gian – Phật giáo) với tín ngưỡng thờ Mẫu tại đền phủ để đi lễ đúng nếp, an nhiên và tự chủ.</p>
    <div class="ts-links">
      <a href="${rel(TU, '/vi/di-san/van-khan-gia-tien-cuoi-nam-le-chap-tat-nien-giao-thua-tet-2027/')}">Văn khấn gia tiên cuối năm 2027</a>
      <a href="${rel(TU, '/vi/xong-dat-xuat-hanh-2027/')}">Tra cứu xông đất &amp; xuất hành 2027</a>
      <a href="${rel(TU, '/vi/tra-cuu-di-le-2027/')}">Tra cứu lịch tiệc đền phủ 2027</a>
      <a href="${rel(TU, '/vi/van-khan/')}">Kho văn khấn 2027</a>
      <a href="${rel(TU, '/vi/di-san/dao-mau-va-tu-phu/')}">Đạo Mẫu và Tứ Phủ</a>
      <a href="${rel(TU, '/vi/di-san/hau-dong-la-gi-cau-truc-van-hau-nghe-thuat-va-hieu-lam/')}">Hầu Đồng là gì</a>
      <a href="${rel(TU, '/hv/')}">Học viện Đạo Mẫu</a>
    </div>
  </aside>
</main>
<script>
(function(){
  var STARS = {
    1: { name: 'La Hầu', badge: 'bad', label: 'Xấu (Hung tinh)', day: 'Mồng 8 âm lịch hàng tháng', dir: 'Chính Bắc', candles: 9, color: 'Vàng', deity: 'Thiên Cung Thần Thủ La Hầu Tinh Quân', note: 'Thường nhắc đề phòng khẩu thiệt, nóng vội, giữ sức khỏe tai mắt và tránh tranh cãi.' },
    2: { name: 'Thổ Tú', badge: 'mid', label: 'Trung bình', day: '19 âm lịch hàng tháng', dir: 'Chính Tây', candles: 5, color: 'Vàng', deity: 'Trung Ương Mậu Kỷ Thổ Tú Tinh Quân', note: 'Nhắc giữ sự kiên nhẫn, tránh tiểu nhân thị phi, làm việc chắc chắn đặc biệt tháng 4 và 8 âm lịch.' },
    3: { name: 'Thủy Diệu', badge: 'mid', label: 'Trung bình', day: '21 âm lịch hàng tháng', dir: 'Chính Bắc', candles: 7, color: 'Đen / Xanh dương', deity: 'Bắc Phương Nhâm Quý Thủy Đức Tinh Quân', note: 'Có cơ hội tài lộc, đi xa thuận lợi; nên chú ý lời ăn tiếng nói và an toàn sông nước tháng 4 và 8 âm lịch.' },
    4: { name: 'Thái Bạch', badge: 'bad', label: 'Xấu (Hung tinh)', day: '15 âm lịch hàng tháng', dir: 'Chính Tây', candles: 8, color: 'Trắng', deity: 'Tây Phương Canh Tân Kim Đức Thái Bạch Tinh Quân', note: 'Chủ về hao tốn tài chính hoặc thị phi; nên quản lý chi tiêu chặt chẽ, minh bạch giấy tờ.' },
    5: { name: 'Thái Dương', badge: 'good', label: 'Tốt (Cát tinh)', day: '27 âm lịch hàng tháng', dir: 'Chính Đông', candles: 12, color: 'Vàng / Đỏ', deity: 'Nhật Cung Thái Dương Thiên Tử Tinh Quân', note: 'Cát tinh mang năng lượng tích cực, thuận lợi học hành, công việc và gặp quý nhân.' },
    6: { name: 'Vân Hớn', badge: 'mid', label: 'Trung bình', day: '29 âm lịch hàng tháng', dir: 'Chính Nam', candles: 15, color: 'Đỏ', deity: 'Nam Phương Bính Đinh Hỏa Đức Tinh Quân', note: 'Nhắc giữ bình tĩnh trong giao tiếp, tránh vướng thủ tục rắc rối, chú ý tháng 2 và 8 âm lịch.' },
    7: { name: 'Kế Đô', badge: 'bad', label: 'Xấu (Hung tinh)', day: '18 âm lịch hàng tháng', dir: 'Chính Tây', candles: 21, color: 'Vàng', deity: 'Thiên Cung Phân Vĩ Kế Đô Tinh Quân', note: 'Nhắc giữ tinh thần lạc quan, chia sẻ với người thân và đi lại cẩn thận tháng 3 và 9 âm lịch.' },
    8: { name: 'Thái Âm', badge: 'good', label: 'Tốt (Cát tinh)', day: '26 âm lịch hàng tháng', dir: 'Chính Tây', candles: 7, color: 'Vàng', deity: 'Nguyệt Cung Thái Âm Hoàng Hậu Tinh Quân', note: 'Cát tinh chủ về bình an, tài lộc êm thuận, đặc biệt tốt vào tháng 9 âm lịch.' },
    9: { name: 'Mộc Đức', badge: 'good', label: 'Tốt (Cát tinh)', day: '25 âm lịch hàng tháng', dir: 'Chính Đông', candles: 20, color: 'Xanh lá', deity: 'Đông Phương Giáp Ất Mộc Đức Tinh Quân', note: 'Cát tinh thuận lợi khởi đầu mới, gia đạo hòa thuận, cuối năm gặt hái kết quả tốt.' }
  };
  var MALE_MAP = {1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9};
  var FEMALE_MAP = {1:7,2:6,3:9,4:8,5:2,6:1,7:5,8:4,9:3};
  var HAN_LIST = {
    huynh: { name: 'Huỳnh Tuyền', desc: 'Chú ý nghỉ ngơi, khám sức khỏe định kỳ và tránh làm việc quá sức.' },
    tamkheo: { name: 'Tam Kheo', desc: 'Chú ý mắt, xương khớp và an toàn khi di chuyển đông người.' },
    ngumo: { name: 'Ngũ Mộ', desc: 'Cẩn trọng chi tiêu, mua bán có hóa đơn rõ ràng, tránh vay mượn thiếu minh bạch.' },
    thientinh: { name: 'Thiên Tinh', desc: 'Chú ý ăn uống hợp vệ sinh và đọc kỹ giấy tờ, hợp đồng trước khi ký.' },
    tantan: { name: 'Tán Tận', desc: 'Hạn chế mang theo nhiều tài sản nơi đông người, giữ tài chính có quỹ dự phòng.' },
    thienla: { name: 'Thiên La', desc: 'Giữ tâm lý thư thái, ngủ nghỉ điều độ, tránh suy nghĩ tiêu cực kéo dài.' },
    diavong: { name: 'Địa Võng', desc: 'Hạn chế tranh luận gay gắt, giữ hòa khí gia đình và tránh đi xa lúc khuya.' },
    diemvuong: { name: 'Diêm Vương', desc: 'Chủ động kiểm tra sức khỏe định kỳ và giữ nhịp sinh hoạt điều độ.' }
  };
  var HAN_MALE = ['huynh','tamkheo','ngumo','thientinh','tantan','thienla','diavong','diemvuong'];
  var HAN_FEMALE = ['tantan','thientinh','ngumo','tamkheo','huynh','diemvuong','diavong','thienla'];

  var ySel = document.getElementById('tsYear');
  var gSel = document.getElementById('tsGender');
  var resEl = document.getElementById('tsResult');
  var form = document.getElementById('tsForm');

  for (var y = 2026; y >= 1940; y--) {
    var opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y + ' (' + (2027 - y + 1) + ' tuổi mụ)';
    ySel.appendChild(opt);
  }

  var params = new URLSearchParams(window.location.search);
  var qY = parseInt(params.get('nam'), 10);
  var qG = params.get('gt');
  ySel.value = (!isNaN(qY) && qY >= 1940 && qY <= 2026) ? String(qY) : '2002';
  gSel.value = (qG === 'nu' || qG === 'nam') ? qG : 'nam';

  function track(ev, data) {
    try { if (typeof window.gtag === 'function') window.gtag('event', ev, data || {}); } catch (e) {}
  }

  function calc(year, gt) {
    var tuoiMu = 2027 - year + 1;
    var r = tuoiMu % 9; if (r === 0) r = 9;
    var starId = (gt === 'nu') ? FEMALE_MAP[r] : MALE_MAP[r];
    var star = STARS[starId];
    var han = null;
    if (tuoiMu >= 10) {
      var hIdx = (tuoiMu - 10) % 8;
      var hKey = (gt === 'nu') ? HAN_FEMALE[hIdx] : HAN_MALE[hIdx];
      han = HAN_LIST[hKey];
    }
    return { year: year, gt: gt, tuoiMu: tuoiMu, star: star, han: han };
  }

  function buildPrayer(d) {
    var gtTxt = d.gt === 'nu' ? 'Nữ' : 'Nam';
    return [
      'Nam mô A Di Đà Phật! (3 lần)',
      '',
      '- Con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.',
      '- Con kính lạy Đức Trung Thiên Tinh Chúa Bắc Cực Tử Vi Trường Sinh Đại Đế.',
      '- Con kính lạy ngài Tả Nam Tào Lục Ty Duyên Thọ Tinh Quân.',
      '- Con kính lạy ngài Hữu Bắc Đẩu Cửu Hàm Giải Ách Tinh Quân.',
      '- Con kính lạy Đức ' + d.star.deity + '.',
      '- Con kính lạy chư vị Tôn thần bản gia, Táo quân, Thổ địa cai quản trong xứ này.',
      '',
      'Hôm nay là ngày ....... tháng ....... năm Đinh Mùi (2027).',
      'Tín chủ con là: ........................................ (' + gtTxt + ', sinh năm ' + d.year + ', ' + d.tuoiMu + ' tuổi mụ).',
      'Ngụ tại: ........................................................',
      '',
      'Thành tâm sửa biện hương hoa, đèn nến (' + d.star.candles + ' ngọn, bài vị màu ' + d.star.color + '), quay hướng ' + d.star.dir + ', thiết lập lễ nghi hướng về sao ' + d.star.name + ' chiếu mệnh.',
      'Cúi xin chư vị chứng giám lòng thành, hộ trì cho tín chủ một năm Đinh Mùi bình an, tâm sáng trí vững, gia đạo thuận hòa, bách sự cát tường.',
      '',
      'Nam mô A Di Đà Phật! (3 lần)'
    ].join('\\n');
  }

  function render(d, shouldPush) {
    var prayer = buildPrayer(d);
    var shareUrl = window.location.origin + window.location.pathname + '?nam=' + d.year + '&gt=' + d.gt;
    if (shouldPush && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '?nam=' + d.year + '&gt=' + d.gt);
    }
    var hanName = d.han ? d.han.name : 'Chưa xét Bát Hạn (< 10 tuổi)';
    var hanDesc = d.han ? d.han.desc : 'Theo lệ cổ truyền, trẻ nhỏ dưới 10 tuổi mụ chưa tính hạn lớn; gia đình giữ nếp sinh hoạt điều độ.';
    resEl.innerHTML =
      '<h2 style="margin:0 0 6px;color:#f6dc96;font:700 1.35rem/1.3 Georgia,serif">' +
        'Kết quả năm Đinh Mùi 2027: ' + (d.gt === 'nu' ? 'Nữ' : 'Nam') + ' sinh ' + d.year + ' (' + d.tuoiMu + ' tuổi mụ)' +
      '</h2>' +
      '<div class="ts-grid">' +
        '<div class="ts-kpi"><span>Sao chiếu mệnh</span><strong>' + d.star.name + '</strong><span class="ts-badge ts-' + d.star.badge + '">' + d.star.label + '</span></div>' +
        '<div class="ts-kpi"><span>Hạn năm 2027</span><strong>' + hanName + '</strong></div>' +
        '<div class="ts-kpi"><span>Ngày &amp; hướng cúng</span><strong>' + d.star.day + ' · ' + d.star.dir + '</strong></div>' +
        '<div class="ts-kpi"><span>Số nến &amp; bài vị</span><strong>' + d.star.candles + ' nến · Màu ' + d.star.color + '</strong></div>' +
      '</div>' +
      '<div class="ts-note"><strong>Ý nghĩa sao ' + d.star.name + ':</strong> ' + d.star.note + '<br><strong>Lưu ý hạn ' + hanName + ':</strong> ' + hanDesc + '</div>' +
      '<h3 style="margin:16px 0 6px;color:#f6dc96;font-size:1.06rem">Văn khấn cúng sao ' + d.star.name + ' (chuẩn giản dị tại gia)</h3>' +
      '<div class="ts-prayer" id="tsPrayerText">' + prayer.replace(/</g, '&lt;') + '</div>' +
      '<div class="ts-actions">' +
        '<button type="button" class="ts-btn" id="tsCopyBtn">Sao chép bài khấn</button>' +
        '<button type="button" class="ts-btn-sub" id="tsShareBtn">Chia sẻ link kết quả</button>' +
        '<span class="ts-toast" id="tsToast"></span>' +
      '</div>';

    var toast = document.getElementById('tsToast');
    function copyText(txt, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          toast.textContent = msg;
          setTimeout(function () { toast.textContent = ''; }, 2500);
        }).catch(function () { fallbackCopy(txt, msg); });
      } else { fallbackCopy(txt, msg); }
    }
    function fallbackCopy(txt, msg) {
      var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast.textContent = msg; setTimeout(function () { toast.textContent = ''; }, 2500); } catch (e) {}
      document.body.removeChild(ta);
    }
    document.getElementById('tsCopyBtn').onclick = function () {
      copyText(prayer, 'Đã sao chép bài khấn!');
      track('copy_van_khan_sao', { star: d.star.name, year: d.year, gender: d.gt });
    };
    document.getElementById('tsShareBtn').onclick = function () {
      var shareTitle = 'Sao ' + d.star.name + ' & Hạn ' + hanName + ' năm 2027 (' + (d.gt === 'nu' ? 'Nữ' : 'Nam') + ' ' + d.year + ')';
      if (navigator.share) {
        navigator.share({ title: shareTitle, text: shareTitle + ' — xem văn khấn cúng sao chuẩn tại Đạo Mẫu.', url: shareUrl }).catch(function () {});
      } else {
        copyText(shareUrl, 'Đã sao chép link kết quả!');
      }
      track('share_sao_2027', { star: d.star.name, year: d.year, gender: d.gt });
    };
  }

  function runCalc(shouldTrack) {
    var y = parseInt(ySel.value, 10) || 2002;
    var gt = gSel.value === 'nu' ? 'nu' : 'nam';
    var d = calc(y, gt);
    render(d, true);
    if (shouldTrack) track('tra_sao_2027_submit', { year: y, gender: gt, star: d.star.name, han: d.han ? d.han.name : 'none' });
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); runCalc(true); });
  ySel.addEventListener('change', function () { runCalc(true); });
  gSel.addEventListener('change', function () { runCalc(true); });

  render(calc(parseInt(ySel.value, 10), gSel.value), false);
})();
</script>`;

  ghi(TU.slice(1) + 'index.html', trang('vi', TU, { vi: URL_PAGE }, { title: TITLE, description: DESC, ogType: 'website' }, COVER, ld, than));
  sitemap.push({ alt: { vi: URL_PAGE }, pri: '0.97', img: abs(COVER), imgTitle: TITLE });
};
