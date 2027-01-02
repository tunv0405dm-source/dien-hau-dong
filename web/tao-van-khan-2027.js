/* Trilingual Personalized Tết Đinh Mùi 2027 Prayer Generator (pure JS, local-only, 0 tracking):
   - VI: /vi/tao-van-khan-tet-2027/
   - EN: /en/tet-2027-prayer-generator/
   - ZH: /zh/tet-2027-prayer-generator/ */
module.exports = function buildTaoVanKhan2027({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  const ROUTES = {
    vi: '/vi/tao-van-khan-tet-2027/',
    en: '/en/tet-2027-prayer-generator/',
    zh: '/zh/tet-2027-prayer-generator/'
  };
  const ALT = {
    vi: DOM + ROUTES.vi,
    en: DOM + ROUTES.en,
    zh: DOM + ROUTES.zh
  };
  const COVER = '/web/img/uploads/bai25-gia-tien-cover.jpg';

  const TEMPLES = {
    vi: [
      'Phủ Tây Hồ (Hà Nội)',
      'Quần thể Phủ Dầy (Nam Định)',
      'Đền Bà Chúa Kho (Bắc Ninh)',
      'Đền Trần Nam Định',
      'Đền Bảo Hà (Lào Cai)',
      'Đền Sòng Sơn (Thanh Hóa)',
      'Đền Mẫu Đồng Đăng (Lạng Sơn)',
      'Đền Ông Hoàng Mười (Nghệ An)'
    ],
    en: [
      'Phủ Tây Hồ (Hanoi)',
      'Phủ Dầy Sanctuary (Nam Định)',
      'Bà Chúa Kho Temple (Bắc Ninh)',
      'Trần Temple (Nam Định)',
      'Bảo Hà Temple (Lào Cai)',
      'Sòng Sơn Temple (Thanh Hóa)',
      'Đồng Đăng Mother Temple (Lạng Sơn)',
      'Ông Hoàng Mười Temple (Nghệ An)'
    ],
    zh: [
      '西湖府（河内 Phủ Tây Hồ）',
      '府曳圣殿（南定 Phủ Dầy）',
      '库主圣母庙（北宁 Bà Chúa Kho）',
      '陈庙（南定 Đền Trần）',
      '保河庙（老街 Bảo Hà）',
      '松山庙（清化 Sòng Sơn）',
      '同登母庙（谅山 Đồng Đăng）',
      '十皇爷庙（义安 Ông Hoàng Mười）'
    ]
  };

  const UI = {
    vi: {
      title: 'Tạo Văn Khấn Tết Đinh Mùi 2027 & Đi Lễ Đầu Năm (Cá Nhân Hóa 1 Chạm)',
      desc: 'Công cụ tạo văn khấn Tết Đinh Mùi 2027 miễn phí: tự động điền tên tín chủ, tuổi âm, địa chỉ & tên đền phủ cho lễ Ông Công Ông Táo (30/01), Tất Niên 29 Tết (05/02), Giao Thừa, Mùng 1 (06/02) và đi lễ Tứ Phủ. Lưu cục bộ, có nút tăng giảm cỡ chữ và chế độ đọc đêm.',
      h1: 'Trình Tạo Văn Khấn Tết Đinh Mùi 2027',
      lead: 'Chọn đúng dịp lễ, điền tên tín chủ, năm sinh và địa chỉ để bài văn khấn chuẩn cổ truyền tự khớp từng chỗ trống. Mọi thông tin chỉ lưu trong trình duyệt của bạn (localStorage), tuyệt đối không gửi lên máy chủ. Lưu ý: tháng Chạp năm Bính Ngọ 2026 là tháng thiếu 29 ngày, KHÔNG có ngày 30 Tết.',
      switchLabel: 'Ngôn ngữ:',
      step1: '1. Chọn dịp lễ năm Đinh Mùi 2027',
      step2: '2. Thông tin tín chủ (lưu cục bộ trên máy bạn)',
      nameLabel: 'Họ và tên tín chủ',
      namePh: 'VD: Nguyễn Văn An',
      yearLabel: 'Năm sinh (tự tính tuổi mụ 2027)',
      addrLabel: 'Địa chỉ hiện tại (Ngụ tại)',
      addrPh: 'VD: Số 12, phố Hàng Bạc, Hoàn Kiếm, Hà Nội',
      templeLabel: 'Chọn hoặc nhập tên Đền / Phủ',
      templeCustomPh: 'Hoặc gõ tên đền/phủ khác...',
      gtModeLabel: 'Nghi thức Giao Thừa',
      gtOut: 'Ngoài trời (Lễ Tống cựu Nghênh tân)',
      gtIn: 'Trong nhà (Gia tiên & Thổ Công)',
      clearBtn: 'Xóa thông tin đã lưu',
      clearedMsg: 'Đã xóa thông tin cá nhân khỏi trình duyệt.',
      previewTitle: 'Bài văn khấn đã điền sẵn',
      fontDown: 'A-',
      fontUp: 'A+',
      nightBtn: 'Chế độ Đọc Đêm',
      dayBtn: 'Chế độ Sáng Ấm',
      copyBtn: 'Copy bài khấn 1 chạm',
      shareBtn: 'Chia sẻ link dịp lễ',
      copiedMsg: 'Đã sao chép toàn bộ bài khấn!',
      sharedMsg: 'Đã sao chép link dịp lễ (không kèm thông tin cá nhân).',
      checklistTitle: 'Checklist mâm lễ gọn nhẹ (tích chọn khi chuẩn bị)',
      privacyNote: 'Bảo mật riêng tư: Tên, năm sinh và địa chỉ chỉ lưu cục bộ trên máy của bạn và không bao giờ đưa vào link chia sẻ.',
      otherTools: 'Công cụ & bài viết liên quan Tết 2027',
      faqTitle: 'Câu hỏi thường gặp',
      ageFmt: 'tuổi mụ',
      unknownName: '[Họ tên tín chủ]',
      unknownAddr: '[Địa chỉ hiện tại]',
      defaultTemple: 'Phủ Tây Hồ (Hà Nội)',
      occasions: [
        {
          id: 'tao-quan',
          label: 'Ông Công Ông Táo (23 Chạp · 30/01/2027)',
          short: '23 tháng Chạp (30/01/2027)',
          checklist: [
            'Hương thơm, đèn nến hoặc đèn dầu nhỏ',
            'Hoa tươi (cúc vàng, hoa hồng tươi)',
            'Đĩa ngũ quả sạch, trầu cau',
            '1–3 bộ mũ áo Táo quân (vừa phải, hạn chế đốt vàng mã quá nhiều)',
            'Chén nước sạch, mâm cỗ mặn hoặc chay thanh đạm',
            'Cá chép sống (phóng sinh văn minh, không thả túi nilon xuống sông hồ)'
          ]
        },
        {
          id: 'tat-nien',
          label: 'Lễ Tất Niên (29 Tết · 05/02/2027)',
          short: '29 tháng Chạp (05/02/2027 — tháng thiếu)',
          checklist: [
            'Hương sạch, bình hoa tươi, nến',
            'Mâm ngũ quả bày gọn gàng',
            'Mâm cơm Tất Niên (chay hoặc mặn tùy gia đình)',
            'Bánh chưng, dưa hành, trà nóng, nước sạch',
            'Giấy tiền vàng mã tượng trưng tối giản (hoặc không đốt)'
          ]
        },
        {
          id: 'giao-thua',
          label: 'Giao Thừa (Đêm 29 · 05/02/2027)',
          short: 'Đêm 29 Chạp rạng Mùng 1 (05/02/2027)',
          checklist: [
            'Bàn lễ sạch đặt hướng thoáng trước cửa (lễ Ngoài trời)',
            'Hương thơm, cặp nến sáng, hoa tươi',
            'Đĩa quả, trầu cau, bánh chưng hoặc xôi gấc',
            'Nước sạch, chén trà, chút rượu lễ (hoặc trà thay rượu)',
            'Gà luộc cánh tiên hoặc mâm chay trang nghiêm'
          ]
        },
        {
          id: 'mung-1',
          label: 'Mùng 1 Tết Đinh Mùi (06/02/2027)',
          short: 'Mùng 1 tháng Giêng Đinh Mùi (06/02/2027)',
          checklist: [
            'Lau dọn ban thờ sạch sẽ, thay nước mới',
            'Hương thơm, đèn sáng, bình hoa tươi',
            'Mâm ngũ quả đầu năm, mứt/bánh kẹo tiếp lộc',
            'Mâm cơm cúng sáng Mùng 1 (chay hoặc mặn thanh tịnh)',
            'Chén trà nóng, giữ lòng bình an, hòa ái'
          ]
        },
        {
          id: 'di-le-den',
          label: 'Đi Lễ Đền Phủ Tứ Phủ Đầu Năm',
          short: 'Hành hương Tứ Phủ đầu xuân 2027',
          checklist: [
            'Trang phục kín đáo (che vai, che gối), giày dễ tháo',
            'Lễ chay gọn nhẹ: hoa tươi, trái cây sạch, bánh ngọt, nước suối',
            'Trầu cau (1–3 quả), thẻ hương vừa đủ (nhiều đền chỉ thắp 1 nén)',
            'Sớ ghi tay giản dị hoặc khấn miệng thành tâm',
            'Tiền giọt dầu bỏ đúng hòm công đức (không gài lẻ lên tượng)'
          ]
        }
      ],
      faqs: [
        {
          q: 'Vì sao Tết Đinh Mùi 2027 cúng Tất Niên vào ngày 29 tháng Chạp?',
          a: 'Theo lịch thiên văn Việt Nam, tháng Chạp năm Bính Ngọ 2026 là tháng thiếu chỉ có 29 ngày (không có ngày 30 Tết). Vì vậy chiều 29 tháng Chạp (Thứ Sáu, 05/02/2027 dương lịch) là ngày Tất Niên và đêm 29 rạng sáng Thứ Bảy 06/02/2027 là thời khắc Giao Thừa sang năm Đinh Mùi.'
        },
        {
          q: 'Thông tin họ tên, năm sinh và địa chỉ của tôi có bị lưu trên máy chủ không?',
          a: 'Không. Công cụ chạy hoàn toàn bằng JavaScript thuần ngay trong trình duyệt của bạn. Dữ liệu chỉ lưu cục bộ trong localStorage để lần sau mở lại đỡ phải gõ lại, và nút chia sẻ link chỉ đính kèm tên dịp lễ (?dip=...) chứ không bao giờ kèm thông tin cá nhân.'
        },
        {
          q: 'Đi lễ Đền Phủ Tứ Phủ đầu năm nên sắm lễ thế nào cho đúng tinh thần Đạo Mẫu?',
          a: 'Tinh thần Đạo Mẫu là kính mà không mê, trọng lòng thành hơn mâm cao cỗ đầy. Chỉ cần một đĩa hoa quả tươi, hoa sạch, trầu cau hoặc lễ chay đơn giản là đủ. Tránh gài tiền lẻ lên tay tượng hay đốt vàng mã quá nhiều gây ô nhiễm.'
        },
        {
          q: 'Nên khấn Giao Thừa ngoài trời trước hay trong nhà trước?',
          a: 'Theo lệ cổ truyền, gia đình thường làm lễ Giao Thừa ngoài trời (lễ Tống cựu Nghênh tân) trước ngay thời khắc chuyển giao năm cũ sang năm mới, sau đó mới vào trong nhà khấn Thổ Công và gia tiên.'
        }
      ]
    },
    en: {
      title: 'Tết Đinh Mùi 2027 Prayer Generator (Personalized & Respectful Guide)',
      desc: 'Free browser-only Vietnamese Tết 2027 prayer generator in English with traditional Vietnamese phonetic cadence: personalize your name, birth year, address, and shrine name for Kitchen Gods (30 Jan), New Year Eve (05 Feb, 29-day month), Day 1 (06 Feb), and Đạo Mẫu temple visits.',
      h1: 'Tết Đinh Mùi 2027 Personalized Prayer Generator',
      lead: 'Select the ritual occasion, enter your name, birth year, and address to auto-fill a respectful, ready-to-read cultural prayer in English (with traditional opening). Note: the 12th lunar month of 2026 has only 29 days — there is NO 30th lunar day. All data stays strictly in your browser (localStorage).',
      switchLabel: 'Language:',
      step1: '1. Choose a Tết 2027 occasion',
      step2: '2. Your details (stored locally in your browser only)',
      nameLabel: 'Full name',
      namePh: 'e.g. Alex Nguyen',
      yearLabel: 'Birth year (calculates lunar age for 2027)',
      addrLabel: 'Current address / City',
      addrPh: 'e.g. Tây Hồ, Hanoi, Vietnam',
      templeLabel: 'Choose or type a Đạo Mẫu shrine',
      templeCustomPh: 'Or enter another temple name...',
      gtModeLabel: 'New Year Eve setting',
      gtOut: 'Outdoors (Welcoming the New Year)',
      gtIn: 'Indoors (Ancestors & Hearth Spirit)',
      clearBtn: 'Clear saved details',
      clearedMsg: 'Cleared saved details from this browser.',
      previewTitle: 'Your ready-to-read prayer',
      fontDown: 'A-',
      fontUp: 'A+',
      nightBtn: 'Altar Night Mode',
      dayBtn: 'Warm Day Mode',
      copyBtn: 'Copy prayer (1 tap)',
      shareBtn: 'Share occasion link',
      copiedMsg: 'Prayer copied to clipboard!',
      sharedMsg: 'Occasion link copied (no personal info included).',
      checklistTitle: 'Simple offering checklist (tap to check off)',
      privacyNote: 'Privacy first: Your name, birth year, and address stay strictly in your browser localStorage and are never sent to any server or share URL.',
      otherTools: 'More Tết 2027 & Đạo Mẫu tools',
      faqTitle: 'Frequently Asked Questions',
      ageFmt: 'lunar age',
      unknownName: '[Your Full Name]',
      unknownAddr: '[Your Current Address]',
      defaultTemple: 'Phủ Tây Hồ (Hanoi)',
      occasions: [
        {
          id: 'tao-quan',
          label: 'Kitchen Gods Day (23rd Lunar · 30 Jan 2027)',
          short: '23rd day of 12th lunar month (30 Jan 2027)',
          checklist: [
            'Mild incense sticks and a small candle',
            'Fresh flowers (yellow chrysanthemums are traditional)',
            'Plate of clean seasonal fruit',
            'Clean water or warm tea',
            'Simple vegetarian or home-cooked meal',
            'If releasing carp, use clean river water and never drop plastic bags'
          ]
        },
        {
          id: 'tat-nien',
          label: 'Year-End Family Meal (29th Lunar · 05 Feb 2027)',
          short: '29th day of 12th lunar month (05 Feb 2027 — 29-day month)',
          checklist: [
            'Clean altar, fresh flowers, mild incense',
            'Five-fruit tray arranged neatly',
            'Bánh chưng (square sticky rice cake) & pickled onions',
            'Simple family meal (vegetarian or traditional)',
            'Warm tea and clean water'
          ]
        },
        {
          id: 'giao-thua',
          label: 'New Year Eve (Night of 05 Feb 2027)',
          short: 'Eve of 29th lunar month into Day 1 (05 Feb 2027)',
          checklist: [
            'Tidy table facing open sky outside the entrance (for outdoor rite)',
            'Mild incense, pair of candles, fresh flowers',
            'Fresh fruit tray and simple sweet sticky rice or bánh chưng',
            'Clean water and warm tea',
            'A calm, grateful frame of mind'
          ]
        },
        {
          id: 'mung-1',
          label: 'Tết Day 1 — Đinh Mùi (06 Feb 2027)',
          short: '1st day of Lunar Year Đinh Mùi (06 Feb 2027)',
          checklist: [
            'Fresh water and clean altar cloth',
            'Fresh flowers and gentle incense',
            'Five-fruit tray and modest sweets',
            'Morning family meal (vegetarian or home dishes)',
            'Warm tea and kind wishes for the household'
          ]
        },
        {
          id: 'di-le-den',
          label: 'Đạo Mẫu Four Palaces Shrine Visit',
          short: 'Spring pilgrimage to Mother Goddess shrines (2027)',
          checklist: [
            'Modest dress (covered shoulders and knees), easy-off shoes',
            'Simple fruit, fresh flowers, or vegetarian cakes (never mandatory for guests)',
            '1 incense stick at most (respect posted temple rules)',
            'Small donation only inside official locked boxes',
            'Quiet voice, side-gate entry, no flash photography'
          ]
        }
      ],
      faqs: [
        {
          q: 'Why is Vietnamese New Year Eve in 2027 on the 29th lunar day instead of the 30th?',
          a: 'According to the astronomical Vietnamese calendar, the 12th lunar month of Bính Ngọ 2026 has only 29 days (no 30th lunar day). Therefore, Year-End Eve falls on Friday, February 5, 2027, and Tết Day 1 is Saturday, February 6, 2027.'
        },
        {
          q: 'Does this prayer generator send my personal details to any server?',
          a: 'No. Everything runs 100% locally in your browser using pure JavaScript. Your inputs stay only inside localStorage on your device, and sharing a link only copies the occasion parameter (?dip=...).'
        },
        {
          q: 'Do international guests have to buy offerings at a Đạo Mẫu shrine?',
          a: 'No. Đạo Mẫu is a welcoming indigenous living heritage recognized by UNESCO (2016). Sincere respect, modest clothing, and quiet observation mean far more than elaborate offerings.'
        }
      ]
    },
    zh: {
      title: '2027丁未年越南春节祈福文生成器（一键填入·离线隐私）',
      desc: '免费纯前端越南2027丁未年春节与母道圣殿祈福文生成器：自动填入信众姓名、虚岁、现居地址与庙宇名称，涵盖送灶君（1月30日）、腊月二十九除夕（2月5日，无大年三十）、正月初一（2月6日）及越南四府参拜。',
      h1: '2027丁未年春节与母道祈福文生成器',
      lead: '选择祭礼场合，填入姓名、出生年份与现居地址，系统将在本地浏览器中自动生成庄重、得体的中文祈福参考文。特别提示：2026丙午年腊月为小月（29天），没有“大年三十”，腊月二十九（2027年2月5日）即为除夕。所有数据仅保存在本地 localStorage，绝不上传服务器。',
      switchLabel: '语言：',
      step1: '1. 选择2027丁未年祭礼场合',
      step2: '2. 填写信众信息（仅保存在您的浏览器本地）',
      nameLabel: '姓名',
      namePh: '例如：林明',
      yearLabel: '出生年份（自动计算2027虚岁）',
      addrLabel: '现居地址',
      addrPh: '例如：越南河内市西湖郡',
      templeLabel: '选择或输入参拜圣殿名称',
      templeCustomPh: '或手动输入其他庙宇名称...',
      gtModeLabel: '除夕祭礼形式',
      gtOut: '户外（送旧迎新仪轨）',
      gtIn: '室内（祭祖与宅神）',
      clearBtn: '清除本地信息',
      clearedMsg: '已清除本浏览器中保存的个人信息。',
      previewTitle: '已自动填好的祈福参考文',
      fontDown: 'A-',
      fontUp: 'A+',
      nightBtn: '夜间供台模式',
      dayBtn: '暖光日间模式',
      copyBtn: '一键复制全文',
      shareBtn: '分享场合链接',
      copiedMsg: '已复制全文到剪贴板！',
      sharedMsg: '已复制场合链接（不包含任何个人信息）。',
      checklistTitle: '简约供品清单（可点击勾选）',
      privacyNote: '隐私保护：您的姓名、出生年份和地址仅保存在浏览器 localStorage 中，绝不会上传服务器或写入分享链接。',
      otherTools: '更多2027春节与母道工具',
      faqTitle: '常见问题',
      ageFmt: '虚岁',
      unknownName: '【信众姓名】',
      unknownAddr: '【现居地址】',
      defaultTemple: '西湖府（河内 Phủ Tây Hồ）',
      occasions: [
        {
          id: 'tao-quan',
          label: '送灶君（腊月二十三 · 2027/01/30）',
          short: '腊月二十三（2027年1月30日）',
          checklist: [
            '清香、小烛灯',
            '鲜花（黄菊为宜）',
            '时令鲜果盘',
            '清水或热茶',
            '简约素斋或家常饭菜',
            '如放生鲤鱼，请勿将塑料袋投入河湖'
          ]
        },
        {
          id: 'tat-nien',
          label: '辞岁团圆祭（腊月二十九 · 2027/02/05）',
          short: '腊月二十九（2027年2月5日 · 腊月小月无三十）',
          checklist: [
            '清洁供台、鲜花与清香',
            '五果盘摆放整齐',
            '越南方形粽（Bánh chưng）与腌葱',
            '清淡素斋或家庭团圆饭',
            '热茶与清水'
          ]
        },
        {
          id: 'giao-thua',
          label: '除夕交岁（2027/02/05 夜间）',
          short: '腊月二十九除夕夜转正月初一（2027年2月5日）',
          checklist: [
            '门前开阔处摆设整洁供桌（户外礼）',
            '清香、对烛、鲜花',
            '鲜果盘及方形粽或红果糯米饭',
            '清水与热茶',
            '保持平和、感恩之心'
          ]
        },
        {
          id: 'mung-1',
          label: '丁未年正月初一（2027/02/06）',
          short: '丁未年正月初一（2027年2月6日）',
          checklist: [
            '更换供水、保持供台整洁',
            '清香、鲜花',
            '新年五果盘与简约茶点',
            '初一晨间素食或家常供餐',
            '热茶一杯，祈愿阖家平安和睦'
          ]
        },
        {
          id: 'di-le-den',
          label: '新春参拜越南母道四府圣殿',
          short: '2027丁未年新春母道圣殿参拜',
          checklist: [
            '着装端庄（遮肩过膝），穿易脱鞋履',
            '简约素礼：鲜花、水果或素点（游客非强制）',
            '遵照庙规适量敬香（许多古庙仅需一炷）',
            '香火随喜请放入官方功德箱',
            '低声行礼、走侧门、室内勿开闪光灯'
          ]
        }
      ],
      faqs: [
        {
          q: '为什么2027年越南除夕是腊月二十九，而不是大年三十？',
          a: '依据越南天文历法，2026丙午年腊月为小月，共29天（没有腊月三十）。因此除夕落在公历2027年2月5日（星期五），正月初一为2027年2月6日（星期六）。'
        },
        {
          q: '我填写的姓名与地址会被上传到服务器吗？',
          a: '不会。本工具采用纯前端 JavaScript 运行，个人信息仅保存在您的浏览器 localStorage 中。点击分享链接仅携带场合参数（?dip=...），不包含任何个人资料。'
        },
        {
          q: '越南母道“四府”中的“地府（Địa Phủ）”是什么含义？',
          a: '在越南母道信仰（2016年列入UNESCO人类非物质文化遗产）中，“地府（Địa Phủ）”指滋养万物、包容生息的大地母亲之域，象征生机与守护，并非传统语境中的阴森地狱。'
        }
      ]
    }
  };

  function buildPage(l) {
    const t = UI[l];
    const tu = ROUTES[l];
    const url = ALT[l];
    const altObj = { vi: ALT.vi, en: ALT.en, zh: ALT.zh };

    const clientData = JSON.stringify({
      lang: l,
      ageFmt: t.ageFmt,
      unknownName: t.unknownName,
      unknownAddr: t.unknownAddr,
      defaultTemple: t.defaultTemple,
      clearedMsg: t.clearedMsg,
      copiedMsg: t.copiedMsg,
      sharedMsg: t.sharedMsg,
      nightBtn: t.nightBtn,
      dayBtn: t.dayBtn,
      occasions: t.occasions.map(o => ({ id: o.id, short: o.short, checklist: o.checklist }))
    }).replace(/</g, '\\u003c');

    const occBtns = t.occasions.map((o, i) =>
      `<button type="button" class="vkg-occ${i === 0 ? ' is-active' : ''}" data-occ="${esc(o.id)}">${esc(o.label)}</button>`
    ).join('');

    const templeOpts = TEMPLES[l].map(name => `<option value="${esc(name)}">${esc(name)}</option>`).join('');
    const yearOpts = [];
    for (let y = 2015; y >= 1940; y--) yearOpts.push(`<option value="${y}"${y === 1995 ? ' selected' : ''}>${y}</option>`);

    const faqHtml = t.faqs.map(f =>
      `<details class="vkg-faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
    ).join('');

    const switchLinks = ['vi', 'en', 'zh'].map(k =>
      `<a class="vkg-lang${k === l ? ' is-active' : ''}" href="${rel(tu, ROUTES[k])}">${k === 'vi' ? 'VI' : (k === 'en' ? 'EN' : '中文')}</a>`
    ).join('');

    const crossLinks = l === 'vi'
      ? `<a class="nut" href="${rel(tu, '/vi/van-khan/')}">Kho 14 bài văn khấn 2027 →</a>
         <a class="nut phu" href="${rel(tu, '/vi/tra-sao-giai-han-2027/')}">Tra sao &amp; Hạn 2027</a>
         <a class="nut phu" href="${rel(tu, '/vi/xong-dat-xuat-hanh-2027/')}">Xông đất &amp; Xuất hành 2027</a>
         <a class="nut phu" href="${rel(tu, '/vi/di-le-dau-nam-2027/')}">Cẩm nang đi lễ đầu năm</a>
         <a class="nut phu" href="${rel(tu, '/hv/')}">Học viện Đạo Mẫu</a>`
      : (l === 'en'
        ? `<a class="nut" href="${rel(tu, '/en/temples-near-me/')}">Temples Near Me (GPS) →</a>
           <a class="nut phu" href="${rel(tu, '/en/vietnam-spring-temple-pilgrimage-2027/')}">Spring Pilgrimage 2027</a>
           <a class="nut phu" href="${rel(tu, '/en/heritage/one-day-dao-mau-cultural-tour-hanoi-phu-tay-ho-soc-son/')}">1-Day Hanoi Tour</a>
           <a class="nut phu" href="${rel(tu, '/en/heritage/vietnamese-temple-etiquette-dao-mau-shrines/')}">Temple Etiquette</a>`
        : `<a class="nut" href="${rel(tu, '/zh/vietnam-spring-temple-pilgrimage-2027/')}">2027春节祈福指南 →</a>
           <a class="nut phu" href="${rel(tu, '/zh/heritage/one-day-dao-mau-cultural-tour-hanoi-phu-tay-ho-soc-son/')}">河内一日文化游</a>
           <a class="nut phu" href="${rel(tu, '/zh/map/')}">100座古庙地图</a>
           <a class="nut phu" href="${rel(tu, '/zh/festivals/')}">庙会日历 2026–2028</a>`);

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

    const than = `<style>
.vkg-wrap{max-width:960px;margin:0 auto;padding:22px 16px 56px;color:#f4e9dc}
.vkg-hero{background:linear-gradient(145deg,rgba(128,24,24,.92),rgba(36,16,16,.96));border:1px solid rgba(230,181,82,.45);border-radius:18px;padding:22px 20px;margin-bottom:16px}
.vkg-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
.vkg-langs{display:flex;gap:6px;align-items:center;font-size:.86rem;color:#d6c6b6}
.vkg-lang{padding:4px 10px;border-radius:999px;border:1px solid rgba(230,181,82,.35);color:#f6dc96;text-decoration:none;font-weight:700}
.vkg-lang.is-active,.vkg-lang:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.vkg-hero h1{margin:0 0 8px;color:#f6dc96;font:700 clamp(1.42rem,3.4vw,2rem)/1.28 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.vkg-hero p{margin:0;color:#eadccd;line-height:1.62;font-size:.96rem}
.vkg-card{background:rgba(36,16,16,.9);border:1px solid rgba(230,181,82,.28);border-radius:16px;padding:18px;margin-bottom:16px}
.vkg-card h2{margin:0 0 12px;color:#f6dc96;font:700 1.15rem/1.3 var(--serif,'Noto Serif','Be Vietnam Pro',serif)}
.vkg-occs{display:flex;flex-wrap:wrap;gap:8px}
.vkg-occ{padding:9px 13px;border-radius:10px;border:1px solid rgba(230,181,82,.36);background:#1b0b0a;color:#f4e9dc;font-size:.9rem;font-weight:600;cursor:pointer;text-align:left}
.vkg-occ.is-active,.vkg-occ:hover{background:#e6b552;color:#281106;border-color:#e6b552}
.vkg-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.vkg-field label{display:block;font-size:.88rem;color:#f6dc96;font-weight:600;margin-bottom:5px}
.vkg-field input,.vkg-field select{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(230,181,82,.42);background:#1b0b0a;color:#fff;font-size:.96rem}
.vkg-field-wide{grid-column:1 / -1}
.vkg-priv{margin:10px 0 0;font-size:.84rem;color:#c9b8a6;line-height:1.5}
.vkg-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.vkg-btn{padding:10px 16px;border-radius:10px;border:0;background:#e6b552;color:#281106;font-weight:700;font-size:.94rem;cursor:pointer}
.vkg-btn:hover{filter:brightness(1.06)}
.vkg-btn-sub{padding:8px 13px;border-radius:10px;border:1px solid rgba(230,181,82,.45);background:transparent;color:#f6dc96;font-weight:600;font-size:.88rem;cursor:pointer}
.vkg-btn-sub:hover{background:rgba(230,181,82,.14)}
.vkg-paper{background:#120606;border:1px solid rgba(230,181,82,.35);border-radius:14px;padding:18px 18px;color:#f7ebd6;white-space:pre-wrap;line-height:1.78;font-size:16px;font-family:var(--serif,'Noto Serif','Be Vietnam Pro',serif);transition:background .2s,color .2s}
.vkg-paper.is-day{background:#fbf5e8;color:#2b1810;border-color:#d4b16a}
.vkg-toast{font-size:.88rem;color:#a7f3d0;min-height:1.2em}
.vkg-check{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.vkg-check label{display:flex;gap:10px;align-items:flex-start;cursor:pointer;line-height:1.5;font-size:.94rem;color:#eadccd}
.vkg-check input{margin-top:4px;accent-color:#e6b552;width:16px;height:16px;flex:none}
.vkg-faq{background:rgba(36,16,16,.86);border:1px solid rgba(230,181,82,.24);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.vkg-faq summary{cursor:pointer;font-weight:700;color:#f6dc96;line-height:1.4}
.vkg-faq p{margin:8px 0 0;color:#eadccd;line-height:1.6;font-size:.93rem}
.vkg-links{display:flex;flex-wrap:wrap;gap:10px}
</style>
<div class="vkg-wrap">
  <section class="vkg-hero">
    <div class="vkg-top">
      <span style="font-size:.86rem;color:#f6dc96;font-weight:600">Tết Đinh Mùi 2027 · 06/02/2027</span>
      <div class="vkg-langs"><span>${esc(t.switchLabel)}</span>${switchLinks}</div>
    </div>
    <h1>${esc(t.h1)}</h1>
    <p>${esc(t.lead)}</p>
  </section>

  <section class="vkg-card">
    <h2>${esc(t.step1)}</h2>
    <div class="vkg-occs" id="vkgOccs">${occBtns}</div>
    <div id="vkgGtWrap" style="margin-top:12px" hidden>
      <label style="font-size:.88rem;color:#f6dc96;font-weight:600;display:block;margin-bottom:6px">${esc(t.gtModeLabel)}</label>
      <div class="vkg-occs">
        <button type="button" class="vkg-occ is-active" data-gt="out">${esc(t.gtOut)}</button>
        <button type="button" class="vkg-occ" data-gt="in">${esc(t.gtIn)}</button>
      </div>
    </div>
  </section>

  <section class="vkg-card">
    <h2>${esc(t.step2)}</h2>
    <div class="vkg-form">
      <div class="vkg-field">
        <label for="vkgName">${esc(t.nameLabel)}</label>
        <input id="vkgName" type="text" placeholder="${esc(t.namePh)}" maxlength="80">
      </div>
      <div class="vkg-field">
        <label for="vkgYear">${esc(t.yearLabel)}</label>
        <select id="vkgYear">${yearOpts.join('')}</select>
      </div>
      <div class="vkg-field vkg-field-wide">
        <label for="vkgAddr">${esc(t.addrLabel)}</label>
        <input id="vkgAddr" type="text" placeholder="${esc(t.addrPh)}" maxlength="160">
      </div>
      <div class="vkg-field" id="vkgTempleWrap" hidden>
        <label for="vkgTemple">${esc(t.templeLabel)}</label>
        <select id="vkgTemple">${templeOpts}</select>
      </div>
      <div class="vkg-field" id="vkgTempleCustomWrap" hidden>
        <label for="vkgTempleCustom">&nbsp;</label>
        <input id="vkgTempleCustom" type="text" placeholder="${esc(t.templeCustomPh)}" maxlength="90">
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px">
      <button type="button" class="vkg-btn-sub" id="vkgClearBtn">${esc(t.clearBtn)}</button>
      <span class="vkg-priv">${esc(t.privacyNote)}</span>
    </div>
  </section>

  <section class="vkg-card">
    <h2>${esc(t.previewTitle)}</h2>
    <div class="vkg-toolbar">
      <button type="button" class="vkg-btn-sub" id="vkgFontDown" aria-label="Decrease font size">${esc(t.fontDown)}</button>
      <button type="button" class="vkg-btn-sub" id="vkgFontUp" aria-label="Increase font size">${esc(t.fontUp)}</button>
      <button type="button" class="vkg-btn-sub" id="vkgModeBtn">${esc(t.dayBtn)}</button>
      <button type="button" class="vkg-btn" id="vkgCopyBtn">${esc(t.copyBtn)}</button>
      <button type="button" class="vkg-btn" id="vkgCardBtn" style="background:linear-gradient(135deg,#f6dc96,#d49a2a)">${esc(l === 'vi' ? 'Tải ảnh lá sớ Tết 2027 (PNG)' : (l === 'en' ? 'Download 2027 Prayer Card (PNG)' : '下载2027祈愿卡片 (PNG)'))}</button>
      <button type="button" class="vkg-btn-sub" id="vkgShareBtn">${esc(t.shareBtn)}</button>
      <span class="vkg-toast" id="vkgToast" role="status" aria-live="polite"></span>
    </div>
    <div class="vkg-paper" id="vkgPaper"></div>
  </section>

  <section class="vkg-card">
    <h2>${esc(t.checklistTitle)}</h2>
    <ul class="vkg-check" id="vkgChecklist"></ul>
  </section>

  <section class="vkg-card">
    <h2>${esc(t.otherTools)}</h2>
    <div class="vkg-links">${crossLinks}</div>
  </section>

  <section class="vkg-card">
    <h2>${esc(t.faqTitle)}</h2>
    ${faqHtml}
  </section>
</div>
<script>
(function () {
  var D = ${clientData};
  var KEY = 'dm_vkg_2027_v1';
  var CAN = ['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'];
  var CHI = ['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];
  var state = { occ: D.occasions[0].id, gt: 'out', fontSize: 16, dayMode: false };

  var nameEl = document.getElementById('vkgName');
  var yearEl = document.getElementById('vkgYear');
  var addrEl = document.getElementById('vkgAddr');
  var templeEl = document.getElementById('vkgTemple');
  var templeCustomEl = document.getElementById('vkgTempleCustom');
  var templeWrap = document.getElementById('vkgTempleWrap');
  var templeCustomWrap = document.getElementById('vkgTempleCustomWrap');
  var gtWrap = document.getElementById('vkgGtWrap');
  var paper = document.getElementById('vkgPaper');
  var toast = document.getElementById('vkgToast');
  var checkEl = document.getElementById('vkgChecklist');
  var modeBtn = document.getElementById('vkgModeBtn');

  function canChi(y) {
    return CAN[y % 10] + ' ' + CHI[y % 12];
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s.name) nameEl.value = s.name;
        if (s.year) yearEl.value = String(s.year);
        if (s.addr) addrEl.value = s.addr;
        if (s.templeCustom) templeCustomEl.value = s.templeCustom;
      }
    } catch (e) {}
    try {
      var dip = new URLSearchParams(window.location.search).get('dip');
      if (dip && D.occasions.some(function (o) { return o.id === dip; })) state.occ = dip;
    } catch (e) {}
  }

  function saveLocal() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        name: nameEl.value,
        year: yearEl.value,
        addr: addrEl.value,
        templeCustom: templeCustomEl.value
      }));
    } catch (e) {}
  }

  function getInfo() {
    var y = parseInt(yearEl.value, 10) || 1995;
    var age = 2027 - y + 1;
    return {
      name: (nameEl.value || '').trim() || D.unknownName,
      year: y,
      age: age,
      cc: canChi(y),
      addr: (addrEl.value || '').trim() || D.unknownAddr,
      temple: (templeCustomEl.value || '').trim() || templeEl.value || D.defaultTemple
    };
  }

  function buildPrayerText(occId, info) {
    if (D.lang === 'vi') {
      if (occId === 'tao-quan') {
        return 'Nam mô A Di Đà Phật! (3 lần)\\n\\nCon kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.\\nCon kính lạy ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân.\\n\\nTín chủ con là: ' + info.name + ', sinh năm ' + info.year + ' (' + info.cc + ', ' + info.age + ' tuổi mụ).\\nNgụ tại: ' + info.addr + '.\\n\\nHôm nay ngày 23 tháng Chạp năm Bính Ngọ (30/01/2027 dương lịch), tín chủ chúng con thành tâm sắm sửa hương hoa, lễ vật thanh đạm, kính dâng trước án kính tiễn ngài Đông Trù Tư Mệnh Táo Phủ Thần Quân về chầu Thiên đình.\\n\\nCúi xin Tôn thần gia ân xá tội cho mọi lầm lỡ trong năm cũ, tâu trình những điều thiện lành và phù hộ độ trì cho gia đình chúng con bước sang năm Đinh Mùi 2027 luôn bình an, mạnh khỏe, hòa thuận và công việc hanh thông.\\n\\nChúng con lễ bạc tâm thành, cúi xin chứng giám.\\nNam mô A Di Đà Phật! (3 lần)';
      }
      if (occId === 'tat-nien') {
        return 'Nam mô A Di Đà Phật! (3 lần)\\n\\nCon kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.\\nCon kính lạy Hoàng thiên Hậu thổ Chư vị Tôn thần.\\nCon kính lạy ngài Bản cảnh Thành hoàng, ngài Bản xứ Thổ địa, ngài Bản gia Táo quân cùng chư vị Tôn thần.\\nCon kính lạy Tổ tiên nội ngoại họ hàng chư vị Hương linh.\\n\\nHôm nay là ngày 29 tháng Chạp năm Bính Ngọ (05/02/2027 dương lịch — tháng Chạp thiếu không có ngày 30 Tết).\\nTín chủ con là: ' + info.name + ', sinh năm ' + info.year + ' (' + info.cc + ', ' + info.age + ' tuổi mụ).\\nNgụ tại: ' + info.addr + '.\\n\\nNăm cũ sắp qua, thềm năm mới Đinh Mùi sắp tới, chúng con thành tâm sửa biện hương hoa, mâm cơm Tất Niên thanh đạm kính mời chư vị Tôn thần và gia tiên nội ngoại về thụ hưởng lễ vật, chứng giám lòng thành.\\n\\nCúi xin phù hộ cho toàn gia năm mới bình an, sức khỏe dồi dào, giữ trọn nếp nhà hiếu kính, công việc thuận lợi.\\n\\nChúng con lễ bạc tâm thành, kính cẩn bái thỉnh.\\nNam mô A Di Đà Phật! (3 lần)';
      }
      if (occId === 'giao-thua') {
        if (state.gt === 'out') {
          return 'Nam mô A Di Đà Phật! (3 lần)\\n\\nCon kính lạy Đức Đương Lai Hạ Sinh Di Lặc Tôn Phật.\\nCon kính lạy Hoàng thiên Hậu thổ Chư vị Tôn thần.\\nCon kính lạy ngài Cựu niên Đương cai Hành khiển (năm Bính Ngọ) cùng ngài Tân niên Đương cai Hành khiển (năm Đinh Mùi), ngài Đương cảnh Thành hoàng và chư vị Thổ địa, Táo quân.\\n\\nNay là thời khắc Giao Thừa đêm 29 tháng Chạp năm Bính Ngọ rạng Mùng 1 tháng Giêng năm Đinh Mùi (05–06/02/2027 dương lịch).\\nTín chủ con là: ' + info.name + ', sinh năm ' + info.year + ' (' + info.cc + ', ' + info.age + ' tuổi mụ).\\nNgụ tại: ' + info.addr + '.\\n\\nPhút thiêng liêng giao hòa trời đất, chúng con kính cẩn tiễn năm cũ Bính Ngọ, đón năm mới Đinh Mùi, thành tâm dâng hương hoa lễ vật kính mời chư vị Tôn thần chứng giám.\\n\\nKính xin ban phúc cho gia đình chúng con một năm mới an khang, trí sáng tâm an, làm ăn chân chính thuận hòa, đi đường bình an.\\n\\nNam mô A Di Đà Phật! (3 lần)';
        }
        return 'Nam mô A Di Đà Phật! (3 lần)\\n\\nCon kính lạy chín phương Trời, mười phương Chư Phật.\\nCon kính lạy Hoàng thiên Hậu thổ Chư vị Tôn thần.\\nCon kính lạy ngài Bản gia Thổ địa, Táo quân cùng chư vị Tôn thần bản xứ.\\nCon kính lạy Cao tằng Tổ khảo, Cao tằng Tổ tỷ cùng chư vị Hương linh nội ngoại.\\n\\nNay phút Giao Thừa bước sang năm Đinh Mùi 2027 (06/02/2027 dương lịch).\\nTín chủ con là: ' + info.name + ', sinh năm ' + info.year + ' (' + info.cc + ', ' + info.age + ' tuổi mụ).\\nNgụ tại: ' + info.addr + '.\\n\\nChúng con thành tâm kính mời chư vị Tôn thần và gia tiên nội ngoại về sum vầy chứng giám, phù hộ cho con cháu năm mới hiếu thuận, bình an, mạnh khỏe và công việc hanh thông.\\n\\nNam mô A Di Đà Phật! (3 lần)';
      }
      if (occId === 'mung-1') {
        return 'Nam mô A Di Đà Phật! (3 lần)\\n\\nCon kính lạy chín phương Trời, mười phương Chư Phật.\\nCon kính lạy Hoàng thiên Hậu thổ Chư vị Tôn thần.\\nCon kính lạy Tổ tiên nội ngoại hai họ.\\n\\nHôm nay là ngày Mùng 1 tháng Giêng năm Đinh Mùi (Thứ Bảy, 06/02/2027 dương lịch).\\nTín chủ con là: ' + info.name + ', sinh năm ' + info.year + ' (' + info.cc + ', ' + info.age + ' tuổi mụ).\\nNgụ tại: ' + info.addr + '.\\n\\nĐầu xuân năm mới, gia đình chúng con thành tâm dâng hương hoa trà quả, mâm cơm đầu năm kính tạ ơn trời đất và công đức sinh thành của tổ tiên.\\n\\nCúi xin phù hộ cho toàn gia năm Đinh Mùi 2027 dồi dào sức khỏe, gia đạo yên vui, tâm sáng tự chủ, gặp nhiều duyên lành trong học tập và công việc.\\n\\nChúng con lễ bạc tâm thành, cúi xin chứng giám.\\nNam mô A Di Đà Phật! (3 lần)';
      }
      return 'Nam mô A Di Đà Phật! (3 lần)\\n\\nCon kính lạy Chư Phật mười phương.\\nCon kính lạy Tam Tòa Thánh Mẫu, Mẫu Đệ Nhất Thượng Thiên, Mẫu Đệ Nhị Thượng Ngàn, Mẫu Đệ Tam Thoải Phủ, Mẫu Đệ Tứ Địa Phủ.\\nCon kính lạy Hội đồng Tứ Phủ, Chư vị Quan Lớn, Chầu Bà, Ông Hoàng, Cô, Cậu cùng Tôn thần bản điện tại ' + info.temple + '.\\n\\nHôm nay nhân dịp đầu xuân năm Đinh Mùi 2027.\\nTín chủ con là: ' + info.name + ', sinh năm ' + info.year + ' (' + info.cc + ', ' + info.age + ' tuổi mụ).\\nNgụ tại: ' + info.addr + '.\\n\\nChúng con thành tâm mang lễ chay thanh tịnh, nhất tâm chiêm bái tại ' + info.temple + '. Cúi xin các Ngài chứng giám lòng thành, soi đường chỉ lối cho con giữ tâm ngay thẳng, sống kính trên nhường dưới, biết tự chủ và làm điều thiện lành.\\n\\nKính xin gia hộ cho gia đình con bình an, khỏe mạnh và thuận lợi trên đường công danh, cuộc sống.\\n\\nCon xin đa tạ ân trên.\\nNam mô A Di Đà Phật! (3 lần)';
    }

    if (D.lang === 'en') {
      if (occId === 'tao-quan') {
        return 'Nam mô A Di Đà Phật (three times, quietly).\\n\\nWith respect, I honor the Nine Heavens, the Buddhas of the ten directions, and the Kitchen Gods (Táo Quân) who care for the home hearth.\\n\\nI am ' + info.name + ', born in ' + info.year + ' (' + info.age + ' lunar age).\\nCurrently living at: ' + info.addr + '.\\n\\nToday, on the 23rd day of the 12th lunar month (30 January 2027), I offer fresh flowers, clean fruit, and warm tea in gratitude for the past year.\\n\\nI kindly ask for forgiveness for any small shortcomings and wish for peace, good health, harmony, and steady work for my household as we approach the Year of Đinh Mùi 2027.\\n\\nWith a sincere heart and modest offering, I bow in gratitude.';
      }
      if (occId === 'tat-nien') {
        return 'Nam mô A Di Đà Phật (three times, quietly).\\n\\nWith deep respect, I honor Heaven, Earth, the local guardian spirits, and my beloved ancestors of both maternal and paternal lines.\\n\\nToday is the 29th day of the 12th lunar month (5 February 2027 — a 29-day lunar month with no 30th day).\\nI am ' + info.name + ', born in ' + info.year + ' (' + info.age + ' lunar age).\\nCurrently living at: ' + info.addr + '.\\n\\nAs the old year gently closes, I prepare this simple year-end meal, fresh flowers, and tea to express gratitude to our family roots and welcome the Lunar New Year Đinh Mùi.\\n\\nMay everyone in our family enjoy health, kindness, calm clarity, and meaningful progress in the year ahead.';
      }
      if (occId === 'giao-thua') {
        return 'Nam mô A Di Đà Phật (three times, quietly).\\n\\nSetting: ' + (state.gt === 'out' ? 'Outdoors — Welcoming the New Year' : 'Indoors — Ancestors & Hearth Spirit') + '.\\n\\nAt this sacred transition from the Year of Bính Ngọ 2026 to the Year of Đinh Mùi 2027 (night of 5–6 February 2027), I honor Heaven, Earth, the turning year guardians, and our cherished ancestors.\\n\\nI am ' + info.name + ', born in ' + info.year + ' (' + info.age + ' lunar age).\\nCurrently living at: ' + info.addr + '.\\n\\nWith gratitude for every lesson of the past year, I offer clean water, flowers, and simple fruit. May the new year bring peace of mind, good health, honest work, and safe journeys for all whom I love.';
      }
      if (occId === 'mung-1') {
        return 'Nam mô A Di Đà Phật (three times, quietly).\\n\\nToday is the First Day of Lunar New Year Đinh Mùi (Saturday, 6 February 2027).\\nI honor Heaven, Earth, the guardian spirits of this land, and our ancestors.\\n\\nI am ' + info.name + ', born in ' + info.year + ' (' + info.age + ' lunar age).\\nCurrently living at: ' + info.addr + '.\\n\\nAt the opening of spring, I offer fresh fruit, tea, and gentle incense in thankful remembrance. May this new year hold steady health, warm family harmony, clear judgment, and generous kindness toward others.';
      }
      return 'Nam mô A Di Đà Phật (three times, quietly).\\n\\nWith sincere cultural respect, I honor the Three Courts of Holy Mothers (Tam Tòa Thánh Mẫu) and the Four Palaces (Heaven, Mountains & Forests, Waters, and the nurturing Earth Palace) as well as the guardian spirits of ' + info.temple + '.\\n\\nI am ' + info.name + ', born in ' + info.year + ' (' + info.age + ' lunar age).\\nCurrently living at: ' + info.addr + '.\\n\\nVisiting ' + info.temple + ' in the spring of Đinh Mùi 2027, I come with a modest heart and peaceful intentions. May this sacred heritage inspire clarity, compassion, self-reliance, and safe, healthy paths for myself and my loved ones.';
    }

    // ZH-Hans
    if (occId === 'tao-quan') {
      return '南无阿弥陀佛！（默念三遍）\\n\\n恭敬礼敬十方三世诸佛、天地正神及东厨司命灶府神君。\\n\\n信众：' + info.name + '，生于' + info.year + '年（' + info.age + '虚岁）。\\n现居地址：' + info.addr + '。\\n\\n今逢丙午年腊月二十三（公历2027年1月30日），谨备清香鲜花、时令果茶，诚心恭送灶君。\\n\\n祈愿宽宥过去一年之微小过失，护佑阖家步入2027丁未新年健康平安、和睦顺遂、工作清朗。';
    }
    if (occId === 'tat-nien') {
      return '南无阿弥陀佛！（默念三遍）\\n\\n恭敬礼敬天地正神、本境土地宅神及内外历代先祖。\\n\\n今逢丙午年腊月二十九（公历2027年2月5日，腊月小月无三十）。\\n信众：' + info.name + '，生于' + info.year + '年（' + info.age + '虚岁）。\\n现居地址：' + info.addr + '。\\n\\n岁暮辞旧之际，谨备清淡家常供餐、鲜花茶果，感恩先辈养育庇佑，诚邀先祖归享岁礼。\\n\\n祈愿阖家新年安康、家风和睦、心境明净、诸事顺遂。';
    }
    if (occId === 'giao-thua') {
      return '南无阿弥陀佛！（默念三遍）\\n\\n形式：' + (state.gt === 'out' ? '户外除夕送旧迎新礼' : '室内祭祖与宅神礼') + '。\\n\\n今值丙午年腊月二十九除夕夜转丁未年正月初一（公历2027年2月5日至6日）。\\n信众：' + info.name + '，生于' + info.year + '年（' + info.age + '虚岁）。\\n现居地址：' + info.addr + '。\\n\\n感念旧岁一切际遇，谨献清香鲜花、清水清茶。祈愿丁未新年阖家健康平安、行事正直、旅途安顺。';
    }
    if (occId === 'mung-1') {
      return '南无阿弥陀佛！（默念三遍）\\n\\n今逢丁未年正月初一（公历2027年2月6日，星期六）。\\n恭敬礼敬天地正神与内外历代先祖。\\n\\n信众：' + info.name + '，生于' + info.year + '年（' + info.age + '虚岁）。\\n现居地址：' + info.addr + '。\\n\\n新春伊始，谨以清香、鲜果与热茶致敬感恩。祈愿新岁身心康泰、家庭和顺、保持清醒与自主，广结善缘。';
    }
    return '南无阿弥陀佛！（默念三遍）\\n\\n恭敬礼敬十方诸佛、三座圣母及越南母道四府圣殿（天府、岳府、水府以及滋养万物生息之地府 Địa Phủ），并礼敬 ' + info.temple + ' 本殿护法正神。\\n\\n信众：' + info.name + '，生于' + info.year + '年（' + info.age + '虚岁）。\\n现居地址：' + info.addr + '。\\n\\n值2027丁未年新春之际，诚心参拜 ' + info.temple + '。以“敬而不迷、信而自主”之初心，祈愿自身心怀光明、行事端正、阖家平安健康、前路顺畅。';
  }

  function render() {
    var occ = D.occasions.find(function (o) { return o.id === state.occ; }) || D.occasions[0];
    document.querySelectorAll('#vkgOccs .vkg-occ').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.occ === occ.id);
    });
    gtWrap.hidden = occ.id !== 'giao-thua';
    templeWrap.hidden = occ.id !== 'di-le-den';
    templeCustomWrap.hidden = occ.id !== 'di-le-den';
    document.querySelectorAll('#vkgGtWrap .vkg-occ').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.gt === state.gt);
    });
    var info = getInfo();
    paper.textContent = buildPrayerText(occ.id, info);
    paper.style.fontSize = state.fontSize + 'px';
    paper.classList.toggle('is-day', state.dayMode);
    modeBtn.textContent = state.dayMode ? D.nightBtn : D.dayBtn;

    checkEl.innerHTML = occ.checklist.map(function (item, idx) {
      var id = 'vkg_chk_' + occ.id + '_' + idx;
      return '<li><label for="' + id + '"><input type="checkbox" id="' + id + '"><span>' + item.replace(/</g, '&lt;') + '</span></label></li>';
    }).join('');
  }

  function showToast(msg) {
    toast.textContent = msg;
    setTimeout(function () { if (toast.textContent === msg) toast.textContent = ''; }, 2600);
  }

  function copyTxt(txt, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { showToast(msg); }).catch(function () { fallbackCopy(txt, msg); });
    } else { fallbackCopy(txt, msg); }
  }
  function fallbackCopy(txt, msg) {
    var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  document.querySelectorAll('#vkgOccs .vkg-occ').forEach(function (btn) {
    btn.addEventListener('click', function () { state.occ = btn.dataset.occ; render(); });
  });
  document.querySelectorAll('#vkgGtWrap .vkg-occ').forEach(function (btn) {
    btn.addEventListener('click', function () { state.gt = btn.dataset.gt; render(); });
  });
  [nameEl, yearEl, addrEl, templeEl, templeCustomEl].forEach(function (el) {
    el.addEventListener('input', function () { saveLocal(); render(); });
    el.addEventListener('change', function () { saveLocal(); render(); });
  });
  document.getElementById('vkgClearBtn').addEventListener('click', function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    nameEl.value = ''; addrEl.value = ''; templeCustomEl.value = ''; yearEl.value = '1995';
    render(); showToast(D.clearedMsg);
  });
  document.getElementById('vkgFontUp').addEventListener('click', function () {
    state.fontSize = Math.min(28, state.fontSize + 2); paper.style.fontSize = state.fontSize + 'px';
  });
  document.getElementById('vkgFontDown').addEventListener('click', function () {
    state.fontSize = Math.max(13, state.fontSize - 2); paper.style.fontSize = state.fontSize + 'px';
  });
  modeBtn.addEventListener('click', function () { state.dayMode = !state.dayMode; render(); });
  document.getElementById('vkgCopyBtn').addEventListener('click', function () { copyTxt(paper.textContent, D.copiedMsg); });
  document.getElementById('vkgCardBtn').addEventListener('click', function () {
    var info = getInfo();
    var occ = D.occasions.find(function (o) { return o.id === state.occ; }) || D.occasions[0];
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
    ctx.fillStyle = '#e6b552'; ctx.font = '700 28px ' + serifFont;
    ctx.fillText(D.lang === 'vi' ? 'LÁ SỚ TẾT ĐINH MÙI 2027' : (D.lang === 'en' ? 'LUNAR NEW YEAR 2027 PRAYER CARD' : '2027丁未年新春祈愿卡'), 540, 120);
    ctx.fillStyle = '#fff5e0'; ctx.font = '700 44px ' + serifFont;
    ctx.fillText(occ.label, 540, 190);
    ctx.fillStyle = '#f6dc96'; ctx.font = '600 26px ' + serifFont;
    ctx.fillText(info.name + ' · ' + info.year + ' (' + info.age + ')', 540, 245);
    ctx.beginPath(); ctx.moveTo(220, 282); ctx.lineTo(860, 282); ctx.strokeStyle = 'rgba(230,181,82,0.5)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#f6ecdf'; ctx.font = '400 25px ' + serifFont;
    var maxW = 900, lineH = 40, x0 = 90, y = 335, maxY = 1170;
    var paras = (paper.textContent || '').split(/\\n/);
    for (var pi = 0; pi < paras.length && y < maxY; pi++) {
      var p = paras[pi].trim();
      if (!p) { y += 18; continue; }
      var words = D.lang === 'zh' ? p.split('') : p.split(' ');
      var line = '';
      for (var wi = 0; wi < words.length; wi++) {
        var sep = (D.lang === 'zh' || !line) ? '' : ' ';
        var test = line + sep + words[wi];
        if (ctx.measureText(test).width > maxW && line) {
          ctx.fillText(line, x0, y); y += lineH; line = words[wi];
          if (y >= maxY) break;
        } else { line = test; }
      }
      if (line && y < maxY) { ctx.fillText(line, x0, y); y += lineH; }
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(246,220,150,0.85)'; ctx.font = '600 24px ' + serifFont;
    ctx.fillText(D.lang === 'vi' ? 'Kính mà không mê — Tin mà vẫn tự chủ' : (D.lang === 'en' ? 'Respect without superstition · Living Heritage' : '敬而不迷 · 信而自主'), 540, 1230);
    ctx.fillStyle = 'rgba(230,181,82,0.72)'; ctx.font = '600 22px system-ui,sans-serif';
    ctx.fillText('daomau.adela.com.vn', 540, 1272);
    try {
      var a = document.createElement('a');
      a.download = 'la-so-tet-2027-' + occ.id + '.png';
      a.href = cv.toDataURL('image/png');
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      showToast(D.lang === 'vi' ? 'Đã tải ảnh lá sớ Tết 2027 (PNG)!' : (D.lang === 'en' ? 'Downloaded 2027 prayer card PNG!' : '已下载祈愿卡片 PNG！'));
    } catch (e) { showToast('PNG export error'); }
  });
  document.getElementById('vkgShareBtn').addEventListener('click', function () {
    var shareUrl = window.location.origin + window.location.pathname + '?dip=' + encodeURIComponent(state.occ);
    if (navigator.share) {
      navigator.share({ title: document.title, url: shareUrl }).catch(function () { copyTxt(shareUrl, D.sharedMsg); });
    } else { copyTxt(shareUrl, D.sharedMsg); }
  });

  loadLocal();
  render();
})();
</script>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, altObj, { title: t.title, description: t.desc, ogType: 'website' }, COVER, ld, than));
  }

  ['vi', 'en', 'zh'].forEach(buildPage);
  sitemap.push({ alt: ALT, pri: '0.98', img: abs(COVER), imgTitle: UI.vi.title });
};
