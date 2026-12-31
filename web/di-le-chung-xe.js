/* Trilingual Temple Carpool ("Đi lễ chung xe") powered by Supabase RPC with server-side Zalo privacy:
   - VI: /vi/di-le-chung-xe/
   - EN: /en/temple-carpool/
   - ZH: /zh/temple-carpool/ */
module.exports = function buildDiLeChungXe({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  const SB_URL = 'https://buqoemwqduyeqlkjrkul.supabase.co';
  const SB_KEY = 'sb_publishable_DmrNeQTFiTHl91isk-yTvQ_TVgABydu';

  const ROUTES = {
    vi: '/vi/di-le-chung-xe/',
    en: '/en/temple-carpool/',
    zh: '/zh/temple-carpool/'
  };
  const ALT = {
    vi: DOM + ROUTES.vi,
    en: DOM + ROUTES.en,
    zh: DOM + ROUTES.zh
  };
  const COVER = '/web/img/uploads/bai26-phu-tay-ho-cover.jpg';

  const TEMPLE_SUGGEST = [
    'Phủ Tây Hồ (Hà Nội)',
    'Phủ Dầy (Nam Định)',
    'Đền Bà Chúa Kho (Bắc Ninh)',
    'Đền Trần (Nam Định)',
    'Đền Bảo Hà (Lào Cai)',
    'Đền Sòng Sơn (Thanh Hóa)',
    'Đền Mẫu Đồng Đăng (Lạng Sơn)',
    'Đền Ông Hoàng Mười (Nghệ An)',
    'Đền Đồi Ngang (Ninh Bình)',
    'Chùa Tam Chúc (Hà Nam)',
    'Chùa Hương (Hà Nội)',
    'Điện Hòn Chén (Huế)'
  ];

  const UI = {
    vi: {
      title: 'Đi Lễ Chung Xe — Ghép Xe Đền Phủ Tứ Phủ Tiết Kiệm | Đạo Mẫu',
      desc: 'Bảng ghép xe đi lễ đền, phủ, chùa cùng cộng đồng Đạo Mẫu. Đăng chuyến hoặc bấm Đi cùng không cần đăng nhập. Số Zalo được bảo mật ở máy chủ, chỉ chủ chuyến và người đi cùng mới thấy.',
      h1: 'Đi lễ chung xe',
      sub: 'Ghép xe đi đền, phủ, chùa cho vui và đỡ tốn tiền. Số Zalo chỉ hiện cho người đi cùng.',
      searchPh: 'Đi đâu? (VD: Phủ Tây Hồ, Phủ Dầy...)',
      fAll: 'Tất cả',
      fWeek: 'Tuần này',
      fMonth: 'Tháng này',
      postBtn: '+ Đăng chuyến',
      joinBtn: 'Đi cùng',
      fullBtn: 'Hết chỗ',
      leaveBtn: 'Bỏ chuyến',
      cancelBtn: 'Hủy chuyến',
      seatsWord: 'chỗ trống',
      fromLbl: 'Đi từ',
      costSuffix: 'k/người',
      freeCost: 'Chia xăng sau',
      ownerTag: 'Chuyến của bạn',
      joinedTag: 'Bạn đã đăng ký',
      contactOwner: 'Zalo chủ chuyến',
      contactPass: 'Danh sách đi cùng',
      noTrips: 'Chưa có chuyến nào sắp tới. Bấm "+ Đăng chuyến" bên dưới để mở chuyến đầu tiên nhé.',
      loading: 'Đang tải danh sách chuyến...',
      loadErr: 'Không tải được dữ liệu. Bạn tải lại trang thử nhé.',
      mPostTitle: 'Đăng chuyến đi lễ mới',
      mDest: 'Đi đâu?',
      mDate: 'Ngày đi',
      mTime: 'Giờ đi',
      mFrom: 'Đi từ đâu?',
      mFromPh: 'VD: Cầu Giấy, Hà Nội',
      mSeats: 'Số chỗ trống',
      mCost: 'Góp mỗi người (nghìn đồng)',
      mName: 'Tên bạn',
      mZalo: 'Số Zalo (ẩn với người lạ)',
      mSave: 'Đăng chuyến ngay',
      mJoinTitle: 'Đăng ký đi cùng',
      mJoinOk: 'Xác nhận đi cùng',
      mClose: 'Đóng',
      errPost: 'Vui lòng điền đủ: nơi đi, ngày (từ hôm nay), tên và số Zalo hợp lệ (9–15 số).',
      errJoin: 'Vui lòng điền tên và số Zalo hợp lệ (9–15 số).',
      errFull: 'Chuyến đã hết chỗ rồi.',
      confirmCancel: 'Hủy chuyến đi này?',
      confirmLeave: 'Bỏ đăng ký chuyến này?',
      okPosted: 'Đã đăng chuyến thành công!',
      okJoined: 'Đã đăng ký đi cùng! Số Zalo đã mở khóa.',
      okLeft: 'Đã bỏ chuyến.',
      okDeleted: 'Đã hủy chuyến.',
      faqTitle: 'Câu hỏi thường gặp',
      faqs: [
        { q: 'Số Zalo của tôi có bị lộ cho người ngoài không?', a: 'Không. Số Zalo được lọc trực tiếp ở tầng máy chủ cơ sở dữ liệu (PostgreSQL RLS + RPC). Người chưa bấm Đi cùng hoàn toàn không nhận được số Zalo.' },
        { q: 'Có cần tạo tài khoản hay đăng nhập không?', a: 'Không cần. Trình duyệt lưu một mã nhận diện ẩn danh để bạn hủy chuyến mình đăng hoặc bỏ chuyến đã chọn.' },
        { q: 'Chuyến đã qua ngày sẽ xử lý thế nào?', a: 'Hệ thống tự động ẩn mọi chuyến đã qua ngày theo giờ Việt Nam để danh sách luôn gọn và mới.' }
      ]
    },
    en: {
      title: 'Temple Carpool — Share Rides to Đạo Mẫu Shrines | Đạo Mẫu',
      desc: 'Simple community carpool board to share rides to Đạo Mẫu temples across Vietnam. Post a ride or join in one tap with no login. Zalo numbers are filtered server-side for privacy.',
      h1: 'Temple Carpool',
      sub: 'Share rides to Vietnamese temples together. Zalo numbers are shown only to matched travelers.',
      searchPh: 'Where to? (e.g. Phủ Tây Hồ, Phủ Dầy...)',
      fAll: 'All',
      fWeek: 'This week',
      fMonth: 'This month',
      postBtn: '+ Post a ride',
      joinBtn: 'Join ride',
      fullBtn: 'Full',
      leaveBtn: 'Leave',
      cancelBtn: 'Cancel trip',
      seatsWord: 'seats left',
      fromLbl: 'From',
      costSuffix: 'k VND/person',
      freeCost: 'Split later',
      ownerTag: 'Your trip',
      joinedTag: 'Joined',
      contactOwner: 'Driver Zalo',
      contactPass: 'Joined riders',
      noTrips: 'No upcoming rides yet. Tap "+ Post a ride" below to start the first one.',
      loading: 'Loading rides...',
      loadErr: 'Could not load rides. Please refresh.',
      mPostTitle: 'Post a temple ride',
      mDest: 'Destination',
      mDate: 'Date',
      mTime: 'Time',
      mFrom: 'Departure point',
      mFromPh: 'e.g. Old Quarter, Hanoi',
      mSeats: 'Open seats',
      mCost: 'Share per person (k VND)',
      mName: 'Your name',
      mZalo: 'Zalo number (hidden publicly)',
      mSave: 'Post ride',
      mJoinTitle: 'Join this ride',
      mJoinOk: 'Confirm join',
      mClose: 'Close',
      errPost: 'Please fill destination, valid date, name, and Zalo number (9–15 digits).',
      errJoin: 'Please enter your name and Zalo number (9–15 digits).',
      errFull: 'This ride is already full.',
      confirmCancel: 'Cancel this trip?',
      confirmLeave: 'Leave this trip?',
      okPosted: 'Ride posted!',
      okJoined: 'Joined! Zalo contact unlocked.',
      okLeft: 'Left the trip.',
      okDeleted: 'Trip canceled.',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'Are Zalo phone numbers visible publicly?', a: 'No. Phone numbers are strictly filtered inside the database server (PostgreSQL RLS + RPC). Only the trip creator and confirmed riders can see each other’s Zalo.' },
        { q: 'Do I need an account to post or join?', a: 'No account needed. Your browser keeps an anonymous token locally so you can manage your own trip.' },
        { q: 'Do Vietnamese and international travelers share the same list?', a: 'Yes. VI, EN, and ZH pages share one real-time database so everyone can travel together.' }
      ]
    },
    zh: {
      title: '结伴拼车朝圣 — 越南母道古庙共乘板 | Đạo Mẫu',
      desc: '越南母道与古庙结伴拼车平台。无需登录即可发布行程或一键同行。Zalo号码由服务端严格过滤，仅车主与同行者互见。',
      h1: '结伴拼车朝圣',
      sub: '与同路人拼车前往越南古庙，省钱又安心。Zalo联系方式仅同行双方可见。',
      searchPh: '去哪里？（如西湖府、府曳...）',
      fAll: '全部',
      fWeek: '本周',
      fMonth: '本月',
      postBtn: '+ 发布行程',
      joinBtn: '我要同行',
      fullBtn: '已满员',
      leaveBtn: '退出行程',
      cancelBtn: '取消行程',
      seatsWord: '空位',
      fromLbl: '出发地',
      costSuffix: '千盾/人',
      freeCost: '现场AA',
      ownerTag: '我发布的',
      joinedTag: '已报名',
      contactOwner: '车主Zalo',
      contactPass: '同行名单',
      noTrips: '暂无近期行程，点击下方“+ 发布行程”发起第一趟车吧。',
      loading: '正在加载行程...',
      loadErr: '加载失败，请刷新页面重试。',
      mPostTitle: '发布新行程',
      mDest: '目的地',
      mDate: '出发日期',
      mTime: '出发时间',
      mFrom: '出发地点',
      mFromPh: '例：河内老城区',
      mSeats: '空余座位',
      mCost: '人均分摊（千越南盾）',
      mName: '您的称呼',
      mZalo: 'Zalo号码（不公开显示）',
      mSave: '立即发布',
      mJoinTitle: '报名同行',
      mJoinOk: '确认同行',
      mClose: '关闭',
      errPost: '请填写目的地、有效日期、称呼和9–15位Zalo号码。',
      errJoin: '请填写称呼和9–15位Zalo号码。',
      errFull: '该行程已满员。',
      confirmCancel: '确定取消该行程？',
      confirmLeave: '确定退出该行程？',
      okPosted: '发布成功！',
      okJoined: '报名成功，已解锁Zalo联系！',
      okLeft: '已退出行程。',
      okDeleted: '已取消行程。',
      faqTitle: '常见问题',
      faqs: [
        { q: '我的Zalo号码会被公开泄露吗？', a: '不会。号码由数据库服务端（PostgreSQL RLS + RPC）直接过滤，只有车主和已报名的同行者才能看到彼此号码。' },
        { q: '需要注册登录吗？', a: '不需要。浏览器会在本地保存匿名令牌，方便您随时管理自己的行程。' },
        { q: '中越英三个语言页面是同一个拼车列表吗？', a: '是的，三语共用同一个实时数据库，方便各国游客结伴同行。' }
      ]
    }
  };

  function buildPage(l) {
    const t = UI[l];
    const tu = ROUTES[l];
    const url = ALT[l];
    const switchLinks = ['vi', 'en', 'zh'].map(k =>
      `<a class="cp-lang${k === l ? ' is-active' : ''}" href="${rel(tu, ROUTES[k])}">${k === 'vi' ? 'VI' : (k === 'en' ? 'EN' : '中文')}</a>`
    ).join('');
    const dlOpts = TEMPLE_SUGGEST.map(s => `<option value="${esc(s)}"></option>`).join('');
    const faqHtml = t.faqs.map(f =>
      `<details class="cp-faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
    ).join('');

    const ld = ldTag({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': url + '#app',
          name: t.title,
          description: t.desc,
          url,
          applicationCategory: 'TravelApplication',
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

    const jsCfg = JSON.stringify({
      sbUrl: SB_URL,
      sbKey: SB_KEY,
      lang: l,
      ui: t
    }).replace(/</g, '\\u003c');

    const than = `<style>
.cp-wrap{max-width:760px;margin:0 auto;padding:20px 14px 104px;color:#f6ecdf}
.cp-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}
.cp-langs{display:flex;gap:6px}
.cp-lang{padding:5px 11px;border-radius:999px;border:1px solid rgba(230,181,82,.4);color:#f6dc96;text-decoration:none;font-size:.86rem;font-weight:700}
.cp-lang.is-active,.cp-lang:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.cp-hero{background:linear-gradient(145deg,rgba(128,24,24,.9),rgba(36,16,16,.96));border:1px solid rgba(230,181,82,.45);border-radius:18px;padding:20px 18px;margin-bottom:16px}
.cp-hero h1{margin:0 0 6px;color:#f6dc96;font:700 clamp(1.65rem,4.5vw,2.2rem)/1.2 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.cp-hero p{margin:0;color:#eadccd;font-size:1.05rem;line-height:1.5}
.cp-search{width:100%;padding:14px 16px;border-radius:14px;border:1px solid rgba(230,181,82,.5);background:#1b0b0a;color:#fff;font-size:1.08rem;margin:14px 0 10px;box-sizing:border-box}
.cp-filters{display:flex;gap:8px;flex-wrap:wrap}
.cp-fbtn{padding:10px 18px;border-radius:999px;border:1px solid rgba(230,181,82,.45);background:#241010;color:#f6ecdf;font-size:1rem;font-weight:700;cursor:pointer}
.cp-fbtn.is-active,.cp-fbtn:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.cp-list{display:flex;flex-direction:column;gap:14px;margin-top:14px}
.cp-card{background:#241010;border:1px solid rgba(230,181,82,.35);border-radius:18px;padding:18px;display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center}
@media(max-width:560px){.cp-card{grid-template-columns:1fr}}
.cp-dest{margin:0 0 6px;color:#f6dc96;font:700 1.38rem/1.25 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.cp-meta{margin:0 0 4px;font-size:1.05rem;color:#f2e6d8}
.cp-cost{margin:6px 0 0;font-size:1.05rem;font-weight:700;color:#a7f3d0}
.cp-side{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:128px}
.cp-seatbox{background:#f5c542;color:#2a1206;border-radius:14px;padding:10px 16px;text-align:center;min-width:98px;font-weight:800;line-height:1.15}
.cp-seatbox b{display:block;font-size:1.75rem}
.cp-seatbox span{font-size:.82rem}
.cp-join{width:100%;padding:12px 18px;border-radius:12px;border:0;background:#b91c1c;color:#fff;font-size:1.05rem;font-weight:700;cursor:pointer}
.cp-join:hover{filter:brightness(1.08)}
.cp-join:disabled{background:#524441;color:#cbbcb7;cursor:not-allowed}
.cp-subbtn{width:100%;padding:9px 14px;border-radius:10px;border:1px solid rgba(230,181,82,.5);background:transparent;color:#f6dc96;font-size:.95rem;font-weight:700;cursor:pointer}
.cp-contact{grid-column:1 / -1;background:#160807;border:1px dashed rgba(230,181,82,.4);border-radius:12px;padding:12px 14px;font-size:.98rem;color:#f6ecdf}
.cp-tag{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.82rem;font-weight:700;background:rgba(230,181,82,.2);color:#f6dc96;margin-bottom:6px}
.cp-empty{text-align:center;padding:30px 16px;background:rgba(36,16,16,.7);border:1px dashed rgba(230,181,82,.35);border-radius:16px;font-size:1.05rem;color:#d6c6b6}
.cp-fab{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:40;padding:15px 30px;border-radius:999px;border:2px solid #f6dc96;background:#b91c1c;color:#fff;font-size:1.15rem;font-weight:800;cursor:pointer;box-shadow:0 8px 26px rgba(0,0,0,.55)}
.cp-fab:hover{filter:brightness(1.08)}
.cp-toast{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:90;background:#14532d;color:#fff;padding:11px 20px;border-radius:999px;font-weight:700;font-size:.96rem;box-shadow:0 6px 18px rgba(0,0,0,.4)}
.cp-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:80;display:flex;align-items:center;justify-content:center;padding:14px}
.cp-modal-bg[hidden]{display:none}
.cp-modal{width:100%;max-width:480px;max-height:92vh;overflow-y:auto;background:#241010;border:1px solid #e6b552;border-radius:18px;padding:20px;color:#f6ecdf}
.cp-modal h2{margin:0 0 12px;color:#f6dc96;font:700 1.35rem var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.cp-field{margin-bottom:11px}
.cp-field label{display:block;font-size:.96rem;font-weight:700;color:#f6dc96;margin-bottom:4px}
.cp-field input{width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(230,181,82,.45);background:#160807;color:#fff;font-size:1.02rem}
.cp-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cp-stepper{display:flex;align-items:center;gap:12px}
.cp-stepper button{width:40px;height:40px;border-radius:10px;border:1px solid #e6b552;background:#160807;color:#f6dc96;font-size:1.3rem;font-weight:800;cursor:pointer}
.cp-stepper b{font-size:1.3rem;min-width:26px;text-align:center}
.cp-err{color:#fca5a5;font-size:.92rem;min-height:1.2em;margin:4px 0 8px}
.cp-mact{display:flex;gap:10px;margin-top:8px}
.cp-mact button{flex:1;padding:12px;border-radius:12px;font-size:1.02rem;font-weight:700;cursor:pointer}
.cp-faq-box{margin-top:26px}
.cp-faq{background:rgba(36,16,16,.86);border:1px solid rgba(230,181,82,.26);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.cp-faq summary{cursor:pointer;font-weight:700;color:#f6dc96;font-size:1rem}
.cp-faq p{margin:8px 0 0;color:#eadccd;line-height:1.6}
</style>
<div class="cp-wrap">
  <div class="cp-top">
    <span style="font-size:.9rem;color:#c9b8a6">Đạo Mẫu · Community</span>
    <div class="cp-langs">${switchLinks}</div>
  </div>
  <section class="cp-hero">
    <h1>${esc(t.h1)}</h1>
    <p>${esc(t.sub)}</p>
    <input type="search" id="cpSearch" class="cp-search" list="cpTemples" placeholder="${esc(t.searchPh)}" aria-label="${esc(t.searchPh)}">
    <datalist id="cpTemples">${dlOpts}</datalist>
    <div class="cp-filters">
      <button type="button" class="cp-fbtn is-active" data-range="all">${esc(t.fAll)}</button>
      <button type="button" class="cp-fbtn" data-range="week">${esc(t.fWeek)}</button>
      <button type="button" class="cp-fbtn" data-range="month">${esc(t.fMonth)}</button>
    </div>
  </section>

  <section class="cp-list" id="cpList"><div class="cp-empty">${esc(t.loading)}</div></section>

  <section class="cp-faq-box">
    <h2 style="color:#f6dc96;font:700 1.25rem var(--serif,'Noto Serif','Be Vietnam Pro',serif);margin:0 0 10px">${esc(t.faqTitle)}</h2>
    ${faqHtml}
  </section>
</div>

<button type="button" class="cp-fab" id="cpFab">${esc(t.postBtn)}</button>
<div class="cp-toast" id="cpToast" hidden></div>

<div class="cp-modal-bg" id="cpPostModal" hidden>
  <form class="cp-modal" id="cpPostForm">
    <h2>${esc(t.mPostTitle)}</h2>
    <div class="cp-field"><label for="cpDest">${esc(t.mDest)}</label><input id="cpDest" list="cpTemples" required maxlength="120"></div>
    <div class="cp-two">
      <div class="cp-field"><label for="cpDate">${esc(t.mDate)}</label><input id="cpDate" type="date" required></div>
      <div class="cp-field"><label for="cpTime">${esc(t.mTime)}</label><input id="cpTime" type="time" value="07:00" required></div>
    </div>
    <div class="cp-field"><label for="cpFrom">${esc(t.mFrom)}</label><input id="cpFrom" placeholder="${esc(t.mFromPh)}" maxlength="120"></div>
    <div class="cp-two">
      <div class="cp-field"><label>${esc(t.mSeats)}</label><div class="cp-stepper"><button type="button" id="cpMinus">-</button><b id="cpSeatsVal">3</b><button type="button" id="cpPlus">+</button></div></div>
      <div class="cp-field"><label for="cpCost">${esc(t.mCost)}</label><input id="cpCost" type="number" min="0" max="10000" value="100" inputmode="numeric"></div>
    </div>
    <div class="cp-two">
      <div class="cp-field"><label for="cpName">${esc(t.mName)}</label><input id="cpName" required maxlength="80" autocomplete="name"></div>
      <div class="cp-field"><label for="cpZalo">${esc(t.mZalo)}</label><input id="cpZalo" type="tel" required maxlength="20" inputmode="tel" autocomplete="tel"></div>
    </div>
    <div class="cp-err" id="cpPostErr"></div>
    <div class="cp-mact">
      <button type="button" class="cp-subbtn" id="cpPostClose">${esc(t.mClose)}</button>
      <button type="submit" class="cp-join" id="cpPostSubmit">${esc(t.mSave)}</button>
    </div>
  </form>
</div>

<div class="cp-modal-bg" id="cpJoinModal" hidden>
  <form class="cp-modal" id="cpJoinForm">
    <h2>${esc(t.mJoinTitle)}</h2>
    <p id="cpJoinTripInfo" style="margin:0 0 12px;color:#eadccd;font-size:1rem"></p>
    <div class="cp-field"><label for="cpJName">${esc(t.mName)}</label><input id="cpJName" required maxlength="80" autocomplete="name"></div>
    <div class="cp-field"><label for="cpJZalo">${esc(t.mZalo)}</label><input id="cpJZalo" type="tel" required maxlength="20" inputmode="tel" autocomplete="tel"></div>
    <div class="cp-err" id="cpJoinErr"></div>
    <div class="cp-mact">
      <button type="button" class="cp-subbtn" id="cpJoinClose">${esc(t.mClose)}</button>
      <button type="submit" class="cp-join" id="cpJoinSubmit">${esc(t.mJoinOk)}</button>
    </div>
  </form>
</div>

<script>
(function () {
  var C = ${jsCfg};
  var U = C.ui;
  var ME_KEY = 'dm_carpool_me_v1';
  var ME = '';
  try {
    ME = localStorage.getItem(ME_KEY) || '';
    if (!ME || ME.length < 8) {
      ME = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(ME_KEY, ME);
    }
  } catch (e) { ME = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }

  var listEl = document.getElementById('cpList');
  var searchEl = document.getElementById('cpSearch');
  var toastEl = document.getElementById('cpToast');
  var postModal = document.getElementById('cpPostModal');
  var joinModal = document.getElementById('cpJoinModal');
  var dateEl = document.getElementById('cpDate');
  var seatsValEl = document.getElementById('cpSeatsVal');
  var TRIPS = [], RANGE = 'all', SEATS = 3, JOIN_TRIP_ID = null;

  var today = new Date();
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var todayStr = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());
  dateEl.min = todayStr;
  dateEl.value = todayStr;

  function escHtml(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    setTimeout(function () { toastEl.hidden = true; }, 2600);
  }
  function rpc(fn, payload) {
    return fetch(C.sbUrl + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: {
        'apikey': C.sbKey,
        'Authorization': 'Bearer ' + C.sbKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload || {})
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (tx) { throw new Error(tx || 'rpc_error'); });
      return r.json();
    });
  }

  function load() {
    rpc('carpool_list', { p_token: ME }).then(function (rows) {
      TRIPS = Array.isArray(rows) ? rows : [];
      render();
    }).catch(function () {
      listEl.innerHTML = '<div class="cp-empty">' + escHtml(U.loadErr) + '</div>';
    });
  }

  function inRange(dateStr) {
    if (RANGE === 'all') return true;
    var d = new Date(dateStr + 'T00:00:00');
    var diffDays = (d - new Date(todayStr + 'T00:00:00')) / 86400000;
    return RANGE === 'week' ? diffDays <= 7 : diffDays <= 31;
  }

  function render() {
    var q = (searchEl.value || '').trim().toLowerCase();
    var filtered = TRIPS.filter(function (t) {
      if (!inRange(t.trip_date)) return false;
      if (!q) return true;
      return ((t.destination || '') + ' ' + (t.origin || '')).toLowerCase().indexOf(q) !== -1;
    });
    if (!filtered.length) {
      listEl.innerHTML = '<div class="cp-empty">' + escHtml(U.noTrips) + '</div>';
      return;
    }
    listEl.innerHTML = filtered.map(function (t) {
      var costTxt = t.cost_k > 0 ? (t.cost_k + U.costSuffix) : U.freeCost;
      var tag = t.is_owner ? '<span class="cp-tag">' + escHtml(U.ownerTag) + '</span>' : (t.has_joined ? '<span class="cp-tag">' + escHtml(U.joinedTag) + '</span>' : '');
      var btnHtml = '';
      if (t.is_owner) {
        btnHtml = '<button type="button" class="cp-subbtn" data-del="' + escHtml(t.id) + '">' + escHtml(U.cancelBtn) + '</button>';
      } else if (t.has_joined) {
        btnHtml = '<button type="button" class="cp-subbtn" data-leave="' + escHtml(t.id) + '">' + escHtml(U.leaveBtn) + '</button>';
      } else if (t.seats_left <= 0) {
        btnHtml = '<button type="button" class="cp-join" disabled>' + escHtml(U.fullBtn) + '</button>';
      } else {
        btnHtml = '<button type="button" class="cp-join" data-join="' + escHtml(t.id) + '">' + escHtml(U.joinBtn) + '</button>';
      }
      var contactHtml = '';
      if (t.is_owner && Array.isArray(t.passengers) && t.passengers.length) {
        contactHtml = '<div class="cp-contact"><strong>' + escHtml(U.contactPass) + ' (' + t.passengers.length + '):</strong> ' +
          t.passengers.map(function (p) { return escHtml(p.name) + ' · Zalo: ' + escHtml(p.zalo); }).join(' | ') + '</div>';
      } else if (t.has_joined && t.owner_zalo) {
        contactHtml = '<div class="cp-contact"><strong>' + escHtml(U.contactOwner) + ':</strong> ' + escHtml(t.owner_name) + ' · ' + escHtml(t.owner_zalo) + '</div>';
      }
      return '<article class="cp-card">' +
        '<div>' + tag +
          '<h2 class="cp-dest">' + escHtml(t.destination) + '</h2>' +
          '<p class="cp-meta">📅 ' + escHtml(t.trip_date) + ' · ⏰ ' + escHtml(t.trip_time) + '</p>' +
          (t.origin ? '<p class="cp-meta">' + escHtml(U.fromLbl) + ': ' + escHtml(t.origin) + '</p>' : '') +
          '<p class="cp-cost">' + escHtml(costTxt) + '</p>' +
        '</div>' +
        '<div class="cp-side">' +
          '<div class="cp-seatbox"><b>' + t.seats_left + '</b><span>' + escHtml(U.seatsWord) + '</span></div>' +
          btnHtml +
        '</div>' +
        contactHtml +
      '</article>';
    }).join('');
  }

  document.querySelectorAll('.cp-fbtn').forEach(function (b) {
    b.addEventListener('click', function () {
      RANGE = b.dataset.range;
      document.querySelectorAll('.cp-fbtn').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      render();
    });
  });
  searchEl.addEventListener('input', render);

  document.getElementById('cpFab').addEventListener('click', function () { postModal.hidden = false; });
  document.getElementById('cpPostClose').addEventListener('click', function () { postModal.hidden = true; });
  document.getElementById('cpJoinClose').addEventListener('click', function () { joinModal.hidden = true; });
  document.getElementById('cpMinus').addEventListener('click', function () { SEATS = Math.max(1, SEATS - 1); seatsValEl.textContent = SEATS; });
  document.getElementById('cpPlus').addEventListener('click', function () { SEATS = Math.min(20, SEATS + 1); seatsValEl.textContent = SEATS; });

  listEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.join) {
      var trip = TRIPS.find(function (x) { return x.id === btn.dataset.join; });
      if (!trip) return;
      JOIN_TRIP_ID = trip.id;
      document.getElementById('cpJoinTripInfo').textContent = trip.destination + ' · ' + trip.trip_date + ' ' + trip.trip_time;
      document.getElementById('cpJoinErr').textContent = '';
      joinModal.hidden = false;
    } else if (btn.dataset.leave) {
      if (!confirm(U.confirmLeave)) return;
      btn.disabled = true;
      rpc('carpool_leave', { p_trip_id: btn.dataset.leave, p_token: ME }).then(function () { toast(U.okLeft); load(); }).catch(function () { btn.disabled = false; });
    } else if (btn.dataset.del) {
      if (!confirm(U.confirmCancel)) return;
      btn.disabled = true;
      rpc('carpool_delete', { p_trip_id: btn.dataset.del, p_token: ME }).then(function () { toast(U.okDeleted); load(); }).catch(function () { btn.disabled = false; });
    }
  });

  document.getElementById('cpPostForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var errEl = document.getElementById('cpPostErr');
    var dest = document.getElementById('cpDest').value.trim();
    var dt = document.getElementById('cpDate').value;
    var tm = document.getElementById('cpTime').value || '07:00';
    var orig = document.getElementById('cpFrom').value.trim();
    var cost = parseInt(document.getElementById('cpCost').value, 10) || 0;
    var name = document.getElementById('cpName').value.trim();
    var zalo = document.getElementById('cpZalo').value.trim();
    var digits = zalo.replace(/\D/g, '');
    if (dest.length < 2 || !dt || dt < todayStr || !name || digits.length < 9 || digits.length > 15) {
      errEl.textContent = U.errPost; return;
    }
    errEl.textContent = '';
    rpc('carpool_create', {
      p_destination: dest, p_trip_date: dt, p_trip_time: tm, p_origin: orig,
      p_seats: SEATS, p_cost_k: Math.max(0, cost), p_owner_name: name, p_owner_zalo: zalo, p_token: ME
    }).then(function () {
      postModal.hidden = true;
      document.getElementById('cpPostForm').reset();
      dateEl.value = todayStr; SEATS = 3; seatsValEl.textContent = '3';
      toast(U.okPosted); load();
    }).catch(function () { errEl.textContent = U.errPost; });
  });

  document.getElementById('cpJoinForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var errEl = document.getElementById('cpJoinErr');
    var name = document.getElementById('cpJName').value.trim();
    var zalo = document.getElementById('cpJZalo').value.trim();
    var digits = zalo.replace(/\D/g, '');
    if (!name || digits.length < 9 || digits.length > 15) { errEl.textContent = U.errJoin; return; }
    errEl.textContent = '';
    rpc('carpool_join', { p_trip_id: JOIN_TRIP_ID, p_name: name, p_zalo: zalo, p_token: ME }).then(function () {
      joinModal.hidden = true;
      document.getElementById('cpJoinForm').reset();
      toast(U.okJoined); load();
    }).catch(function (er) {
      errEl.textContent = (er && String(er.message).indexOf('trip_full') !== -1) ? U.errFull : U.errJoin;
    });
  });

  load();
})();
</script>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, ALT, { title: t.title, description: t.desc, ogType: 'website' }, COVER, ld, than));
  }

  ['vi', 'en', 'zh'].forEach(buildPage);
  sitemap.push({ alt: ALT, pri: '0.96', img: abs(COVER), imgTitle: UI.vi.title });
};
