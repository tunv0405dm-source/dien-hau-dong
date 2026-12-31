/* Trilingual GPS Temple Finder & 5-Layer Travel Guide (pure JS, 0 external deps, local GPS only):
   - EN: /en/temples-near-me/
   - VI: /vi/den-phu-gan-day/
   - ZH: /zh/temples-near-me/ */
module.exports = function buildTemplesNearMe({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  const ROUTES = {
    en: '/en/temples-near-me/',
    vi: '/vi/den-phu-gan-day/',
    zh: '/zh/temples-near-me/'
  };
  const ALT = {
    en: DOM + ROUTES.en,
    vi: DOM + ROUTES.vi,
    zh: DOM + ROUTES.zh
  };
  const COVER = '/web/img/uploads/bai26-phu-tay-ho-cover.jpg';

  const CITY_KEYS = ['all', 'Hanoi', 'Ninh Binh', 'Nam Dinh', 'Hue', 'Da Nang', 'Ho Chi Minh City'];

  const CITY_LABELS = {
    en: { all: 'All Cities (12)', Hanoi: 'Hanoi (4)', 'Ninh Binh': 'Ninh Binh (2)', 'Nam Dinh': 'Nam Dinh (2)', Hue: 'Hue (1)', 'Da Nang': 'Da Nang (1)', 'Ho Chi Minh City': 'Ho Chi Minh City (2)' },
    vi: { all: 'Tất cả (12)', Hanoi: 'Hà Nội (4)', 'Ninh Binh': 'Ninh Bình (2)', 'Nam Dinh': 'Nam Định (2)', Hue: 'Huế (1)', 'Da Nang': 'Đà Nẵng (1)', 'Ho Chi Minh City': 'TP. Hồ Chí Minh (2)' },
    zh: { all: '全部城市 (12)', Hanoi: '河内 (4)', 'Ninh Binh': '宁平 (2)', 'Nam Dinh': '南定 (2)', Hue: '顺化 (1)', 'Da Nang': '岘港 (1)', 'Ho Chi Minh City': '胡志明市 (2)' }
  };

  const TEMPLES = [
    {
      id: 'phu-tay-ho',
      city: 'Hanoi',
      lat: 21.0586,
      lng: 105.8185,
      en: {
        name: 'Phủ Tây Hồ (West Lake Mother Goddess Palace)',
        address: '52 Đặng Thai Mai, Quảng An, Tây Hồ, Hanoi',
        palace: 'Heaven & Four Palaces (Holy Mother Liễu Hạnh)',
        hours: '05:00–19:00 daily (quieter 06:30–08:00 weekdays)',
        transit: '15–20 min from Old Quarter via Grab (~60,000–110,000 VND). Use posted cashless QR parking lots on Đặng Thai Mai.',
        culture: 'Beloved living lakeside shrine dedicated to Holy Mother Liễu Hạnh. Covered shoulders/knees, side-gate entry, remove shoes on prayer mats, no flash. Tourists never need to buy offerings; use official locked donation boxes only.',
        food: 'Bánh Tôm Hồ Tây (crispy shrimp cakes), Phở cuốn Ngũ Xã (fresh pho rolls), lakeside cafés along Xuân Diệu & Quảng An.',
        stay: 'Tây Hồ / Quảng An lakeside boutique hotels (calm, 15 min from Old Quarter) or Ba Đình district.',
        pair: 'Half-day: West Lake walk + Trấn Quốc Pagoda. Full-day: combine with Việt Phủ Thành Chương (Sóc Sơn).'
      },
      vi: {
        name: 'Phủ Tây Hồ (Thờ Thánh Mẫu Liễu Hạnh)',
        address: '52 Đặng Thai Mai, Quảng An, Tây Hồ, Hà Nội',
        palace: 'Tam Tòa Thánh Mẫu & Tứ Phủ (Thánh Mẫu Liễu Hạnh)',
        hours: '05:00–19:00 hằng ngày (vắng nhất 06:30–08:00 ngày thường)',
        transit: '15–20 phút từ Phố Cổ bằng Grab/taxi (~60.000–110.000đ). Gửi xe tại bãi QR niêm yết dọc Đặng Thai Mai.',
        culture: 'Ngôi phủ sống động bậc nhất Hà Nội. Mặc kín đáo (che vai, qua gối), đi cửa ngách, tháo giày trước chiếu lễ, không bật flash. Đi lễ gọn nhẹ hoa quả tươi, bỏ tiền giọt dầu đúng hòm công đức, tránh cò mời lễ.',
        food: 'Bánh tôm Hồ Tây ngay trên Đặng Thai Mai, Phở cuốn Ngũ Xã (cách 5–10 phút), cà phê ven hồ Xuân Diệu & Quảng An.',
        stay: 'Khách sạn boutique/căn hộ khu Tây Hồ – Quảng An yên tĩnh hoặc khu Ba Đình gần trung tâm.',
        pair: 'Nửa ngày: Phủ Tây Hồ + Chùa Trấn Quốc. Cả ngày: nối chuyến Sóc Sơn (Việt Phủ Thành Chương).'
      },
      zh: {
        name: '西湖府（Phủ Tây Hồ · 柳杏圣母殿）',
        address: '河内市西湖郡广安坊邓泰梅街52号',
        palace: '四府与三座圣母（柳杏圣母）',
        hours: '每日 05:00–19:00（工作日 06:30–08:00 最为清静）',
        transit: '从河内老城区打车/Grab约15–20分钟（约60,000–110,000越南盾），请使用官方明码扫码停车场。',
        culture: '河内最具生活气息的母道圣殿。着装遮肩过膝、走侧门、上毡脱鞋、禁开闪光灯。游客无需购买祭品，如需随喜请放入官方功德箱。',
        food: '西湖炸虾饼（Bánh Tôm Hồ Tây）、五社卷粉（Phở cuốn Ngũ Xã）及春耀街沿湖咖啡馆。',
        stay: '西湖广安精品酒店（安静舒适）或巴亭郡。',
        pair: '半日游：西湖散步+镇国寺；一日游：衔接朔山越府成章古建园。'
      }
    },
    {
      id: 'den-dau-dong',
      city: 'Hanoi',
      lat: 21.0315,
      lng: 105.8482,
      en: {
        name: 'Đền Dâu & Đền Bà Đá (Old Quarter Shrines)',
        address: '21 Hàng Quạt / 3 Nhà Thờ area, Hoàn Kiếm, Hanoi',
        palace: 'Four Palaces & Indigenous Mother Goddess Altars',
        hours: '06:30–18:00 daily',
        transit: '5–10 min walk from Hoàn Kiếm Lake or St. Joseph’s Cathedral. Fully walkable.',
        culture: 'Compact urban shrines tucked in historic guild streets. Modest casual dress, quiet voice, ask before filming active Hầu Đồng ceremonies.',
        food: 'Bún chả Hàng Quạt, Chả cá Thăng Long, Egg coffee (Cà phê Giảng / Đinh), Xôi Yến.',
        stay: 'Hoàn Kiếm / Old Quarter boutique hotels — most walkable base in Hanoi.',
        pair: 'Morning loop: Hoàn Kiếm Lake → St. Joseph’s Cathedral → Đền Bà Đá → Phủ Tây Hồ.'
      },
      vi: {
        name: 'Đền Dâu & Đền Bà Đá (Khu Phố Cổ)',
        address: '21 Hàng Quạt / 3 Nhà Thờ, Hoàn Kiếm, Hà Nội',
        palace: 'Hệ thống Tứ Phủ & Ban thờ Mẫu cổ truyền giữa phố thị',
        hours: '06:30–18:00 hằng ngày',
        transit: 'Đi bộ 5–10 phút từ Hồ Gươm hoặc Nhà Thờ Lớn, không cần bắt xe.',
        culture: 'Không gian thờ tự gần gũi nằm gọn trong phố nghề cổ. Ăn mặc gọn gàng, nói khẽ, xin phép trước khi quay chụp nếu đang có vấn hầu.',
        food: 'Bún chả Hàng Quạt, Chả cá Thăng Long, Cà phê trứng Giảng / Đinh, Xôi Yến.',
        stay: 'Khách sạn khu Hoàn Kiếm / Phố Cổ, tiện đi bộ toàn bộ điểm trung tâm.',
        pair: 'Vòng sáng: Hồ Gươm → Nhà Thờ Lớn → Đền Bà Đá → chiều ghé Phủ Tây Hồ.'
      },
      zh: {
        name: '桑庙与石婆庙（河内老城区）',
        address: '河内市还剑郡行扇街21号 / 教堂街3号周边',
        palace: '四府与民间母道供坛',
        hours: '每日 06:30–18:00',
        transit: '从还剑湖或河内大教堂步行5–10分钟即可到达。',
        culture: '隐匿于古街行会中的精致庙宇。着装整洁、轻声细语，若遇上童仪式请先征得同意再拍摄。',
        food: '行扇街烤肉米线、升龙鱼饼、鸡蛋咖啡（Giảng/Đinh）与阿燕糯米饭。',
        stay: '还剑湖/老城区精品酒店，出行最便利。',
        pair: '晨间漫步：还剑湖 → 大教堂 → 石婆庙 → 西湖府。'
      }
    },
    {
      id: 'den-quan-thanh',
      city: 'Hanoi',
      lat: 21.0431,
      lng: 105.8364,
      en: {
        name: 'Đền Quán Thánh (Four Guardian Temples)',
        address: 'Thanh Niên Street, Quán Thánh, Ba Đình, Hanoi',
        palace: 'Huyền Thiên Trấn Vũ (with local Mother altars)',
        hours: '08:00–17:00 daily (ref. entry ~10,000 VND)',
        transit: '10–15 min from Old Quarter via Grab (~40,000–70,000 VND), south edge of West Lake.',
        culture: 'Historic bronze statue cast in 1677. Buy the small official ticket right at the gate counter; respectful attire required.',
        food: 'Bánh cuốn Thanh Trì on Quán Thánh, Kem Hồ Tây, Ngũ Xã Phở cuốn (8 min walk).',
        stay: 'Ba Đình / Trúc Bạch lakeside hotels between Old Quarter and West Lake.',
        pair: 'Half-day: Ho Chi Minh Mausoleum → Đền Quán Thánh → Trấn Quốc Pagoda → Phủ Tây Hồ.'
      },
      vi: {
        name: 'Đền Quán Thánh (Thăng Long Tứ Trấn)',
        address: 'Đường Thanh Niên, Quán Thánh, Ba Đình, Hà Nội',
        palace: 'Huyền Thiên Trấn Vũ (có ban thờ Mẫu phối tự)',
        hours: '08:00–17:00 hằng ngày (vé tham khảo ~10.000đ)',
        transit: '10–15 phút từ Phố Cổ bằng Grab (~40.000–70.000đ), ngay đầu đường Thanh Niên.',
        culture: 'Một trong Thăng Long Tứ Trấn nổi tiếng với tượng đồng đúc năm 1677. Mua vé trực tiếp tại quầy cổng chính, giữ trang phục lịch sự.',
        food: 'Bánh cuốn Quán Thánh, kem Hồ Tây, đi bộ 8 phút sang đảo Ngũ Xã ăn phở cuốn & phở chiên phồng.',
        stay: 'Khu Ba Đình / hồ Trúc Bạch yên tĩnh giữa Phố Cổ và Hồ Tây.',
        pair: 'Nửa ngày: Lăng Bác → Đền Quán Thánh → Chùa Trấn Quốc → Phủ Tây Hồ.'
      },
      zh: {
        name: '真武观（升龙四镇古庙）',
        address: '河内市巴亭郡青年路',
        palace: '玄天镇武与配祀圣母坛',
        hours: '每日 08:00–17:00（参考门票约10,000越南盾）',
        transit: '从老城区打车10–15分钟，位于西湖南岸青年路起点。',
        culture: '供奉1677年铸造的巨型铜像。请在正门官方窗口购票，注意着装端庄。',
        food: '观圣街蒸粉卷、西湖冰淇淋、步行8分钟至五社岛品尝卷粉。',
        stay: '巴亭郡/竹帛湖畔酒店，清静且交通便利。',
        pair: '半日游：胡志明陵 → 真武观 → 镇国寺 → 西湖府。'
      }
    },
    {
      id: 'soc-son-cluster',
      city: 'Hanoi',
      lat: 21.2584,
      lng: 105.8056,
      en: {
        name: 'Sóc Sơn Heritage Cluster (Hiền Ninh Commune)',
        address: 'Hiền Ninh Commune, Sóc Sơn, Hanoi (near Nội Bài Airport)',
        palace: 'Đạo Mẫu Museum & Việt Phủ Thành Chương',
        hours: 'Việt Phủ Thành Chương: 09:00–17:00 (~150,000 VND). Đạo Mẫu Museum (Xuân Hinh): NOT yet open for general walk-in tourism as of late 2026 / early 2027.',
        transit: '45–60 min from central Hanoi via Nhật Tân Bridge (private car 900,000–1,400,000 VND round trip). 15–20 min from airport.',
        culture: 'Honest note: Xuân Hinh’s Đạo Mẫu Museum is still finalizing public curation; anchor your visit at Việt Phủ Thành Chương in the exact same commune for northern timber architecture and stone art.',
        food: 'Sóc Sơn mountain chicken, seasonal greens, bamboo-tube rice (cơm lam), countryside tea.',
        stay: 'Central Hanoi (West Lake/Old Quarter) or pine-hill eco-resorts in Sóc Sơn near Nội Bài.',
        pair: 'Full-day classic: sunrise Phủ Tây Hồ → Việt Phủ Thành Chương → optional Sóc Temple.'
      },
      vi: {
        name: 'Cụm Di Sản Hiền Ninh, Sóc Sơn',
        address: 'Xã Hiền Ninh, Sóc Sơn, Hà Nội (gần sân bay Nội Bài)',
        palace: 'Không gian Bảo tàng Đạo Mẫu & Việt Phủ Thành Chương',
        hours: 'Việt Phủ Thành Chương: 09:00–17:00 (~150.000đ). Bảo tàng Đạo Mẫu (Xuân Hinh): CHƯA mở cửa bán vé đại trà tính đến cuối 2026 / đầu 2027.',
        transit: '45–60 phút từ trung tâm qua cầu Nhật Tân (xe riêng khứ hồi ~900.000–1.400.000đ). Cách Nội Bài 15–20 phút.',
        culture: 'Đính chính thực tế: Bảo tàng Đạo Mẫu Xuân Hinh chưa đón khách lẻ tự do đại trà; du khách nên lấy Việt Phủ Thành Chương cùng xã Hiền Ninh làm điểm chính xem kiến trúc cổ Bắc Bộ.',
        food: 'Gà đồi Sóc Sơn, rau rừng theo mùa, cơm lam và quán trà đồng quê dọc đường Hiền Ninh.',
        stay: 'Quay về trung tâm Hà Nội hoặc nghỉ resort/homestay đồi thông Sóc Sơn gần sân bay.',
        pair: 'Cả ngày: sáng sớm Phủ Tây Hồ → trưa Sóc Sơn → chiều Việt Phủ Thành Chương → Đền Sóc.'
      },
      zh: {
        name: '朔山贤宁遗产群（近内排机场）',
        address: '河内市朔山县贤宁社',
        palace: '母道博物馆（外观背景）与越府成章古建园',
        hours: '越府成章：每日 09:00–17:00（约150,000越南盾）。春兴母道博物馆：截至2026年底/2027年初尚未对散客常规开放售票。',
        transit: '经日新桥车程45–60分钟（往返包车约90万–140万盾），距内排机场仅15–20分钟。',
        culture: '实地提醒：春兴母道博物馆尚未常规开放，建议将同社的越府成章作为下午核心参观站，欣赏越北传统木构建筑。',
        food: '朔山散养山鸡、时令山菜、竹筒饭与乡间茶室。',
        stay: '返回河内市区或入住朔山松林生态度假村。',
        pair: '经典一日：晨游西湖府 → 越府成章 → 可选顺访朔庙。'
      }
    },
    {
      id: 'den-doi-ngang',
      city: 'Ninh Binh',
      lat: 20.1489,
      lng: 105.9102,
      en: {
        name: 'Đền Đồi Ngang & Đền Dâu (Tam Điệp Foothills)',
        address: 'Tam Điệp, Ninh Bình (QL1A southern gateway)',
        palace: 'Mother Goddess of the Mountains (Mẫu Thượng Ngàn)',
        hours: '06:00–18:00 daily',
        transit: '25–30 min south of Ninh Bình City / Tam Cốc by Grab or taxi (~180,000–250,000 VND).',
        culture: 'Peaceful hillside sanctuary honoring the Mountain Palace. Sturdy shoes for stone steps, simple fruit offerings, agree on rural taxi return fares upfront.',
        food: 'Ninh Bình specialties back in Tam Cốc/city: Dê núi (mountain goat), Cơm cháy (crispy rice), Miến lươn (eel vermicelli).',
        stay: 'Tam Cốc or Tràng An karst-view eco-lodges and homestays.',
        pair: 'Combine with Đền Sòng Sơn (Thanh Hóa, 25 min south) or Tràng An boat tour.'
      },
      vi: {
        name: 'Đền Đồi Ngang & Đền Dâu (Tam Điệp)',
        address: 'TP. Tam Điệp, Ninh Bình (cửa ngõ QL1A)',
        palace: 'Mẫu Thượng Ngàn (Nhạc Phủ) & các ban Tứ Phủ',
        hours: '06:00–18:00 hằng ngày',
        transit: '25–30 phút từ trung tâm Ninh Bình / Tam Cốc (~180.000–250.000đ taxi/Grab).',
        culture: 'Đền tựa sườn đồi thoáng mát, nên đi giày bám tốt và mặc kín đáo. Nên hẹn trước giá taxi khứ hồi khi đi vùng ven.',
        food: 'Đặc sản Ninh Bình về hướng Tam Cốc/thành phố: Dê núi, cơm cháy, miến lươn.',
        stay: 'Homestay / eco-lodge khu Tam Cốc – Tràng An view núi đá vôi.',
        pair: 'Kết hợp Đền Sòng Sơn (Thanh Hóa, cách 25 phút về phía Nam) hoặc đi thuyền Tràng An.'
      },
      zh: {
        name: '横坡庙与桑庙（宁平三叠山麓）',
        address: '宁平省三叠市（1A国道沿线）',
        palace: '上千圣母（山林岳府）',
        hours: '每日 06:00–18:00',
        transit: '距宁平市区/三谷约25–30分钟车程（约180,000–250,000越南盾）。',
        culture: '依山而建的清幽圣殿，建议穿防滑鞋，往返农村区域提前确认车费。',
        food: '宁平山羊肉（Dê núi）、锅巴脆米（Cơm cháy）、鳝鱼粉丝。',
        stay: '三谷或长安喀斯特地貌生态民宿。',
        pair: '顺路衔接清化松山庙（向南25分钟）或长安游船。'
      }
    },
    {
      id: 'den-thai-vi',
      city: 'Ninh Binh',
      lat: 20.2236,
      lng: 105.9367,
      en: {
        name: 'Đền Thái Vi (Tam Cốc Valley Temple)',
        address: 'Văn Lâm Village, Ninh Hải, Hoa Lư, Ninh Bình',
        palace: 'Trần Dynasty Heritage (parallel Trần Triều tradition)',
        hours: '07:00–17:30 daily',
        transit: '10 min by bicycle or scooter from Tam Cốc pier through flat rice paddies.',
        culture: 'Historic stone-and-timber temple dedicated to the Trần kings. Quiet village rhythm; no drones without permission.',
        food: 'Tam Cốc village cafés, crispy rice, mountain goat, riverside vegetarian lunches.',
        stay: 'Tam Cốc boutique bungalows or Tràng An garden resorts.',
        pair: 'Morning bike: Tam Cốc → Đền Thái Vi → Bích Động Pagoda → Tràng An.'
      },
      vi: {
        name: 'Đền Thái Vi (Thung lũng Tam Cốc)',
        address: 'Thôn Văn Lâm, Ninh Hải, Hoa Lư, Ninh Bình',
        palace: 'Di tích nhà Trần (nhánh tín ngưỡng Trần Triều song hành)',
        hours: '07:00–17:30 hằng ngày',
        transit: '10 phút đạp xe hoặc chạy xe máy từ bến thuyền Tam Cốc, đường bằng phẳng rất đẹp.',
        culture: 'Kiến trúc đá và gỗ cổ kính giữa cánh đồng lúa Tam Cốc. Không gian yên tĩnh, không tự ý bay flycam.',
        food: 'Cơm cháy dê núi, bún miến địa phương và quán ăn chay/cà phê dọc bến Tam Cốc.',
        stay: 'Bungalow khu Tam Cốc hoặc resort sân vườn Tràng An.',
        pair: 'Đạp xe buổi sáng: Tam Cốc → Đền Thái Vi → Chùa Bích Động → chiều đi Tràng An.'
      },
      zh: {
        name: '泰微庙（三谷山谷古庙）',
        address: '宁平省华闾县宁海社文林村',
        palace: '陈朝历史祀典（与母道陈朝支脉相通）',
        hours: '每日 07:00–17:30',
        transit: '从三谷码头骑自行车或摩托车10分钟，沿途稻田与喀斯特峰林绝美。',
        culture: '静谧石木古庙，请保持轻声并勿擅自放飞无人机。',
        food: '三谷村咖啡馆、宁平锅巴、山羊肉与河畔素食午餐。',
        stay: '三谷精品民宿或长安花园度假村。',
        pair: '晨间骑行：三谷 → 泰微庙 → 碧洞古寺 → 长安泛舟。'
      }
    },
    {
      id: 'phu-day',
      city: 'Nam Dinh',
      lat: 20.3694,
      lng: 106.0695,
      en: {
        name: 'Phủ Dầy Sanctuary (Tiên Hương & Vân Cát)',
        address: 'Kim Thái Commune, Vụ Bản, Nam Định',
        palace: 'Spiritual Homeland of Holy Mother Liễu Hạnh (Center of Đạo Mẫu)',
        hours: '05:30–19:00 daily (main festival: Lunar March 1–10)',
        transit: '20–25 min west of Nam Định City by taxi/Grab (~180,000–250,000 VND); ~1.5–2 hrs from Hanoi.',
        culture: 'Core pilgrimage complex uniting Tiên Hương, Vân Cát, and Mother Liễu Hạnh’s tomb. Modest dress, side-gate entry, skip aggressive offering touts.',
        food: 'In Nam Định City: authentic Phở bò Nam Định, Bánh cuốn làng Kênh, Xôi xíu.',
        stay: 'Central Nam Định City hotels or overnight in Ninh Bình (30–35 min away).',
        pair: 'Full day: Phủ Tiên Hương → Lăng Chúa Liễu → Phủ Vân Cát → Đền Trần Nam Định.'
      },
      vi: {
        name: 'Quần Thể Phủ Dầy (Tiên Hương & Vân Cát)',
        address: 'Xã Kim Thái, Vụ Bản, Nam Định',
        palace: 'Thánh địa Mẫu Liễu Hạnh (Trung tâm Đạo Mẫu Việt Nam)',
        hours: '05:30–19:00 hằng ngày (chính hội mồng 1–10 tháng Ba ÂL)',
        transit: '20–25 phút từ TP. Nam Định (~180.000–250.000đ); 1,5–2 giờ từ Hà Nội qua cao tốc/tàu hỏa.',
        culture: 'Quần thể gốc gồm Phủ Tiên Hương, Phủ Vân Cát và Lăng Chúa Liễu. Mặc kín đáo, đi cửa ngách, mua lễ ở hàng niêm yết giá rõ ràng.',
        food: 'Về TP. Nam Định thưởng thức Phở bò Nam Định gia truyền, Bánh cuốn làng Kênh, Xôi xíu.',
        stay: 'Khách sạn trung tâm TP. Nam Định hoặc kết hợp nghỉ đêm tại Ninh Bình (chỉ cách 30–35 phút).',
        pair: 'Trọn ngày: Phủ Tiên Hương → Lăng Chúa Liễu → Phủ Vân Cát → Đền Trần Nam Định.'
      },
      zh: {
        name: '府曳圣殿建筑群（仙乡府与云葛府）',
        address: '南定省务本县金泰社',
        palace: '柳杏圣母祖庭（越南母道核心圣地）',
        hours: '每日 05:30–19:00（盛大庙会：农历三月初一至初十）',
        transit: '距南定市区约20–25分钟车程，距河内约1.5–2小时（高速/火车）。',
        culture: '越南母道最重要的朝圣地。请端庄着装、走侧门，婉拒门口高价推销香火者。',
        food: '南定市区地道牛肉河粉（Phở bò Nam Định）、京村蒸粉卷、叉烧糯米饭（Xôi xíu）。',
        stay: '南定市中心酒店或驱车30–35分钟入住宁平。',
        pair: '一日精华：仙乡府 → 圣母陵 → 云葛府 → 南定陈庙。'
      }
    },
    {
      id: 'den-tran-nam-dinh',
      city: 'Nam Dinh',
      lat: 20.4614,
      lng: 106.1628,
      en: {
        name: 'Đền Trần Nam Định (Trần Dynasty Complex)',
        address: 'Tức Mặc, Lộc Vượng, Nam Định City',
        palace: 'Saint Trần Hưng Đạo & Trần Kings (Trần Triều branch)',
        hours: '06:00–18:00 daily (peak Lunar Jan 14–15)',
        transit: '10–15 min from Nam Định station by Grab/taxi (~50,000–80,000 VND).',
        culture: 'Grand 13th-century royal complex honoring General Trần Hưng Đạo. Calm and photogenic outside Tết; no flash inside altars.',
        food: 'Phở bò Gia Truyền on Trần Hưng Đạo street, Bánh gai Bà Thi take-home cake.',
        stay: 'Nam Định City center near Vị Hoàng Lake.',
        pair: 'Pair with Phủ Dầy (25 min southwest) for a complete Red River Delta heritage loop.'
      },
      vi: {
        name: 'Đền Trần Nam Định',
        address: 'Tức Mặc, Lộc Vượng, TP. Nam Định',
        palace: 'Đức Thánh Trần Hưng Đạo & các vị Vua Trần (Trần Triều)',
        hours: '06:00–18:00 hằng ngày (đông nhất đêm 14 rạng Rằm tháng Giêng)',
        transit: '10–15 phút từ ga Nam Định bằng taxi/Grab (~50.000–80.000đ).',
        culture: 'Quần thể bề thế tưởng niệm hào khí Đông A. Ngày thường rất thoáng đãng, không bật flash trong chính điện.',
        food: 'Phở bò gia truyền phố Trần Hưng Đạo / Bắc Ninh, bánh gai Bà Thi mua làm quà.',
        stay: 'Khách sạn trung tâm Nam Định quanh hồ Vị Hoàng.',
        pair: 'Kết hợp gọn với Phủ Dầy (25 phút Tây Nam) thành tuyến di sản sông Hồng.'
      },
      zh: {
        name: '南定陈庙（陈朝王庙建筑群）',
        address: '南定市禄旺坊即墨',
        palace: '陈兴道圣祖与陈朝诸王',
        hours: '每日 06:00–18:00（正月十四至十五庙会最盛）',
        transit: '距南定火车站10–15分钟车程（约50,000–80,000盾）。',
        culture: '纪念13世纪陈朝抗蒙名将的宏伟古庙，平日极为清静，殿内禁闪光灯。',
        food: '传统牛肉河粉与Bà Thi黑米糕（推荐伴手礼）。',
        stay: '南定市中心渭皇湖周边酒店。',
        pair: '与府曳圣殿（西南25分钟）串联成红河三角洲一日文化线。'
      }
    },
    {
      id: 'dien-hon-chen',
      city: 'Hue',
      lat: 16.4054,
      lng: 107.5525,
      en: {
        name: 'Điện Hòn Chén (Perfume River Shrine)',
        address: 'Hải Cát, Hương Trà, Huế (Perfume River bank)',
        palace: 'Thiên Y A Na & Holy Mother Liễu Hạnh',
        hours: '07:00–17:00 daily (ref. ticket ~50,000 VND; festival Lunar March & July)',
        transit: '20–25 min dragon boat from Tòa Khâm pier or 20 min GrabCar to hillside road.',
        culture: 'Dramatic cliffside sanctuary blending Nguyễn imperial architecture and Central Mother Goddess traditions. Confirm round-trip boat price before boarding.',
        food: 'Central Huế: Bún bò Huế, Bánh bèo – nậm – lọc, Cơm hến, Huế chè sweet soups.',
        stay: 'South bank of Perfume River (Lê Lợi / Chu Văn An area).',
        pair: 'Half-day river route: Thiên Mụ Pagoda → Điện Hòn Chén → Minh Mạng Tomb.'
      },
      vi: {
        name: 'Điện Hòn Chén (Sông Hương, Huế)',
        address: 'Hải Cát, Hương Trà, Huế',
        palace: 'Thánh Mẫu Thiên Y A Na & Mẫu Liễu Hạnh (Đạo Mẫu miền Trung)',
        hours: '07:00–17:00 hằng ngày (vé tham khảo ~50.000đ; vía tháng Ba & tháng Bảy ÂL)',
        transit: '20–25 phút thuyền rồng từ bến Tòa Khâm hoặc 20 phút Grab đường bộ lên sườn núi Ngọc Trản.',
        culture: 'Kiến trúc cung đình hòa quyện tín ngưỡng thờ Mẫu trên vách núi bên sông Hương. Thỏa thuận rõ giá thuyền khứ hồi trước khi lên.',
        food: 'Bún bò Huế, bánh bèo – nậm – lọc, cơm hến, chè Huế ở khu trung tâm.',
        stay: 'Bờ Nam sông Hương (đường Lê Lợi / Chu Văn An) tiện bến thuyền và ăn uống.',
        pair: 'Tuyến sông nửa ngày: Chùa Thiên Mụ → Điện Hòn Chén → Lăng Minh Mạng.'
      },
      zh: {
        name: '玉盏殿（顺化香江畔母神圣殿）',
        address: '顺化市香茶县海葛社（香江畔）',
        palace: '天依阿那圣母与柳杏圣母（越中母道）',
        hours: '每日 07:00–17:00（参考门票约50,000越南盾）',
        transit: '从座钦码头乘龙船20–25分钟，或打车20分钟至山坡入口。',
        culture: '耸立于香江悬崖上的宫廷风古殿，登船前请先确认往返船资。',
        food: '顺化牛肉粉、蒸米糕（bánh bèo/nậm/lọc）、蚬饭与顺化甜汤。',
        stay: '香江南岸（黎利街/朱文安街周边）。',
        pair: '半日水路：天姥寺 → 玉盏殿 → 明命皇陵。'
      }
    },
    {
      id: 'ba-na-ngu-hanh-son',
      city: 'Da Nang',
      lat: 16.0036,
      lng: 108.2627,
      en: {
        name: 'Ngũ Hành Sơn Cave Shrines (Marble Mountains)',
        address: '81 Huyền Trân Công Chúa, Ngũ Hành Sơn, Da Nang',
        palace: 'Syncretic Buddhist & Mother Goddess Cave Altars',
        hours: '07:00–17:30 daily (ref. entry ~40,000 VND + optional lift ~15,000 VND)',
        transit: '15–20 min from Mỹ Khê Beach or downtown via Grab (~90,000–150,000 VND).',
        culture: 'Limestone cave shrines housing revered Mother Goddess altars. Gripping shoes recommended for damp marble steps.',
        food: 'Mì Quảng, Bánh tráng cuốn thịt heo, fresh seafood along Mỹ Khê beach.',
        stay: 'Mỹ Khê Beachfront or Hải Châu riverfront near Dragon Bridge.',
        pair: 'Combine cleanly with Hội An Ancient Town (25 min south).'
      },
      vi: {
        name: 'Động Thờ Mẫu tại Ngũ Hành Sơn',
        address: '81 Huyền Trân Công Chúa, Ngũ Hành Sơn, Đà Nẵng',
        palace: 'Ban thờ Phật giáo hòa quyện Tín ngưỡng Thờ Mẫu trong hang đá',
        hours: '07:00–17:30 hằng ngày (vé tham khảo ~40.000đ + thang máy tùy chọn ~15.000đ)',
        transit: '15–20 phút từ biển Mỹ Khê hoặc trung tâm Đà Nẵng (~90.000–150.000đ Grab).',
        culture: 'Các hang động đá vôi linh thiêng có ban thờ Mẫu được người miền Trung tôn kính. Nên đi giày bám tốt vì bậc đá có thể ẩm.',
        food: 'Mì Quảng, bánh tráng cuốn thịt heo, hải sản tươi dọc Võ Nguyên Giáp / Mỹ Khê.',
        stay: 'Khu biển Mỹ Khê hoặc trung tâm Hải Châu gần cầu Rồng.',
        pair: 'Kết hợp gọn chuyến phố cổ Hội An (chỉ cách 25 phút về phía Nam).'
      },
      zh: {
        name: '五行山石窟供坛（岘港）',
        address: '岘港市五行山郡玄珍公主街81号',
        palace: '佛教与本土母神融合石窟供坛',
        hours: '每日 07:00–17:30（参考门票40,000盾，电梯15,000盾）',
        transit: '距美溪海滩或市区打车15–20分钟（约90,000–150,000盾）。',
        culture: '石阶略潮湿，建议穿防滑运动鞋与端庄服饰。',
        food: '广南面（Mì Quảng）、猪肉米纸卷及美溪海边海鲜。',
        stay: '美溪海滩一线或龙桥附近海州区。',
        pair: '顺路南下25分钟衔接会安古镇。'
      }
    },
    {
      id: 'den-tran-hung-dao-hcmc',
      city: 'Ho Chi Minh City',
      lat: 10.7894,
      lng: 106.6908,
      en: {
        name: 'Đền Thờ Đức Thánh Trần (District 1)',
        address: '36 Võ Thị Sáu, Tân Định, District 1, HCMC',
        palace: 'Saint Trần Hưng Đạo & Tứ Phủ Mother Goddess Side Altars',
        hours: '06:00–19:00 daily',
        transit: '10 min from Bến Thành Market by Grab (~30,000–55,000 VND).',
        culture: 'Welcoming free-entry temple honoring General Trần Hưng Đạo alongside Mother Goddess altars. Keep shoulders/knees covered and phones silent.',
        food: 'Tân Định Market food stalls, Bánh xèo 46A Đinh Công Tráng, Chè Mỹ, specialty cafés.',
        stay: 'District 1 (Tân Định / Đa Kao or Bến Thành).',
        pair: 'Walkable loop: Tân Định Pink Church → Đền Thờ Đức Thánh Trần → Jade Emperor Pagoda.'
      },
      vi: {
        name: 'Đền Thờ Đức Thánh Trần Hưng Đạo (Quận 1)',
        address: '36 Võ Thị Sáu, Tân Định, Quận 1, TP.HCM',
        palace: 'Đức Thánh Trần & Ban thờ Mẫu Tứ Phủ',
        hours: '06:00–19:00 hằng ngày',
        transit: '10 phút từ chợ Bến Thành bằng Grab (~30.000–55.000đ).',
        culture: 'Ngôi đền trang nghiêm giữa trung tâm Sài Gòn, miễn phí vào cửa. Ăn mặc lịch sự, giữ yên lặng.',
        food: 'Chợ Tân Định, bánh xèo 46A Đinh Công Tráng, chè Mỹ và loạt quán cà phê quanh Võ Thị Sáu.',
        stay: 'Quận 1 (phường Tân Định / Đa Kao nhiều cây xanh hoặc gần Bến Thành).',
        pair: 'Đi bộ sáng: Nhà thờ Tân Định → Đền Đức Thánh Trần → Chùa Ngọc Hoàng (10 phút).'
      },
      zh: {
        name: '陈兴道圣庙（胡志明市第一郡）',
        address: '胡志明市第一郡新定坊武氏六街36号',
        palace: '陈兴道圣祖与四府母神偏坛',
        hours: '每日 06:00–19:00',
        transit: '从滨城市场打车10分钟（约30,000–55,000越南盾）。',
        culture: '免费开放的庄严古庙，请着装遮肩过膝并调静音。',
        food: '新定市场美食、46A煎饼（Bánh xèo）、甜品及特色咖啡馆。',
        stay: '第一郡新定/多高或滨城周边。',
        pair: '步行环线：粉红教堂 → 陈兴道圣庙 → 玉皇殿。'
      }
    },
    {
      id: 'mieu-ba-chua-xu-hcmc',
      city: 'Ho Chi Minh City',
      lat: 10.7921,
      lng: 106.6982,
      en: {
        name: 'Jade Emperor Pagoda / Phước Hải Tự',
        address: '73 Mai Thị Lựu, Đa Kao, District 1, HCMC',
        palace: 'Jade Emperor, Kim Hoa Thánh Mẫu & Goddess Altars',
        hours: '07:00–18:00 daily',
        transit: '10–15 min from Bến Thành Market by Grab (~35,000–60,000 VND).',
        culture: 'Crimson-brick sanctuary honoring Kim Hoa Thánh Mẫu alongside Taoist deities. Modest dress, no flash; ignore aggressive incense sellers outside.',
        food: 'Phở Hòa Pasteur, Cơm tấm Sài Gòn, specialty cafés along Điện Biên Phủ.',
        stay: 'District 1 (Đa Kao) or quieter Thảo Điền across the river.',
        pair: 'Pair with Đền Đức Thánh Trần (10 min walk) + Independence Palace.'
      },
      vi: {
        name: 'Chùa Ngọc Hoàng (Phước Hải Tự)',
        address: '73 Mai Thị Lựu, Đa Kao, Quận 1, TP.HCM',
        palace: 'Ngọc Hoàng Thượng Đế & Ban Kim Hoa Thánh Mẫu',
        hours: '07:00–18:00 hằng ngày',
        transit: '10–15 phút từ chợ Bến Thành bằng Grab (~35.000–60.000đ).',
        culture: 'Ngôi tự gạch đỏ nổi tiếng với điện thờ Kim Hoa Thánh Mẫu. Đi đứng khẽ, không bật flash, bỏ qua lời chèo kéo mua nhang ngoài cổng.',
        food: 'Phở Hòa Pasteur, cơm tấm Sài Gòn, cà phê khu Điện Biên Phủ.',
        stay: 'Quận 1 (Đa Kao) hoặc Thảo Điền yên tĩnh bên kia sông.',
        pair: 'Kết hợp đi bộ sang Đền Đức Thánh Trần + Dinh Độc Lập.'
      },
      zh: {
        name: '玉皇殿（福海寺 · 金花圣母）',
        address: '胡志明市第一郡多高坊梅氏榴街73号',
        palace: '玉皇大帝与金花圣母侧殿',
        hours: '每日 07:00–18:00',
        transit: '从滨城市场打车10–15分钟（约35,000–60,000盾）。',
        culture: '红砖古殿，室内禁闪光灯，婉拒门外高价香火推销。',
        food: '巴斯德街河粉、西贡碎米饭与奠边府街咖啡馆。',
        stay: '第一郡多高坊或河对岸清静草田区。',
        pair: '步行10分钟串联陈兴道圣庙与统一宫。'
      }
    }
  ];

  const UI = {
    en: {
      title: 'Đạo Mẫu Temples Near Me in Vietnam (GPS Finder & Full Travel Guide)',
      desc: 'Find Đạo Mẫu (Mother Goddess) temples near you across Hanoi, Ninh Binh, Nam Dinh, Hue, Da Nang & Ho Chi Minh City. One-tap GPS distance & Google Maps, Grab tips, etiquette, local food, where to stay, and half-day itineraries.',
      h1: 'Đạo Mẫu Temples Near Me in Vietnam',
      lead: 'Tap GPS below to sort 12 major sanctuaries across 6 cities by live distance — complete with directions & Google Maps, worship etiquette, nearby local food, where to stay, and half-day itineraries. Zero tracking: your GPS stays strictly in your browser.',
      gpsBtn: '📍 Find Nearest Temple (GPS)',
      gpsAgain: '📍 Re-check Nearest (GPS)',
      locating: 'Locating...',
      searchPh: 'Search temple, city, local food (e.g. pho, Hue, West Lake)...',
      statusDefault: 'Showing all 12 curated Đạo Mẫu & heritage temples across Vietnam.',
      mapsBtn: 'Open Maps ↗',
      lA: 'a) Location & Getting There',
      hoursLbl: 'Hours:',
      lB: 'b) Culture, Worship & Etiquette',
      palaceLbl: 'Dedicated to:',
      lC: 'c) Local Food Nearby',
      lD: 'd) Where to Stay',
      lE: 'e) Pair With Nearby Sights',
      empty: 'No matching temples found. Clear your search or choose All Cities.',
      deeperTitle: 'Go Deeper Into Đạo Mẫu Culture & Travel',
      faqTitle: 'Frequently Asked Questions',
      kmAway: 'km away',
      mAway: 'm away',
      faqs: [
        { q: 'How do I find the nearest Đạo Mẫu temple in Vietnam?', a: 'Tap "Find Nearest Temple (GPS)" to sort all 12 curated shrines by live distance from your device, or filter by city. Coordinates stay strictly inside your browser.' },
        { q: 'What should foreign tourists wear when visiting a Đạo Mẫu shrine?', a: 'Modest clothes covering shoulders and knees, remove shoes on prayer mats, enter via side gates, and silence your phone.' },
        { q: 'Is the Đạo Mẫu Museum in Sóc Sơn (Xuân Hinh) open to walk-in tourists?', a: 'Not yet as of late 2026 / early 2027. Visit Việt Phủ Thành Chương in the exact same Hiền Ninh Commune (open daily 09:00–17:00) for guaranteed afternoon access.' }
      ]
    },
    vi: {
      title: 'Tìm Đền Phủ Đạo Mẫu Gần Đây (Định Vị GPS & Cẩm Nang 5 Lớp)',
      desc: 'Tìm đền phủ Đạo Mẫu gần bạn nhất tại Hà Nội, Ninh Bình, Nam Định, Huế, Đà Nẵng & TP.HCM bằng GPS trình duyệt. Đủ 5 lớp: chỉ đường Google Maps, lễ nghi, ăn uống bản địa, lưu trú và lịch trình kết hợp.',
      h1: 'Tìm Đền Phủ Đạo Mẫu Gần Đây (GPS)',
      lead: 'Bấm nút GPS để sắp xếp 12 đền phủ Đạo Mẫu & di tích tiêu biểu tại 6 thành phố theo khoảng cách thực tế — trọn vẹn 5 lớp: đi lại & Google Maps, văn hóa cúng bái, ăn uống quanh đền, ngủ nghỉ và điểm tham quan kết hợp. Tọa độ chỉ xử lý cục bộ trên máy bạn.',
      gpsBtn: '📍 Tìm đền phủ gần tôi (GPS)',
      gpsAgain: '📍 Định vị lại (GPS)',
      locating: 'Đang định vị...',
      searchPh: 'Tìm tên đền, thành phố, món ăn (VD: phở, Huế, Hồ Tây)...',
      statusDefault: 'Đang hiển thị 12 đền phủ Đạo Mẫu & di tích tiêu biểu toàn quốc.',
      mapsBtn: 'Mở Google Maps ↗',
      lA: 'a) Vị trí & Đi lại',
      hoursLbl: 'Giờ mở cửa:',
      lB: 'b) Văn hóa, Lễ nghi & Mẹo nhỏ',
      palaceLbl: 'Phụng thờ:',
      lC: 'c) Ăn uống quanh đền',
      lD: 'd) Khu vực lưu trú',
      lE: 'e) Điểm tham quan kết hợp',
      empty: 'Không tìm thấy đền phù hợp. Hãy xóa ô tìm kiếm hoặc chọn Tất cả.',
      deeperTitle: 'Khám phá sâu hơn về Đạo Mẫu & Tết 2027',
      faqTitle: 'Câu hỏi thường gặp',
      kmAway: 'km',
      mAway: 'm',
      faqs: [
        { q: 'Tọa độ GPS khi tìm đền gần tôi có bị gửi lên máy chủ không?', a: 'Không. Việc tính khoảng cách chạy hoàn toàn bằng JavaScript ngay trong trình duyệt của bạn.' },
        { q: 'Bảo tàng Đạo Mẫu Xuân Hinh (Sóc Sơn) đã mở cửa bán vé đại trà chưa?', a: 'Tính đến cuối 2026 / đầu 2027 vẫn chưa mở cửa bán vé khách lẻ đại trà. Nên kết hợp Việt Phủ Thành Chương cùng xã Hiền Ninh (09:00–17:00 hằng ngày).' },
        { q: 'Đi lễ đầu năm nên sắm lễ gì cho gọn nhẹ?', a: 'Ưu tiên lễ chay thanh đạm gồm hoa tươi, quả sạch, nước suối; bỏ tiền giọt dầu đúng hòm công đức và tránh đốt vàng mã quá nhiều.' }
      ]
    },
    zh: {
      title: '附近的越南母道古庙（GPS定位与吃住行游全攻略）',
      desc: '一键GPS定位河内、宁平、南定、顺化、岘港与胡志明市12座越南母道与文化古庙。完整涵盖交通导航、参拜礼仪、周边美食、住宿区域与半日/一日串联路线。',
      h1: '附近的越南母道圣殿（GPS导航指南）',
      lead: '点击GPS按钮，按距离实时排序6大城市的12座核心圣殿——完整提供交通与谷歌地图、参拜礼仪、周边美食、住宿推荐与串联行程。所有定位仅在本地浏览器处理，不上传服务器。',
      gpsBtn: '📍 查找最近圣殿 (GPS)',
      gpsAgain: '📍 重新定位 (GPS)',
      locating: '定位中...',
      searchPh: '搜索庙宇、城市或美食（如河粉、顺化、西湖）...',
      statusDefault: '当前显示越南6城12座精选母道与文化圣殿。',
      mapsBtn: '打开地图 ↗',
      lA: 'a) 位置与交通',
      hoursLbl: '开放时间：',
      lB: 'b) 文化、礼仪与避坑提示',
      palaceLbl: '供奉神祇：',
      lC: 'c) 周边地道美食',
      lD: 'd) 住宿区域推荐',
      lE: 'e) 串联景点与行程',
      empty: '未找到匹配圣殿，请清空搜索词或选择“全部城市”。',
      deeperTitle: '深入了解越南母道与2027春节',
      faqTitle: '常见问题',
      kmAway: '公里',
      mAway: '米',
      faqs: [
        { q: 'GPS定位信息会上传服务器吗？', a: '不会。所有距离计算均在本地浏览器中由纯JavaScript完成。' },
        { q: '朔山春兴母道博物馆现在常规开放吗？', a: '截至2026年底/2027年初尚未对散客常规开放售票。建议下午先游览本社的越府成章（09:00–17:00）。' },
        { q: '外国游客需要购买供品吗？', a: '不需要。着装端庄、走侧门、轻声参观即可，切勿在雕像前随意散放零钱。' }
      ]
    }
  };

  function buildPage(l) {
    const t = UI[l];
    const tu = ROUTES[l];
    const url = ALT[l];
    const switchLinks = ['vi', 'en', 'zh'].map(k =>
      `<a class="tnm-lang${k === l ? ' is-active' : ''}" href="${rel(tu, ROUTES[k])}">${k === 'vi' ? 'VI' : (k === 'en' ? 'EN' : '中文')}</a>`
    ).join('');

    const cardsHtml = TEMPLES.map(row => {
      const d = row[l];
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${row.lat},${row.lng}`;
      return `<article class="tnm-card" data-city="${esc(row.city)}" data-lat="${row.lat}" data-lng="${row.lng}" data-search="${esc((d.name + ' ' + row.city + ' ' + d.palace + ' ' + d.food + ' ' + d.stay + ' ' + d.pair).toLowerCase())}">
  <div class="tnm-card-head">
    <div>
      <span class="tnm-city-pill">${esc(CITY_LABELS[l][row.city].replace(/\s*\(\d+\)$/, ''))}</span>
      <span class="tnm-dist" hidden></span>
      <h2>${esc(d.name)}</h2>
      <p class="tnm-addr">${esc(d.address)}</p>
    </div>
    <a class="tnm-map-btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">${esc(t.mapsBtn)}</a>
  </div>
  <div class="tnm-grid">
    <div class="tnm-layer">
      <h3>${esc(t.lA)}</h3>
      <p><strong>${esc(t.hoursLbl)}</strong> ${esc(d.hours)}</p>
      <p>${esc(d.transit)}</p>
    </div>
    <div class="tnm-layer">
      <h3>${esc(t.lB)}</h3>
      <p><strong>${esc(t.palaceLbl)}</strong> ${esc(d.palace)}</p>
      <p>${esc(d.culture)}</p>
    </div>
    <div class="tnm-layer">
      <h3>${esc(t.lC)}</h3>
      <p>${esc(d.food)}</p>
    </div>
    <div class="tnm-layer">
      <h3>${esc(t.lD)}</h3>
      <p>${esc(d.stay)}</p>
    </div>
    <div class="tnm-layer tnm-layer-wide">
      <h3>${esc(t.lE)}</h3>
      <p>${esc(d.pair)}</p>
    </div>
  </div>
</article>`;
    }).join('\n');

    const cityBtnsHtml = CITY_KEYS.map((cid, idx) =>
      `<button type="button" class="tnm-pill${idx === 0 ? ' is-active' : ''}" data-filter="${esc(cid)}">${esc(CITY_LABELS[l][cid])}</button>`
    ).join('');

    const faqHtml = t.faqs.map(f =>
      `<details class="tnm-faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
    ).join('');

    const deeperLinks = l === 'vi'
      ? `<a class="nut" href="${rel(tu, '/vi/tao-van-khan-tet-2027/')}">Tạo văn khấn Tết 2027 →</a>
         <a class="nut phu" href="${rel(tu, '/vi/ban-do/')}">Bản đồ 100 Đền Phủ</a>
         <a class="nut phu" href="${rel(tu, '/vi/tra-sao-giai-han-2027/')}">Tra sao &amp; Hạn 2027</a>
         <a class="nut phu" href="${rel(tu, '/vi/di-san/lich-trinh-du-lich-van-hoa-dao-mau-1-ngay-ha-noi-phu-tay-ho-soc-son/')}">Tour Hà Nội 1 ngày</a>
         <a class="nut phu" href="${rel(tu, '/hv/')}">Học viện Đạo Mẫu</a>`
      : (l === 'en'
        ? `<a class="nut" href="${rel(tu, '/en/tet-2027-prayer-generator/')}">Tết 2027 Prayer Generator →</a>
           <a class="nut phu" href="${rel(tu, '/en/heritage/one-day-dao-mau-cultural-tour-hanoi-phu-tay-ho-soc-son/')}">1-Day Hanoi Tour</a>
           <a class="nut phu" href="${rel(tu, '/en/map/')}">Interactive 100 Shrines Map</a>
           <a class="nut phu" href="${rel(tu, '/en/vietnamese-2027-destiny-star-calculator/')}">2027 Destiny Star Tool</a>`
        : `<a class="nut" href="${rel(tu, '/zh/tet-2027-prayer-generator/')}">2027祈福文生成器 →</a>
           <a class="nut phu" href="${rel(tu, '/zh/heritage/one-day-dao-mau-cultural-tour-hanoi-phu-tay-ho-soc-son/')}">河内一日文化游</a>
           <a class="nut phu" href="${rel(tu, '/zh/map/')}">100座古庙地图</a>
           <a class="nut phu" href="${rel(tu, '/zh/vietnamese-2027-destiny-star-calculator/')}">2027流年星宿查询</a>`);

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
        {
          '@type': 'ItemList',
          '@id': url + '#list',
          name: t.h1,
          numberOfItems: TEMPLES.length,
          itemListElement: TEMPLES.map((row, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'TouristAttraction',
              name: row[l].name,
              description: `${row[l].palace}. ${row[l].culture}`,
              address: { '@type': 'PostalAddress', streetAddress: row[l].address, addressLocality: row.city, addressCountry: 'VN' },
              geo: { '@type': 'GeoCoordinates', latitude: row.lat, longitude: row.lng },
              openingHours: row[l].hours,
              hasMap: `https://www.google.com/maps/search/?api=1&query=${row.lat},${row.lng}`
            }
          }))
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
      gpsBtn: t.gpsBtn,
      gpsAgain: t.gpsAgain,
      locating: t.locating,
      kmAway: t.kmAway,
      mAway: t.mAway
    }).replace(/</g, '\\u003c');

    const than = `<style>
.tnm-wrap{max-width:1040px;margin:0 auto;padding:24px 16px 56px;color:#f4e9dc}
.tnm-hero{background:linear-gradient(145deg,rgba(128,24,24,.92),rgba(36,16,16,.96));border:1px solid rgba(230,181,82,.45);border-radius:18px;padding:24px 22px;margin-bottom:18px}
.tnm-top{display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px}
.tnm-lang{padding:4px 10px;border-radius:999px;border:1px solid rgba(230,181,82,.35);color:#f6dc96;text-decoration:none;font-size:.85rem;font-weight:700}
.tnm-lang.is-active,.tnm-lang:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.tnm-hero h1{margin:0 0 10px;color:#f6dc96;font:700 clamp(1.48rem,3.6vw,2.1rem)/1.25 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.tnm-hero p{margin:0 0 16px;color:#eadccd;line-height:1.65;font-size:.98rem}
.tnm-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px}
.tnm-gps-btn{padding:11px 18px;border-radius:10px;border:0;background:#e6b552;color:#281106;font-weight:700;font-size:.95rem;cursor:pointer;white-space:nowrap}
.tnm-search{flex:1;min-width:210px;padding:11px 14px;border-radius:10px;border:1px solid rgba(230,181,82,.42);background:#1a0a09;color:#fff;font-size:.95rem}
.tnm-status{font-size:.9rem;color:#f6dc96;min-height:1.3em;margin:0 0 12px}
.tnm-pills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}
.tnm-pill{padding:8px 13px;border-radius:999px;border:1px solid rgba(230,181,82,.38);background:rgba(36,16,16,.85);color:#f4e9dc;font-size:.88rem;font-weight:600;cursor:pointer}
.tnm-pill.is-active,.tnm-pill:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.tnm-list{display:flex;flex-direction:column;gap:16px}
.tnm-card{background:rgba(36,16,16,.9);border:1px solid rgba(230,181,82,.28);border-radius:16px;padding:18px}
.tnm-card-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid rgba(230,181,82,.2)}
.tnm-card-head h2{margin:6px 0 4px;color:#f6dc96;font:700 1.22rem/1.3 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.tnm-addr{margin:0;color:#d6c6b6;font-size:.9rem}
.tnm-city-pill{display:inline-block;padding:3px 9px;border-radius:999px;background:rgba(230,181,82,.18);border:1px solid rgba(230,181,82,.4);color:#f6dc96;font-size:.78rem;font-weight:700}
.tnm-dist{display:inline-block;margin-left:6px;padding:3px 9px;border-radius:999px;background:rgba(66,184,131,.2);border:1px solid rgba(66,184,131,.55);color:#a7f3d0;font-size:.78rem;font-weight:700}
.tnm-map-btn{padding:9px 14px;border-radius:10px;border:1px solid #e6b552;background:rgba(230,181,82,.14);color:#f6dc96;font-weight:700;font-size:.88rem;text-decoration:none;white-space:nowrap}
.tnm-map-btn:hover{background:#e6b552;color:#281106}
.tnm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.tnm-layer{background:#1a0a09;border:1px solid rgba(230,181,82,.18);border-radius:12px;padding:12px 13px}
.tnm-layer-wide{grid-column:1 / -1}
.tnm-layer h3{margin:0 0 6px;color:#f6dc96;font-size:.92rem;font-weight:700}
.tnm-layer p{margin:0 0 5px;color:#eadccd;font-size:.9rem;line-height:1.58}
.tnm-layer p:last-child{margin-bottom:0}
.tnm-links{background:rgba(36,16,16,.88);border:1px solid rgba(230,181,82,.3);border-radius:16px;padding:18px;margin-top:22px}
.tnm-links h2{margin:0 0 10px;color:#f6dc96;font:700 1.2rem/1.3 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.tnm-cta-row{display:flex;flex-wrap:wrap;gap:10px}
.tnm-faq-box{margin-top:22px}
.tnm-faq-box h2{margin:0 0 10px;color:#f6dc96;font:700 1.22rem/1.3 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.tnm-faq{background:rgba(36,16,16,.86);border:1px solid rgba(230,181,82,.24);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.tnm-faq summary{cursor:pointer;font-weight:700;color:#f6dc96;line-height:1.4}
.tnm-faq p{margin:8px 0 0;color:#eadccd;line-height:1.6;font-size:.93rem}
.tnm-empty{text-align:center;padding:28px;border:1px dashed rgba(230,181,82,.35);border-radius:14px;color:#d6c6b6}
</style>
<div class="tnm-wrap">
  <section class="tnm-hero">
    <div class="tnm-top">${switchLinks}</div>
    <h1>${esc(t.h1)}</h1>
    <p>${esc(t.lead)}</p>
    <div class="tnm-controls">
      <button type="button" class="tnm-gps-btn" id="tnmGpsBtn">${esc(t.gpsBtn)}</button>
      <input type="search" class="tnm-search" id="tnmSearch" placeholder="${esc(t.searchPh)}" aria-label="Search">
    </div>
    <p class="tnm-status" id="tnmStatus" role="status" aria-live="polite">${esc(t.statusDefault)}</p>
    <div class="tnm-pills" id="tnmPills">${cityBtnsHtml}</div>
  </section>

  <section class="tnm-list" id="tnmList">
${cardsHtml}
  </section>
  <p class="tnm-empty" id="tnmEmpty" hidden>${esc(t.empty)}</p>

  <section class="tnm-links">
    <h2>${esc(t.deeperTitle)}</h2>
    <div class="tnm-cta-row">${deeperLinks}</div>
  </section>

  <section class="tnm-faq-box">
    <h2>${esc(t.faqTitle)}</h2>
    ${faqHtml}
  </section>
</div>
<script>
(function () {
  var C = ${jsCfg};
  var list = document.getElementById('tnmList');
  var cards = Array.prototype.slice.call(list.querySelectorAll('.tnm-card'));
  var pills = Array.prototype.slice.call(document.querySelectorAll('.tnm-pill'));
  var search = document.getElementById('tnmSearch');
  var status = document.getElementById('tnmStatus');
  var gpsBtn = document.getElementById('tnmGpsBtn');
  var empty = document.getElementById('tnmEmpty');
  var activeCity = 'all';
  var userCoords = null;

  function haversineKm(lat1, lon1, lat2, lon2) {
    var R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  function formatKm(km) {
    return km < 1 ? Math.round(km * 1000) + ' ' + C.mAway : km.toFixed(km < 10 ? 1 : 0) + ' ' + C.kmAway;
  }
  function applyFilter() {
    var q = (search.value || '').trim().toLowerCase(), visible = 0, ordered = cards.slice();
    if (userCoords) {
      ordered.sort(function (a, b) { return parseFloat(a.dataset.km || '99999') - parseFloat(b.dataset.km || '99999'); });
      ordered.forEach(function (c) { list.appendChild(c); });
    }
    ordered.forEach(function (c) {
      var show = (activeCity === 'all' || c.dataset.city === activeCity) && (!q || (c.dataset.search || '').indexOf(q) !== -1);
      c.hidden = !show;
      if (show) visible++;
    });
    empty.hidden = visible > 0;
    status.textContent = (userCoords ? 'GPS · ' : '') + visible + ' / ' + cards.length;
  }
  pills.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCity = btn.dataset.filter;
      pills.forEach(function (p) { p.classList.toggle('is-active', p === btn); });
      applyFilter();
    });
  });
  search.addEventListener('input', applyFilter);
  gpsBtn.addEventListener('click', function () {
    if (!navigator.geolocation) return;
    gpsBtn.disabled = true; gpsBtn.textContent = C.locating;
    navigator.geolocation.getCurrentPosition(function (pos) {
      userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      cards.forEach(function (c) {
        var km = haversineKm(userCoords.lat, userCoords.lng, parseFloat(c.dataset.lat), parseFloat(c.dataset.lng));
        c.dataset.km = String(km);
        var dEl = c.querySelector('.tnm-dist');
        if (dEl) { dEl.textContent = formatKm(km); dEl.hidden = false; }
      });
      gpsBtn.disabled = false; gpsBtn.textContent = C.gpsAgain;
      applyFilter();
    }, function () {
      gpsBtn.disabled = false; gpsBtn.textContent = C.gpsBtn;
    }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
  });
})();
</script>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, ALT, { title: t.title, description: t.desc, ogType: 'website' }, COVER, ld, than));
  }

  ['vi', 'en', 'zh'].forEach(buildPage);
  sitemap.push({ alt: ALT, pri: '0.96', img: abs(COVER), imgTitle: UI.en.title });
};
