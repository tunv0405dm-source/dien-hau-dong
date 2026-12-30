/* Interactive English-first traveler guide & GPS finder:
   /en/temples-near-me/ — Pure JS, zero external deps, mobile-first, 5 practical layers per temple. */
module.exports = function buildTemplesNearMe({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  const TU = '/en/temples-near-me/';
  const URL_PAGE = DOM + TU;
  const COVER = '/web/img/uploads/bai26-phu-tay-ho-cover.jpg';
  const TITLE = 'Đạo Mẫu Temples Near Me in Vietnam (GPS Finder & Full Travel Guide)';
  const DESC = 'Find Đạo Mẫu (Mother Goddess) temples near you across Hanoi, Ninh Binh, Nam Dinh, Hue, Da Nang & Ho Chi Minh City. One-tap GPS distance & Google Maps, Grab tips, etiquette, local food, where to stay, and half-day itineraries.';

  const CITIES = [
    { id: 'all', label: 'All Cities (12)' },
    { id: 'Hanoi', label: 'Hanoi (4)' },
    { id: 'Ninh Binh', label: 'Ninh Binh (2)' },
    { id: 'Nam Dinh', label: 'Nam Dinh (2)' },
    { id: 'Hue', label: 'Hue (1)' },
    { id: 'Da Nang', label: 'Da Nang (1)' },
    { id: 'Ho Chi Minh City', label: 'Ho Chi Minh City (2)' }
  ];

  const TEMPLES = [
    {
      id: 'phu-tay-ho',
      city: 'Hanoi',
      name: 'Phủ Tây Hồ (West Lake Mother Goddess Palace)',
      viName: 'Phủ Tây Hồ',
      address: '52 Đặng Thai Mai, Quảng An, Tây Hồ, Hanoi',
      lat: 21.0586,
      lng: 105.8185,
      palace: 'Heaven & Four Palaces (Holy Mother Liễu Hạnh)',
      hours: '05:00–19:00 daily (quieter 06:30–08:00 weekdays)',
      transit: '15–20 min from Old Quarter via GrabCar/GrabBike (~60,000–110,000 VND). Enter Đặng Thai Mai street; use posted cashless QR parking lots.',
      culture: 'One of Hanoi’s most beloved living shrines dedicated to Holy Mother Liễu Hạnh. Dress with covered shoulders and knees, enter via side arches, remove shoes before raised prayer mats, no flash photography. Tourists never need to buy offerings; skip unlicensed street touts and drop small donations only inside official wooden boxes.',
      food: 'Bánh Tôm Hồ Tây (crispy shrimp cakes) right on Đặng Thai Mai, Phở cuốn Ngũ Xã (fresh pho rolls, 5–10 min away), plus lakeside cafés along Xuân Diệu & Quảng An.',
      stay: 'Tây Hồ / Quảng An lakeside boutique hotels and serviced apartments (calm, leafy, 15 min from Old Quarter) or Ba Đình district.',
      pair: 'Half-day: West Lake morning walk + Trấn Quốc Pagoda. Full-day: combine with Sóc Sơn heritage sites (Việt Phủ Thành Chương) — see our 1-day Hanoi Đạo Mẫu tour guide.'
    },
    {
      id: 'den-dau-dong',
      city: 'Hanoi',
      name: 'Đền Dâu & Đền Bà Đá (Old Quarter Nearby Shrines)',
      viName: 'Đền Dâu / khu Phố Cổ',
      address: '21 Hàng Quạt / 3 Nhà Thờ area, Hoàn Kiếm, Hanoi',
      lat: 21.0315,
      lng: 105.8482,
      palace: 'Four Palaces & Indigenous Mother Goddess Altars',
      hours: '06:30–18:00 daily',
      transit: '5–10 min walk from Hoàn Kiếm Lake or St. Joseph’s Cathedral. No taxi needed inside the Old Quarter core.',
      culture: 'Compact urban shrines tucked inside historic guild streets where Hanoi merchants still light morning incense. Modest casual dress is fine; keep voices low, ask before filming active Hầu Đồng ceremonies, and avoid blocking narrow doorways.',
      food: 'Bún chả Hàng Quạt, Chả cá Thăng Long, Egg coffee (Cà phê Giảng / Đinh) and Xôi Yến — all within a 10-minute walk.',
      stay: 'Hoàn Kiếm / Old Quarter boutique hotels (most walkable base for first-time visitors to Hanoi).',
      pair: 'Easy morning loop: Hoàn Kiếm Lake → St. Joseph’s Cathedral → Đền Bà Đá → Phủ Tây Hồ sunset.'
    },
    {
      id: 'den-quan-thanh',
      city: 'Hanoi',
      name: 'Đền Quán Thánh & West Lake Mother Altars',
      viName: 'Đền Quán Thánh',
      address: 'Thanh Niên Street, Quán Thánh, Ba Đình, Hanoi',
      lat: 21.0431,
      lng: 105.8364,
      palace: 'Guardian Deity Huyền Thiên Trấn Vũ (paired with local Mother altars)',
      hours: '08:00–17:00 daily (ref. entry ~10,000 VND)',
      transit: '10–15 min from Old Quarter via Grab (~40,000–70,000 VND), directly opposite the southern edge of West Lake.',
      culture: 'One of the Four Sacred Temples (Tứ Trấn) guarding ancient Thăng Long, housing a massive bronze statue cast in 1677. Respectful attire required. Buy the tiny entry ticket right at the main counter (no guide needed unless you want one).',
      food: 'Bánh cuốn Thanh Trì on Quán Thánh, Kem Hồ Tây ice cream along Thanh Niên, or walk 8 min to Ngũ Xã island for Phở cuốn & Phở chiên phồng.',
      stay: 'Ba Đình / Trúc Bạch lakeside hotels — quiet neighborhood right between the Old Quarter and West Lake.',
      pair: 'Half-day: Ho Chi Minh Mausoleum complex → Đền Quán Thánh → Trấn Quốc Pagoda → Phủ Tây Hồ.'
    },
    {
      id: 'soc-son-cluster',
      city: 'Hanoi',
      name: 'Sóc Sơn Heritage Cluster (Hiền Ninh Commune)',
      viName: 'Cụm di sản Hiền Ninh, Sóc Sơn',
      address: 'Hiền Ninh Commune, Sóc Sơn, Hanoi (near Nội Bài Airport)',
      lat: 21.2584,
      lng: 105.8056,
      palace: 'Heritage Museum Context (Đạo Mẫu Museum & Việt Phủ Thành Chương)',
      hours: 'Việt Phủ Thành Chương: 09:00–17:00 daily (~150,000 VND adult). Đạo Mẫu Museum (Xuân Hinh): NOT yet open for general walk-in tourism as of late 2026 / early 2027.',
      transit: '45–60 min from central Hanoi via Nhật Tân Bridge (GrabCar or private round-trip car 900,000–1,400,000 VND). Only 15–20 min from Nội Bài Airport.',
      culture: 'Honest travel note: the celebrated Đạo Mẫu Museum (Xuân Hinh) is still completing curation for public entry, so anchor your afternoon at Việt Phủ Thành Chương right in the same commune to explore northern timber architecture, stone carvings, and village gates.',
      food: 'Sóc Sơn free-range mountain chicken, stir-fried seasonal greens, bamboo-tube rice (cơm lam), and countryside green tea restaurants along the road to Hiền Ninh.',
      stay: 'Return to central Hanoi (West Lake / Old Quarter) or book an eco-retreat/resort in Sóc Sơn pine hills if catching an early flight from Nội Bài.',
      pair: 'Full-day classic: sunrise Phủ Tây Hồ → airport expressway → Việt Phủ Thành Chương → optional Sóc Temple stop before returning to town.'
    },
    {
      id: 'den-doi-ngang',
      city: 'Ninh Binh',
      name: 'Đền Đồi Ngang & Đền Dâu (Tam Điệp Foothills)',
      viName: 'Đền Đồi Ngang',
      address: 'Tam Điệp, Ninh Bình (gateway on QL1A south)',
      lat: 20.1489,
      lng: 105.9102,
      palace: 'Four Palaces — Mother Goddess of the Mountains (Mẫu Thượng Ngàn) & local shrines',
      hours: '06:00–18:00 daily',
      transit: '25–30 min south of Ninh Bình City / Tam Cốc by taxi or Grab (~180,000–250,000 VND). Easy stop on the road toward Thanh Hóa (Đền Sòng Sơn).',
      culture: 'Scenic hillside shrine complex surrounded by lush foothills honoring the Mountain Palace. Wear sturdy walking shoes for stone steps and modest clothing. Local offerings are simple fresh fruit and flowers; confirm taxi fares beforehand for rural return rides.',
      food: 'Ninh Bình specialties back toward Tam Cốc / Ninh Bình City: Dê núi (mountain goat with lemongrass), Cơm cháy (crispy scorched rice), and Miến lươn (eel vermicelli).',
      stay: 'Tam Cốc or Tràng An eco-lodges and karst-view homestays (20–30 min drive north, ideal overnight base).',
      pair: 'Combine with Đền Sòng Sơn (Thanh Hóa, 25 min farther south) or spend the afternoon boating through Tràng An / Tam Cốc.'
    },
    {
      id: 'den-thai-vi',
      city: 'Ninh Binh',
      name: 'Đền Thái Vi (Tam Cốc Valley Heritage Temple)',
      viName: 'Đền Thái Vi',
      address: 'Văn Lâm Village, Ninh Hải, Hoa Lư, Ninh Bình',
      lat: 20.2236,
      lng: 105.9367,
      palace: 'Trần Dynasty Heritage (linked with Đạo Mẫu’s parallel Trần Triều tradition)',
      hours: '07:00–17:30 daily (small entry/parking fee at valley gate)',
      transit: '10 min by bicycle or motorbike from Tam Cốc pier. Very flat, peaceful lane through rice paddies and limestone peaks.',
      culture: 'Historic stone-and-timber temple dedicated to the Trần kings who defeated the Mongol invasions—closely respected in Đạo Mẫu’s parallel Saint Trần (Trần Triều) devotional branch. Quiet village atmosphere; keep voices soft and avoid flying drones without permission.',
      food: 'Tam Cốc village cafés, Ninh Bình crispy rice (Cơm cháy), goat dishes, and vegetarian set lunches along the riverfront.',
      stay: 'Tam Cốc boutique bungalows or Tràng An garden resorts.',
      pair: 'Morning cycle: Tam Cốc → Đền Thái Vi → Bích Động Pagoda → afternoon boat tour at Tràng An.'
    },
    {
      id: 'phu-day',
      city: 'Nam Dinh',
      name: 'Phủ Dầy Sanctuary (Tiên Hương & Vân Cát Shrines)',
      viName: 'Quần thể Phủ Dầy (Tiên Hương & Vân Cát)',
      address: 'Kim Thái Commune, Vụ Bản, Nam Định',
      lat: 20.3694,
      lng: 106.0695,
      palace: 'Spiritual Homeland of Holy Mother Liễu Hạnh (Center of Đạo Mẫu)',
      hours: '05:30–19:00 daily (biggest festival: Lunar March 1–10)',
      transit: '20–25 min west of Nam Định City via taxi/Grab (~180,000–250,000 VND), or ~1.5–2 hours south of Hanoi via expressway/train.',
      culture: 'The most important pilgrimage complex in Vietnamese Đạo Mẫu, uniting Phủ Tiên Hương, Phủ Vân Cát, and Mother Liễu Hạnh’s tomb (Lăng Chúa Liễu). Dress conservatively, enter via side doors, skip aggressive parking/offering touts, and bring small cash only if purchasing simple fruit/flowers at posted prices.',
      food: 'Back in Nam Định City: authentic Phở bò Nam Định (beef pho), Bánh cuốn làng Kênh (thin steamed rice rolls), and Xôi xíu (sticky rice with char siu pork).',
      stay: 'Central Nam Định City business hotels (reliable AC, Wi-Fi, easy morning train/bus links) or combine as an overnight loop with Ninh Bình (only 30–35 min away).',
      pair: 'Full-day spiritual heritage route: Phủ Tiên Hương → Lăng Chúa Liễu → Phủ Vân Cát → Nam Định City Phở dinner → Đền Trần (Nam Định).'
    },
    {
      id: 'den-tran-nam-dinh',
      city: 'Nam Dinh',
      name: 'Đền Trần Nam Định (Trần Dynasty Temple Complex)',
      viName: 'Đền Trần Nam Định',
      address: 'Tức Mặc, Lộc Vượng, Nam Định City',
      lat: 20.4614,
      lng: 106.1628,
      palace: 'Saint Trần Hưng Đạo & Trần Kings (parallel Trần Triều branch of Đạo Mẫu)',
      hours: '06:00–18:00 daily (peak crowds during Lunar Jan 14–15)',
      transit: '10–15 min from Nam Định railway station by taxi/Grab (~50,000–80,000 VND).',
      culture: 'Monumental complex honoring the 13th-century Trần Dynasty kings and General Trần Hưng Đạo. Calm and photogenic outside Lunar New Year. Respect interior altars (no flash); free entry on regular days.',
      food: 'Phở bò Gia Truyền on Trần Hưng Đạo / Bắc Ninh street, Bánh gai Bà Thi (sweet black glutinous rice cake) as a gift to take home.',
      stay: 'Nam Định City center near Vị Hoàng Lake or commute back to Hanoi/Ninh Bình in under 90 min.',
      pair: 'Combine cleanly with Phủ Dầy (25 min southwest) for the definitive Red River Delta heritage day trip.'
    },
    {
      id: 'dien-hon-chen',
      city: 'Hue',
      name: 'Điện Hòn Chén (Perfume River Mother Goddess Shrine)',
      viName: 'Điện Hòn Chén',
      address: 'Hải Cát, Hương Trà, Huế (Perfume River bank)',
      lat: 16.4054,
      lng: 107.5525,
      palace: 'Thiên Y A Na & Holy Mother Liễu Hạnh (Central Vietnam Đạo Mẫu)',
      hours: '07:00–17:00 daily (ref. ticket ~50,000 VND; festival in Lunar March & July)',
      transit: '20–25 min upstream by dragon boat from Tòa Khâm pier (~10 km), or 20 min by GrabCar to the hillside road above the riverbank.',
      culture: 'Perched dramatically on Ngọc Trản cliff above the Perfume River, blending imperial Nguyễn-era architecture with Mother Goddess worship (Thiên Y A Na). Dress modestly for steep stone steps; check boat round-trip price clearly before boarding.',
      food: 'Back in central Huế: Bún bò Huế, Bánh bèo – nậm – lọc (steamed rice cakes), Cơm hến (clam rice), and Huế sweet soups (chè).',
      stay: 'South bank of Perfume River (Lê Lợi / Chu Văn An area) for easy walking to boat piers, dining, and night markets.',
      pair: 'Half-day river route: Thiên Mụ Pagoda → Dragon boat to Điện Hòn Chén → Minh Mạng Tomb nearby.'
    },
    {
      id: 'ba-na-ngu-hanh-son',
      city: 'Da Nang',
      name: 'Ngũ Hành Sơn Cave Shrines (Mother Goddess Altars)',
      viName: 'Ngũ Hành Sơn (Động Huyền Không / Chùa Tam Thai)',
      address: '81 Huyền Trân Công Chúa, Ngũ Hành Sơn, Đà Nẵng',
      lat: 16.0036,
      lng: 108.2627,
      palace: 'Syncretic Buddhist & Indigenous Mother Goddess / Lady Altars in Marble Caves',
      hours: '07:00–17:30 daily (ref. entry ~40,000 VND + optional elevator ~15,000 VND)',
      transit: '15–20 min from Mỹ Khê Beach or Đà Nẵng center via Grab (~90,000–150,000 VND).',
      culture: 'While primarily Buddhist, several cave shrines across Thủy Sơn hold deeply revered Mother Goddess & Thiên Y A Na altars where Central Vietnamese locals pray. Wear gripping footwear (marble steps can be damp) and modest clothes.',
      food: 'Mì Quảng (turmeric noodle bowl), Bánh tráng cuốn thịt heo (pork rice paper rolls), and fresh coastal seafood along Võ Nguyên Giáp / Mỹ Khê beach.',
      stay: 'Mỹ Khê Beachfront (great for swimming + airport proximity) or Hải Châu riverfront (near Han Market & Dragon Bridge).',
      pair: 'Combine cleanly with a half-day drive south to Hội An Ancient Town (25 min south).'
    },
    {
      id: 'den-tran-hung-dao-hcmc',
      city: 'Ho Chi Minh City',
      name: 'Đền Thờ Đức Thánh Trần (District 1)',
      viName: 'Đền Thờ Đức Thánh Trần Hưng Đạo',
      address: '36 Võ Thị Sáu, Tân Định, District 1, Ho Chi Minh City',
      lat: 10.7894,
      lng: 106.6908,
      palace: 'Saint Trần Hưng Đạo & Tứ Phủ Mother Goddess Side Altars',
      hours: '06:00–19:00 daily',
      transit: '10 min from Bến Thành Market / District 1 center by Grab (~30,000–55,000 VND).',
      culture: 'One of Saigon’s most respected spiritual temples honoring General Trần Hưng Đạo alongside Southern-style Mother Goddess worship altars. Calm, welcoming, no entry fee. Keep shoulders/knees covered and turn phone cameras silent.',
      food: 'Tân Định Market food stalls right nearby: Bún thịt nướng, Bánh xèo Đinh Công Tráng (46A), Chè Mỹ, and specialty coffee shops around Võ Thị Sáu.',
      stay: 'District 1 (Tân Định / Đa Kao for leafy local charm, or Bến Thành for walkable sightseeing).',
      pair: 'Walkable morning loop: Tân Định Pink Church → Đền Thờ Đức Thánh Trần → Jade Emperor Pagoda (Phước Hải Tự, 10 min walk).'
    },
    {
      id: 'mieu-ba-chua-xu-hcmc',
      city: 'Ho Chi Minh City',
      name: 'Chùa Ngọc Hoàng / Phước Hải Tự (Mother Goddess & Taoist Sanctuary)',
      viName: 'Chùa Ngọc Hoàng (Phước Hải Tự)',
      address: '73 Mai Thị Lựu, Đa Kao, District 1, Ho Chi Minh City',
      lat: 10.7921,
      lng: 106.6982,
      palace: 'Jade Emperor, Kim Hoa Thánh Mẫu (Mother of Fertility) & Local Goddess Altars',
      hours: '07:00–18:00 daily',
      transit: '10–15 min from Bến Thành Market by Grab (~35,000–60,000 VND), just east of Tân Định.',
      culture: 'Famous crimson-brick sanctuary filled with fragrant incense and side halls honoring Kim Hoa Thánh Mẫu (revered Mother Goddess deity). Dress modestly, step carefully over high thresholds, and avoid flash inside wooden halls. Ignore aggressive incense sellers outside the gate.',
      food: 'Phở Phú Vương / Phở Hòa Pasteur, Cơm tấm Sài Gòn, and modern specialty cafés along Điện Biên Phủ & Nguyễn Đình Chiểu.',
      stay: 'District 1 (Đa Kao / Thảo Điền across the river for quieter boutique stays).',
      pair: 'Pair seamlessly with Đền Thờ Đức Thánh Trần (10 min walk) + War Remnants Museum or Independence Palace.'
    }
  ];

  const FAQS = [
    {
      q: 'How do I find the nearest Đạo Mẫu temple to me in Vietnam right now?',
      a: 'Tap "Find Nearest Temple (GPS)" at the top of this page to sort all 12 curated shrines by live straight-line distance from your current location, or filter directly by city (Hanoi, Ninh Binh, Nam Dinh, Hue, Da Nang, Ho Chi Minh City). Your coordinates stay strictly inside your browser and are never sent to any server.'
    },
    {
      q: 'What should foreign tourists wear when visiting a Đạo Mẫu shrine?',
      a: 'Wear modest clothing that covers your shoulders and knees (long trousers or midi/maxi skirts, sleeves or a light scarf). Remove shoes before stepping onto raised prayer mats, enter through side arches rather than the central deity doorway, and silence your phone.'
    },
    {
      q: 'Do I need to buy offerings or hire a guide to visit Phủ Tây Hồ or Phủ Dầy?',
      a: 'No. Non-practicing visitors are warmly welcomed to observe quietly and appreciate the art, music, and architecture without buying offerings or leaving money. If you wish to leave a donation, use official locked wooden boxes inside the hall.'
    },
    {
      q: 'Is the Đạo Mẫu Museum in Sóc Sơn (Xuân Hinh) open for walk-in tourists?',
      a: 'Not yet. As of late 2026 and early 2027, the Đạo Mẫu Museum in Hiền Ninh Commune, Sóc Sơn is still finalizing exhibitions and has not opened for general ticketed public entry. Visit Việt Phủ Thành Chương in the same commune (open daily 09:00–17:00) for guaranteed afternoon access.'
    },
    {
      q: 'When is Tết Đinh Mùi 2027 and how does it affect temple crowds?',
      a: 'The 12th lunar month of 2026 has only 29 days (no 30th lunar day). Lunar New Year Eve falls on Friday, February 5, 2027, and Tết Day 1 is Saturday, February 6, 2027. Expect festive crowds from Tết Day 1 through the First Full Moon (February 20, 2027); visit between 06:30 and 08:00 AM on weekdays for the calmest atmosphere.'
    }
  ];

  const cardsHtml = TEMPLES.map(t => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${t.lat},${t.lng}`;
    return `<article class="tnm-card" data-city="${esc(t.city)}" data-lat="${t.lat}" data-lng="${t.lng}" data-search="${esc((t.name + ' ' + t.viName + ' ' + t.city + ' ' + t.palace + ' ' + t.food + ' ' + t.stay + ' ' + t.pair).toLowerCase())}">
  <div class="tnm-card-head">
    <div>
      <span class="tnm-city-pill">${esc(t.city)}</span>
      <span class="tnm-dist" hidden></span>
      <h2>${esc(t.name)}</h2>
      <p class="tnm-addr">${esc(t.address)}</p>
    </div>
    <a class="tnm-map-btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Open Maps ↗</a>
  </div>
  <div class="tnm-grid">
    <div class="tnm-layer">
      <h3>a) Location &amp; Getting There</h3>
      <p><strong>Hours:</strong> ${esc(t.hours)}</p>
      <p>${esc(t.transit)}</p>
    </div>
    <div class="tnm-layer">
      <h3>b) Culture, Worship &amp; Etiquette</h3>
      <p><strong>Dedicated to:</strong> ${esc(t.palace)}</p>
      <p>${esc(t.culture)}</p>
    </div>
    <div class="tnm-layer">
      <h3>c) Local Food Nearby</h3>
      <p>${esc(t.food)}</p>
    </div>
    <div class="tnm-layer">
      <h3>d) Where to Stay</h3>
      <p>${esc(t.stay)}</p>
    </div>
    <div class="tnm-layer tnm-layer-wide">
      <h3>e) Pair With Nearby Sights</h3>
      <p>${esc(t.pair)}</p>
    </div>
  </div>
