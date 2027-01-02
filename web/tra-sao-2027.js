/* Trilingual 2027 Đinh Mùi Destiny Star & Annual Cycle Calculator (pure JS, local-only):
   - VI: /vi/tra-sao-giai-han-2027/
   - EN: /en/vietnamese-2027-destiny-star-calculator/
   - ZH: /zh/vietnamese-2027-destiny-star-calculator/ */
module.exports = function buildTraSao2027({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  const ROUTES = {
    vi: '/vi/tra-sao-giai-han-2027/',
    en: '/en/vietnamese-2027-destiny-star-calculator/',
    zh: '/zh/vietnamese-2027-destiny-star-calculator/'
  };
  const ALT = {
    vi: DOM + ROUTES.vi,
    en: DOM + ROUTES.en,
    zh: DOM + ROUTES.zh
  };
  const COVER = '/web/img/uploads/bai25-gia-tien-cover.jpg';

  const STARS = [
    { key: 'la-hau', vi: 'La Hầu', en: 'La Hầu (Rahu)', zh: '罗睺 (La Hầu)', level: 'caution', day: '08', dirVi: 'Chính Bắc', dirEn: 'North', dirZh: '正北', candles: 9, colorVi: 'Vàng', colorEn: 'Yellow', colorZh: '黄色' },
    { key: 'tho-tu', vi: 'Thổ Tú', en: 'Thổ Tú (Saturn)', zh: '土秀 (Thổ Tú)', level: 'neutral', day: '19', dirVi: 'Chính Tây', dirEn: 'West', dirZh: '正西', candles: 5, colorVi: 'Vàng', colorEn: 'Yellow', colorZh: '黄色' },
    { key: 'thuy-dieu', vi: 'Thủy Diệu', en: 'Thủy Diệu (Mercury)', zh: '水曜 (Thủy Diệu)', level: 'neutral', day: '21', dirVi: 'Chính Bắc', dirEn: 'North', dirZh: '正北', candles: 7, colorVi: 'Đen / Xanh dương', colorEn: 'Black / Blue', colorZh: '黑/蓝色' },
    { key: 'thai-bach', vi: 'Thái Bạch', en: 'Thái Bạch (Venus)', zh: '太白 (Thái Bạch)', level: 'caution', day: '15', dirVi: 'Chính Tây', dirEn: 'West', dirZh: '正西', candles: 8, colorVi: 'Trắng', colorEn: 'White', colorZh: '白色' },
    { key: 'thai-duong', vi: 'Thái Dương', en: 'Thái Dương (Sun)', zh: '太阳 (Thái Dương)', level: 'good', day: '27', dirVi: 'Chính Đông', dirEn: 'East', dirZh: '正东', candles: 12, colorVi: 'Vàng / Đỏ', colorEn: 'Yellow / Red', colorZh: '黄/红色' },
    { key: 'van-hon', vi: 'Vân Hớn', en: 'Vân Hớn (Mars)', zh: '云汉 (Vân Hớn)', level: 'neutral', day: '29', dirVi: 'Chính Nam', dirEn: 'South', dirZh: '正南', candles: 15, colorVi: 'Đỏ', colorEn: 'Red', colorZh: '红色' },
    { key: 'ke-do', vi: 'Kế Đô', en: 'Kế Đô (Ketu)', zh: '计都 (Kế Đô)', level: 'caution', day: '18', dirVi: 'Chính Tây', dirEn: 'West', dirZh: '正西', candles: 21, colorVi: 'Vàng', colorEn: 'Yellow', colorZh: '黄色' },
    { key: 'thai-am', vi: 'Thái Âm', en: 'Thái Âm (Moon)', zh: '太阴 (Thái Âm)', level: 'good', day: '26', dirVi: 'Chính Tây', dirEn: 'West', dirZh: '正西', candles: 7, colorVi: 'Vàng', colorEn: 'Yellow', colorZh: '黄色' },
    { key: 'moc-duc', vi: 'Mộc Đức', en: 'Mộc Đức (Jupiter)', zh: '木德 (Mộc Đức)', level: 'good', day: '25', dirVi: 'Chính Đông', dirEn: 'East', dirZh: '正东', candles: 20, colorVi: 'Xanh lá', colorEn: 'Green', colorZh: '绿色' }
  ];

  // Classic 1-based remainder lookup (tuoiMu % 9, where 0 => 9)
  const MALE_MAP = [1, 3, 5, 7, 9, 2, 4, 6, 8]; // indexes 0..8 -> remainder 1..9 mapped to STARS index:
  // Correct classic Cửu Diệu sequence:
  // Male rem (tuoiMu % 9, 0->9): 1:La Hầu(0), 2:Thổ Tú(1), 3:Thủy Diệu(2), 4:Thái Bạch(3), 5:Thái Dương(4), 6:Vân Hớn(5), 7:Kế Đô(6), 8:Thái Âm(7), 9:Mộc Đức(8)
  // Female rem (tuoiMu % 9, 0->9): 1:Kế Đô(6), 2:Vân Hớn(5), 3:Mộc Đức(8), 4:Thái Âm(7), 5:Thổ Tú(1), 6:La Hầu(0), 7:Thái Dương(4), 8:Thái Bạch(3), 9:Thủy Diệu(2)
  const MALE_REM_TO_STAR = [8, 0, 1, 2, 3, 4, 5, 6, 7];
  const FEMALE_REM_TO_STAR = [2, 6, 5, 8, 7, 1, 0, 4, 3];

  const UI = {
    vi: {
      title: 'Tra Cứu Sao Chiếu Mệnh & Hạn Năm Đinh Mùi 2027 + Văn Khấn Cúng Sao Chuẩn',
      desc: 'Công cụ tra cứu miễn phí sao chiếu mệnh (Cửu Diệu) và hạn năm (Bát Hạn) năm Đinh Mùi 2027 theo năm sinh 1940–2026 và giới tính: tính tuổi mụ chuẩn, hướng/ngày cúng sao, số nến, màu bài vị và văn khấn cúng sao 1 chạm.',
      h1: 'Tra Cứu Sao Chiếu Mệnh & Hạn Năm Đinh Mùi 2027',
      lead: 'Chọn năm sinh (1940–2026) và giới tính để xem ngay sao chiếu mệnh Cửu Diệu, ngày và hướng cúng, số nến, màu bài vị và văn khấn giản dị. Hiểu đúng tinh thần: kính mà không mê, không hù dọa mê tín.',
      yearLabel: 'Năm sinh (Dương lịch)',
      genderLabel: 'Giới tính',
      male: 'Nam',
      female: 'Nữ',
      calcBtn: 'Tra cứu ngay',
      kpiAge: 'Tuổi mụ 2027',
      kpiStar: 'Sao chiếu mệnh',
      kpiDay: 'Ngày & hướng cúng',
      kpiCandle: 'Số nến & bài vị',
      lunarSuffix: 'ÂL',
      candlesWord: 'nến',
      good: 'Tốt (Cát tinh)',
      neutral: 'Trung bình',
      caution: 'Cần điềm tĩnh (Hung tinh)',
      prayerTitle: 'Văn khấn cúng sao giản dị tại gia',
      copyBtn: 'Sao chép bài khấn',
      copiedMsg: 'Đã sao chép bài khấn!',
      tblTitle: 'Bảng tổng hợp 9 sao Cửu Diệu 2027',
      cStar: 'Sao', cLevel: 'Tính chất', cDay: 'Ngày ÂL', cDir: 'Hướng', cCandle: 'Nến', cColor: 'Bài vị',
      faqTitle: 'Câu hỏi thường gặp',
      faqs: [
        { q: 'Năm 2027 gặp sao La Hầu, Kế Đô, Thái Bạch có nên lo lắng không?', a: 'Không nên hoảng sợ hay mê tín. Trong văn hóa cổ truyền, lễ dâng sao đầu năm nhắc nhở sống điều độ, giữ lời nói điềm tĩnh và quản lý sức khỏe, tài chính cẩn thận hơn.' },
        { q: 'Cách tính tuổi mụ năm Đinh Mùi 2027 như thế nào?', a: 'Tuổi mụ (tuổi âm lịch) năm 2027 bằng 2027 trừ năm sinh cộng 1.' },
        { q: 'Cúng sao đầu năm vào ngày nào?', a: 'Nhiều gia đình làm lễ dâng sao dịp Rằm tháng Giêng (20/02/2027 dương lịch) hoặc đúng ngày cúng hàng tháng của từng sao.' }
      ]
    },
    en: {
      title: 'Vietnamese 2027 Destiny Star Calculator (Cửu Diệu Guide)',
      desc: 'Free pure-JS Vietnamese 2027 (Đinh Mùi) Nine-Star destiny calculator (Cửu Diệu): enter birth year (1940–2026) and gender to view lunar age, traditional ruling star, monthly date, compass direction, candle count, and calm cultural guidance.',
      h1: 'Vietnamese 2027 Destiny Star Calculator (Cửu Diệu)',
      lead: 'Explore Vietnam’s traditional Nine-Star annual cycle (Cửu Diệu) for the Lunar Year of Đinh Mùi 2027. Presented as living cultural heritage — calm, thoughtful self-reflection with zero fear-mongering.',
      yearLabel: 'Birth year (Solar)',
      genderLabel: 'Gender',
      male: 'Male',
      female: 'Female',
      calcBtn: 'Calculate',
      kpiAge: '2027 Lunar Age',
      kpiStar: 'Ruling Star (Cửu Diệu)',
      kpiDay: 'Monthly Date & Direction',
      kpiCandle: 'Candles & Tablet Color',
      lunarSuffix: 'lunar day',
      candlesWord: 'candles',
      good: 'Favorable',
      neutral: 'Balanced',
      caution: 'Mindful / Cautious',
      prayerTitle: 'Simple, respectful home reflection',
      copyBtn: 'Copy text',
      copiedMsg: 'Copied to clipboard!',
      tblTitle: 'Overview of the 9 Cửu Diệu Stars',
      cStar: 'Star', cLevel: 'Nature', cDay: 'Lunar Day', cDir: 'Direction', cCandle: 'Candles', cColor: 'Color',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How is Vietnamese lunar age calculated for 2027?', a: 'Traditional Vietnamese lunar age (tuổi mụ) is calculated as 2027 minus your birth year plus 1.' },
        { q: 'Should I worry if I draw a cautious star like Thái Bạch, La Hầu, or Kế Đô?', a: 'No. In Vietnamese cultural wisdom, cautious stars simply serve as gentle reminders to rest well, speak calmly, avoid impulsive spending, and care for your health.' },
        { q: 'When do families traditionally observe the annual star offering?', a: 'Commonly around the First Full Moon of Tết (Saturday, February 20, 2027) or on each star’s monthly lunar day.' }
      ]
    },
    zh: {
      title: '2027丁未年越南九曜流年星宿查询（年龄与文化指南）',
      desc: '免费纯前端2027丁未年越南九曜星宿（Cửu Diệu）查询工具：输入出生年份（1940–2026）与性别，查看虚岁、值年星宿、每月祭拜日期、方位、蜡烛数量与平和文化解读。',
      h1: '2027丁未年越南九曜流年星宿查询',
      lead: '了解越南传统九曜值年星宿（Cửu Diệu）文化。秉持“敬而不迷、信而自主”的理念，仅供文化参考与自我提醒，绝不宣扬恐吓或迷信。',
      yearLabel: '出生年份（公历）',
      genderLabel: '性别',
      male: '男',
      female: '女',
      calcBtn: '立即查询',
      kpiAge: '2027年虚岁',
      kpiStar: '值年星宿',
      kpiDay: '日期与方位',
      kpiCandle: '蜡烛与牌位色',
      lunarSuffix: '农历日',
      candlesWord: '支蜡烛',
      good: '吉星',
      neutral: '平星',
      caution: '宜慎守（凶星）',
      prayerTitle: '简约居家祈愿参考文',
      copyBtn: '复制全文',
      copiedMsg: '已复制到剪贴板！',
      tblTitle: '九曜星宿一览表',
      cStar: '星宿', cLevel: '属性', cDay: '农历日', cDir: '方位', cCandle: '蜡烛', cColor: '牌位色',
      faqTitle: '常见问题',
      faqs: [
        { q: '2027年越南虚岁如何计算？', a: '传统计算方式为：2027 − 出生年份 + 1。' },
        { q: '遇到罗睺、计都、太白等宜慎之星需要担心吗？', a: '无需焦虑。传统习俗重在提醒人们在新的一年注意健康、言行平和、理性理财，而非决定命运。' },
        { q: '通常在什么时间行祈安礼？', a: '多数家庭选在正月十五上元节（2027年2月20日）或各星宿对应的每月农历日期。' }
      ]
    }
  };

  function buildPage(l) {
    const t = UI[l];
    const tu = ROUTES[l];
    const url = ALT[l];
    const switchLinks = ['vi', 'en', 'zh'].map(k =>
      `<a class="ts-lang${k === l ? ' is-active' : ''}" href="${rel(tu, ROUTES[k])}">${k === 'vi' ? 'VI' : (k === 'en' ? 'EN' : '中文')}</a>`
    ).join('');

    const yearOpts = [];
    for (let y = 2026; y >= 1940; y--) yearOpts.push(`<option value="${y}"${y === 1995 ? ' selected' : ''}>${y}</option>`);

    const rowsHtml = STARS.map(s => {
      const name = l === 'vi' ? s.vi : (l === 'en' ? s.en : s.zh);
      const dir = l === 'vi' ? s.dirVi : (l === 'en' ? s.dirEn : s.dirZh);
      const col = l === 'vi' ? s.colorVi : (l === 'en' ? s.colorEn : s.colorZh);
      const lvl = t[s.level];
      return `<tr><td><strong style="color:#f6dc96">${esc(name)}</strong></td><td>${esc(lvl)}</td><td>${s.day} ${esc(t.lunarSuffix)}</td><td>${esc(dir)}</td><td>${s.candles}</td><td>${esc(col)}</td></tr>`;
    }).join('');

    const faqHtml = t.faqs.map(f =>
      `<details class="ts-faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
    ).join('');

    const crossLinks = l === 'vi'
      ? `<a class="nut" href="${rel(tu, '/vi/tao-van-khan-tet-2027/')}">Tạo văn khấn Tết 2027 →</a>
         <a class="nut phu" href="${rel(tu, '/vi/xong-dat-xuat-hanh-2027/')}">Xông đất &amp; Xuất hành 2027</a>
         <a class="nut phu" href="${rel(tu, '/vi/den-phu-gan-day/')}">Tìm đền phủ gần tôi (GPS)</a>`
      : (l === 'en'
        ? `<a class="nut" href="${rel(tu, '/en/tet-2027-prayer-generator/')}">Tết 2027 Prayer Generator →</a>
           <a class="nut phu" href="${rel(tu, '/en/temples-near-me/')}">Temples Near Me (GPS)</a>`
        : `<a class="nut" href="${rel(tu, '/zh/tet-2027-prayer-generator/')}">2027祈福文生成器 →</a>
           <a class="nut phu" href="${rel(tu, '/zh/temples-near-me/')}">附近的越南母道古庙</a>`);

    const ld = ldTag({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': url + '#app',
          name: t.title,
          description: t.desc,
          url,
          applicationCategory: 'LifestyleApplication',
          operatingSystem: 'All',
          inLanguage: HL[l],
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
            { '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + '/' + l + '/' },
            { '@type': 'ListItem', position: 2, name: t.h1, item: url }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: t.faqs.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    });

    const jsData = JSON.stringify({
      lang: l,
      stars: STARS,
      mMap: MALE_REM_TO_STAR,
      fMap: FEMALE_REM_TO_STAR,
      ui: t
    }).replace(/</g, '\\u003c');

    const than = `<style>
.ts-wrap{max-width:960px;margin:0 auto;padding:24px 16px 56px;color:#f4e9dc}
.ts-hero{background:linear-gradient(145deg,rgba(128,24,24,.9),rgba(36,16,16,.95));border:1px solid rgba(230,181,82,.45);border-radius:18px;padding:24px 20px;margin-bottom:18px}
.ts-top{display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px}
.ts-lang{padding:4px 10px;border-radius:999px;border:1px solid rgba(230,181,82,.35);color:#f6dc96;text-decoration:none;font-size:.85rem;font-weight:700}
.ts-lang.is-active,.ts-lang:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.ts-hero h1{margin:0 0 10px;color:#f6dc96;font:700 clamp(1.42rem,3.4vw,2rem)/1.28 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.ts-hero p{margin:0;color:#eadccd;line-height:1.65;font-size:.97rem}
.ts-card{background:rgba(36,16,16,.9);border:1px solid rgba(230,181,82,.28);border-radius:16px;padding:18px;margin-bottom:18px}
.ts-form{display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end}
@media(max-width:680px){.ts-form{grid-template-columns:1fr}}
.ts-field label{display:block;font-size:.9rem;color:#f6dc96;font-weight:600;margin-bottom:6px}
.ts-field select{width:100%;padding:11px 12px;border-radius:10px;border:1px solid rgba(230,181,82,.45);background:#1b0b0a;color:#fff;font-size:1rem}
.ts-btn{padding:11px 18px;border-radius:10px;border:0;background:#e6b552;color:#281106;font-weight:700;font-size:.96rem;cursor:pointer;white-space:nowrap}
.ts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:12px;margin:12px 0}
.ts-kpi{background:#1a0a09;border:1px solid rgba(230,181,82,.24);border-radius:12px;padding:12px 14px}
.ts-kpi span{display:block;font-size:.82rem;color:#c9b8a6;margin-bottom:4px}
.ts-kpi strong{font-size:1.08rem;color:#f6dc96}
.ts-badge{display:inline-block;margin-top:6px;padding:2px 9px;border-radius:999px;font-size:.78rem;font-weight:700}
.ts-good{background:rgba(66,184,131,.2);color:#a7f3d0}
.ts-neutral{background:rgba(230,181,82,.18);color:#f6dc96}
.ts-caution{background:rgba(239,68,68,.2);color:#fecaca}
.ts-prayer{background:#120606;border:1px solid rgba(230,181,82,.3);border-radius:12px;padding:14px 16px;white-space:pre-wrap;line-height:1.72;font-family:var(--serif,'Noto Serif','Be Vietnam Pro',serif);color:#f7ebd6}
.ts-tbl-wrap{overflow-x:auto}
.ts-tbl{width:100%;border-collapse:collapse;font-size:.9rem}
.ts-tbl th,.ts-tbl td{padding:9px 10px;border-bottom:1px solid rgba(230,181,82,.18);text-align:left;white-space:nowrap}
.ts-tbl th{color:#f6dc96}
.ts-faq{background:rgba(36,16,16,.86);border:1px solid rgba(230,181,82,.24);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.ts-faq summary{cursor:pointer;font-weight:700;color:#f6dc96}
.ts-faq p{margin:8px 0 0;color:#eadccd;line-height:1.6;font-size:.93rem}
</style>
<div class="ts-wrap">
  <section class="ts-hero">
    <div class="ts-top">${switchLinks}</div>
    <h1>${esc(t.h1)}</h1>
    <p>${esc(t.lead)}</p>
  </section>

  <section class="ts-card">
    <form class="ts-form" id="tsForm">
      <div class="ts-field">
        <label for="tsYear">${esc(t.yearLabel)}</label>
        <select id="tsYear">${yearOpts.join('')}</select>
      </div>
      <div class="ts-field">
        <label for="tsGender">${esc(t.genderLabel)}</label>
        <select id="tsGender">
          <option value="nam">${esc(t.male)}</option>
          <option value="nu">${esc(t.female)}</option>
        </select>
      </div>
      <button type="submit" class="ts-btn">${esc(t.calcBtn)}</button>
    </form>
  </section>

  <section class="ts-card" id="tsResult"></section>

  <section class="ts-card">
    <h2 style="margin:0 0 10px;color:#f6dc96;font:700 1.2rem/1.3 var(--serif,'Noto Serif','Be Vietnam Pro',serif)">${esc(t.tblTitle)}</h2>
    <div class="ts-tbl-wrap">
      <table class="ts-tbl">
        <thead><tr><th>${esc(t.cStar)}</th><th>${esc(t.cLevel)}</th><th>${esc(t.cDay)}</th><th>${esc(t.cDir)}</th><th>${esc(t.cCandle)}</th><th>${esc(t.cColor)}</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  </section>

  <section class="ts-card">
    <div style="display:flex;flex-wrap:wrap;gap:10px">${crossLinks}</div>
  </section>

  <section class="ts-card">
    <h2 style="margin:0 0 10px;color:#f6dc96;font:700 1.2rem/1.3 var(--serif,'Noto Serif','Be Vietnam Pro',serif)">${esc(t.faqTitle)}</h2>
    ${faqHtml}
  </section>
</div>
<script>
(function () {
  var D = ${jsData};
  var ySel = document.getElementById('tsYear');
  var gSel = document.getElementById('tsGender');
  var resEl = document.getElementById('tsResult');

  function calc(year, gt) {
    var age = 2027 - year + 1;
    var rem = age % 9;
    var sIdx = gt === 'nu' ? D.fMap[rem] : D.mMap[rem];
    return { year: year, gt: gt, age: age, star: D.stars[sIdx] };
  }

  function render() {
    var d = calc(parseInt(ySel.value, 10) || 1995, gSel.value);
    var s = d.star, name = D.lang === 'vi' ? s.vi : (D.lang === 'en' ? s.en : s.zh);
    var dir = D.lang === 'vi' ? s.dirVi : (D.lang === 'en' ? s.dirEn : s.dirZh);
    var col = D.lang === 'vi' ? s.colorVi : (D.lang === 'en' ? s.colorEn : s.colorZh);
    var prayer = D.lang === 'vi'
      ? 'Nam mô A Di Đà Phật! (3 lần)\\nCon kính lạy chín phương Trời, mười phương Chư Phật.\\nNăm Đinh Mùi 2027, tín chủ tuổi ' + d.age + ' (sinh ' + d.year + ') thành tâm kính hướng về ' + dir + ' nhân ngày ' + s.day + ' âm lịch, nguyện sống điềm tĩnh, sáng suốt, giữ sức khỏe và làm điều thiện lành.\\nMong một năm bình an, tự chủ và hanh thông.'
      : (D.lang === 'en'
        ? 'Nam mô A Di Đà Phật (three times).\\nIn the Lunar Year of Đinh Mùi 2027, at lunar age ' + d.age + ' (born ' + d.year + '), observing the traditional ' + name + ' cycle (day ' + s.day + ', facing ' + dir + '), I commit to calm speech, steady health, mindful decisions, and kindness throughout the year.'
        : '南无阿弥陀佛！（默念三遍）\\n值2027丁未年，虚岁' + d.age + '岁（生于' + d.year + '年），参考值年星宿' + name + '（农历' + s.day + '日，向' + dir + '），祈愿新岁身心康泰、言行平和、理性自持、广行善事。');
    resEl.innerHTML =
      '<div class="ts-grid">' +
        '<div class="ts-kpi"><span>' + D.ui.kpiAge + '</span><strong>' + d.age + ' (' + d.year + ')</strong></div>' +
        '<div class="ts-kpi"><span>' + D.ui.kpiStar + '</span><strong>' + name + '</strong><br><span class="ts-badge ts-' + s.level + '">' + D.ui[s.level] + '</span></div>' +
        '<div class="ts-kpi"><span>' + D.ui.kpiDay + '</span><strong>' + s.day + ' ' + D.ui.lunarSuffix + ' · ' + dir + '</strong></div>' +
        '<div class="ts-kpi"><span>' + D.ui.kpiCandle + '</span><strong>' + s.candles + ' ' + D.ui.candlesWord + ' · ' + col + '</strong></div>' +
      '</div>' +
      '<h3 style="margin:12px 0 6px;color:#f6dc96;font-size:1.05rem">' + D.ui.prayerTitle + '</h3>' +
      '<div class="ts-prayer" id="tsTxt">' + prayer.replace(/</g, '&lt;') + '</div>' +
      '<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:10px;align-items:center">' +
        '<button type="button" class="ts-btn" id="tsCopy">' + D.ui.copyBtn + '</button>' +
        '<button type="button" class="ts-btn" id="tsCard" style="background:linear-gradient(135deg,#f6dc96,#d49a2a)">' + (D.lang === 'vi' ? 'Tải ảnh thẻ sao 2027 (PNG)' : (D.lang === 'en' ? 'Download 2027 Star Card (PNG)' : '下载2027星宿卡 (PNG)')) + '</button>' +
        '<button type="button" class="ts-btn" id="tsShare" style="background:transparent;color:#f6dc96;border:1px solid rgba(230,181,82,.55)">' + (D.lang === 'vi' ? 'Sao chép link chia sẻ' : (D.lang === 'en' ? 'Copy Share Link' : '复制分享链接')) + '</button>' +
        '<span id="tsToast" style="color:#a7f3d0;font-size:.9rem"></span>' +
      '</div>';
    document.getElementById('tsCopy').onclick = function () {
      var tEl = document.getElementById('tsToast');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(prayer).then(function () { tEl.textContent = D.ui.copiedMsg; });
      }
    };
    document.getElementById('tsShare').onclick = function () {
      var tEl = document.getElementById('tsToast');
      var shareUrl = window.location.origin + window.location.pathname + '?nam=' + d.year + '&gt=' + d.gt;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () {
          tEl.textContent = D.lang === 'vi' ? 'Đã sao chép link chia sẻ!' : (D.lang === 'en' ? 'Share link copied!' : '已复制分享链接！');
        });
      }
    };
    document.getElementById('tsCard').onclick = function () {
      var tEl = document.getElementById('tsToast');
      var cv = document.createElement('canvas');
      cv.width = 1080; cv.height = 1350;
      var ctx = cv.getContext('2d');
      var bg = ctx.createLinearGradient(0, 0, 1080, 1350);
      bg.addColorStop(0, '#5a1111'); bg.addColorStop(0.5, '#2b0909'); bg.addColorStop(1, '#140505');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1350);
      ctx.strokeStyle = 'rgba(230,181,82,0.85)'; ctx.lineWidth = 6; ctx.strokeRect(36, 36, 1008, 1278);
      ctx.strokeStyle = 'rgba(230,181,82,0.38)'; ctx.lineWidth = 2; ctx.strokeRect(52, 52, 976, 1246);
      var serifFont = D.lang === 'zh' ? "'Noto Serif SC','Songti SC',serif" : "'Noto Serif','Be Vietnam Pro',serif";
      ctx.textAlign = 'center';
      ctx.fillStyle = '#e6b552'; ctx.font = '700 30px ' + serifFont;
      ctx.fillText(D.lang === 'vi' ? 'THẺ TRA SAO CHIẾU MỆNH 2027' : (D.lang === 'en' ? '2027 DESTINY STAR CARD' : '2027丁未年星宿卡'), 540, 150);
      ctx.fillStyle = '#fff5e0'; ctx.font = '700 66px ' + serifFont;
      ctx.fillText(name, 540, 290);
      ctx.fillStyle = '#f6dc96'; ctx.font = '600 32px ' + serifFont;
      ctx.fillText((D.lang === 'vi' ? 'Tuổi mụ: ' : (D.lang === 'en' ? 'Lunar age: ' : '虚岁：')) + d.age + ' (' + d.year + ') · ' + D.ui[s.level], 540, 365);
      ctx.fillStyle = 'rgba(255,245,224,0.08)'; ctx.fillRect(110, 440, 860, 260);
      ctx.strokeStyle = 'rgba(230,181,82,0.4)'; ctx.lineWidth = 2; ctx.strokeRect(110, 440, 860, 260);
      ctx.fillStyle = '#f6dc96'; ctx.font = '600 30px ' + serifFont;
      ctx.fillText(D.ui.kpiDay + ': ' + s.day + ' ' + D.ui.lunarSuffix + ' · ' + dir, 540, 540);
      ctx.fillText(D.ui.kpiCandle + ': ' + s.candles + ' ' + D.ui.candlesWord + ' · ' + col, 540, 620);
      ctx.fillStyle = '#f6ecdf'; ctx.font = '400 28px ' + serifFont;
      var lines = prayer.split(/\\n/);
      var y = 790;
      for (var li = 0; li < lines.length && y < 1140; li++) {
        var seg = lines[li].trim(); if (!seg) { y += 16; continue; }
        var words = D.lang === 'zh' ? seg.split('') : seg.split(' ');
        var line = '';
        for (var wi = 0; wi < words.length; wi++) {
          var sep = (D.lang === 'zh' || !line) ? '' : ' ';
          var test = line + sep + words[wi];
          if (ctx.measureText(test).width > 860 && line) { ctx.fillText(line, 540, y); y += 44; line = words[wi]; }
          else { line = test; }
        }
        if (line) { ctx.fillText(line, 540, y); y += 44; }
      }
      ctx.fillStyle = 'rgba(246,220,150,0.85)'; ctx.font = '600 24px ' + serifFont;
      ctx.fillText(D.lang === 'vi' ? 'Kính mà không mê — Tin mà vẫn tự chủ' : (D.lang === 'en' ? 'Respect without superstition · Living Heritage' : '敬而不迷 · 信而自主'), 540, 1225);
      ctx.fillStyle = 'rgba(230,181,82,0.72)'; ctx.font = '600 22px system-ui,sans-serif';
      ctx.fillText('daomau.adela.com.vn', 540, 1270);
      try {
        var a = document.createElement('a');
        a.download = 'sao-chieu-menh-2027-' + d.year + '.png';
        a.href = cv.toDataURL('image/png');
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        tEl.textContent = D.lang === 'vi' ? 'Đã tải ảnh thẻ sao 2027 (PNG)!' : (D.lang === 'en' ? 'Downloaded 2027 star card PNG!' : '已下载星宿卡 PNG！');
      } catch (e) { tEl.textContent = 'PNG export error'; }
    };
  }

  document.getElementById('tsForm').addEventListener('submit', function (e) { e.preventDefault(); render(); });
  ySel.addEventListener('change', render);
  gSel.addEventListener('change', render);
  render();
})();
</script>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, ALT, { title: t.title, description: t.desc, ogType: 'website' }, COVER, ld, than));
  }

  ['vi', 'en', 'zh'].forEach(buildPage);
  sitemap.push({ alt: ALT, pri: '0.97', img: abs(COVER), imgTitle: UI.vi.title });
};