</article>`;
  }).join('\n');

  const cityBtnsHtml = CITIES.map((c, idx) =>
    `<button type="button" class="tnm-pill${idx === 0 ? ' is-active' : ''}" data-filter="${esc(c.id)}">${esc(c.label)}</button>`
  ).join('');

  const faqHtml = FAQS.map(f =>
    `<details class="tnm-faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
  ).join('');

  const ld = ldTag({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': URL_PAGE + '#app',
        name: TITLE,
        description: DESC,
        url: URL_PAGE,
        applicationCategory: 'TravelApplication',
        operatingSystem: 'All',
        inLanguage: HL.en,
        isAccessibleForFree: true,
        image: abs(COVER),
        publisher: ADELA_ORG,
        about: THUC_THE
      },
      {
        '@type': 'ItemList',
        '@id': URL_PAGE + '#list',
        name: '12 Key Đạo Mẫu & Heritage Temples Across Vietnam',
        numberOfItems: TEMPLES.length,
        itemListElement: TEMPLES.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'TouristAttraction',
            name: t.name,
            description: `${t.palace}. ${t.culture}`,
            address: {
              '@type': 'PostalAddress',
              streetAddress: t.address,
              addressLocality: t.city,
              addressCountry: 'VN'
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: t.lat,
              longitude: t.lng
            },
            openingHours: t.hours,
            hasMap: `https://www.google.com/maps/search/?api=1&query=${t.lat},${t.lng}`
          }
        }))
      },
      ADELA_ORG,
      ORG,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + '/en/' },
          { '@type': 'ListItem', position: 2, name: 'Temples Near Me', item: URL_PAGE }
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
.tnm-wrap{max-width:1040px;margin:0 auto;padding:24px 16px 56px;color:#f4e9dc}
.tnm-hero{background:linear-gradient(145deg,rgba(128,24,24,.92),rgba(36,16,16,.96));border:1px solid rgba(230,181,82,.45);border-radius:18px;padding:26px 22px;margin-bottom:18px}
.tnm-hero h1{margin:0 0 10px;color:#f6dc96;font:700 clamp(1.5rem,3.6vw,2.15rem)/1.25 Georgia,serif}
.tnm-hero p{margin:0 0 16px;color:#eadccd;line-height:1.65;font-size:.99rem}
.tnm-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px}
.tnm-gps-btn{padding:11px 18px;border-radius:10px;border:0;background:#e6b552;color:#281106;font-weight:700;font-size:.96rem;cursor:pointer;white-space:nowrap}
.tnm-gps-btn:hover{filter:brightness(1.06)}
.tnm-search{flex:1;min-width:210px;padding:11px 14px;border-radius:10px;border:1px solid rgba(230,181,82,.42);background:#1a0a09;color:#fff;font-size:.96rem}
.tnm-status{font-size:.9rem;color:#f6dc96;min-height:1.3em;margin:0 0 12px}
.tnm-pills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.tnm-pill{padding:8px 13px;border-radius:999px;border:1px solid rgba(230,181,82,.38);background:rgba(36,16,16,.85);color:#f4e9dc;font-size:.88rem;font-weight:600;cursor:pointer}
.tnm-pill.is-active,.tnm-pill:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.tnm-list{display:flex;flex-direction:column;gap:16px}
.tnm-card{background:rgba(36,16,16,.9);border:1px solid rgba(230,181,82,.28);border-radius:16px;padding:18px 18px 16px}
.tnm-card-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid rgba(230,181,82,.2)}
.tnm-card-head h2{margin:6px 0 4px;color:#f6dc96;font:700 1.24rem/1.3 Georgia,serif}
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
.tnm-links h2{margin:0 0 10px;color:#f6dc96;font:700 1.2rem/1.3 Georgia,serif}
.tnm-cta-row{display:flex;flex-wrap:wrap;gap:10px}
.tnm-faq-box{margin-top:22px}
.tnm-faq-box h2{margin:0 0 10px;color:#f6dc96;font:700 1.24rem/1.3 Georgia,serif}
.tnm-faq{background:rgba(36,16,16,.86);border:1px solid rgba(230,181,82,.24);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.tnm-faq summary{cursor:pointer;font-weight:700;color:#f6dc96;line-height:1.4}
.tnm-faq p{margin:8px 0 0;color:#eadccd;line-height:1.6;font-size:.93rem}
.tnm-empty{text-align:center;padding:28px;border:1px dashed rgba(230,181,82,.35);border-radius:14px;color:#d6c6b6}
</style>
<div class="tnm-wrap">
  <section class="tnm-hero">
    <h1>Đạo Mẫu Temples Near Me in Vietnam</h1>
    <p>Looking for authentic Vietnamese Mother Goddess (Đạo Mẫu) temples near you during New Year holidays or your Vietnam trip? Tap GPS below to sort <strong>12 major sanctuaries across 6 cities</strong> by distance—complete with <strong>directions &amp; Google Maps, worship etiquette, nearby local food, where to stay, and half-day itineraries</strong>. Zero tracking: your GPS coordinates never leave your device.</p>
    <div class="tnm-controls">
      <button type="button" class="tnm-gps-btn" id="tnmGpsBtn">📍 Find Nearest Temple (GPS)</button>
      <input type="search" class="tnm-search" id="tnmSearch" placeholder="Search temple, city, local food (e.g. pho, Hue, West Lake)..." aria-label="Search temples">
    </div>
    <p class="tnm-status" id="tnmStatus" role="status" aria-live="polite">Showing all 12 curated Đạo Mẫu &amp; heritage temples across Vietnam.</p>
    <div class="tnm-pills" id="tnmPills">${cityBtnsHtml}</div>
  </section>

  <section class="tnm-list" id="tnmList">
${cardsHtml}
  </section>
  <p class="tnm-empty" id="tnmEmpty" hidden>No matching temples found. Clear your search or select "All Cities".</p>

  <section class="tnm-links">
    <h2>Go Deeper Into Đạo Mẫu Culture &amp; Travel</h2>
    <div class="tnm-cta-row">
      <a class="nut" href="${rel(TU, '/en/heritage/one-day-dao-mau-cultural-tour-hanoi-phu-tay-ho-soc-son/')}">1-Day Hanoi Cultural Tour Guide →</a>
      <a class="nut phu" href="${rel(TU, '/en/map/')}">Interactive 100 Shrines Map</a>
      <a class="nut phu" href="${rel(TU, '/en/heritage/vietnamese-temple-etiquette-dao-mau-shrines/')}">Temple Etiquette Guide</a>
      <a class="nut phu" href="${rel(TU, '/en/heritage/dao-mau-and-the-four-palaces/')}">Đạo Mẫu &amp; the Four Palaces</a>
      <a class="nut phu" href="${rel(TU, '/en/heritage/what-is-hau-dong-ceremony-structure-art-myths-vietnam/')}">What Is Hầu Đồng?</a>
      <a class="nut phu" href="${rel(TU, '/en/vietnam-spring-temple-pilgrimage-2027/')}">Spring Pilgrimage 2027</a>
    </div>
  </section>

  <section class="tnm-faq-box">
    <h2>Frequently Asked Questions</h2>
    ${faqHtml}
  </section>
</div>
<script>
(function () {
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
    var R = 6371;
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLon = (lon2 - lon1) * Math.PI / 180;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatKm(km) {
    return km < 1 ? Math.round(km * 1000) + ' m away' : km.toFixed(km < 10 ? 1 : 0) + ' km away';
  }

  function applyFilter() {
    var q = (search.value || '').trim().toLowerCase();
    var visible = 0;
    var ordered = cards.slice();
    if (userCoords) {
      ordered.sort(function (a, b) {
        return (parseFloat(a.dataset.km || '99999') - parseFloat(b.dataset.km || '99999'));
      });
      ordered.forEach(function (c) { list.appendChild(c); });
    }
    ordered.forEach(function (c) {
      var matchCity = (activeCity === 'all' || c.dataset.city === activeCity);
      var matchQ = (!q || (c.dataset.search || '').indexOf(q) !== -1);
      var show = matchCity && matchQ;
      c.hidden = !show;
      if (show) visible++;
    });
    empty.hidden = visible > 0;
    var prefix = userCoords ? 'Sorted by live GPS distance · ' : '';
    var scope = activeCity === 'all' ? 'all cities' : activeCity;
    status.textContent = prefix + 'Showing ' + visible + ' temple' + (visible === 1 ? '' : 's') + ' in ' + scope + (q ? ' matching "' + q + '"' : '') + '.';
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
    if (!navigator.geolocation) {
      status.textContent = 'GPS is not supported in this browser. Use the city filter buttons below instead.';
      return;
    }
    gpsBtn.disabled = true;
    gpsBtn.textContent = 'Locating...';
    status.textContent = 'Requesting your location locally in your browser...';
    navigator.geolocation.getCurrentPosition(function (pos) {
      userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      cards.forEach(function (c) {
        var km = haversineKm(userCoords.lat, userCoords.lng, parseFloat(c.dataset.lat), parseFloat(c.dataset.lng));
        c.dataset.km = String(km);
        var dEl = c.querySelector('.tnm-dist');
        if (dEl) { dEl.textContent = formatKm(km); dEl.hidden = false; }
      });
      gpsBtn.disabled = false;
      gpsBtn.textContent = '📍 Re-check Nearest (GPS)';
      applyFilter();
    }, function () {
      gpsBtn.disabled = false;
      gpsBtn.textContent = '📍 Find Nearest Temple (GPS)';
      status.textContent = 'Location permission was declined or unavailable. Tap your city below (Hanoi, Ninh Binh, Nam Dinh, Hue, Da Nang, HCMC).';
    }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
  });
})();
</script>`;

  ghi(TU.slice(1) + 'index.html', trang('en', TU, { en: URL_PAGE }, { title: TITLE, description: DESC, ogType: 'website' }, COVER, ld, than));
  sitemap.push({ alt: { en: URL_PAGE }, pri: '0.96', img: abs(COVER), imgTitle: TITLE });
};
