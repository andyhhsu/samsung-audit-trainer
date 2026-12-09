// =========================================================================
// SES 門市知識庫｜2026年12月號（12月活動 202611020・星級禮遇 202611017・RRP 202611018）
// =========================================================================

const APP_CONFIG = {
  monthLabel: "2026年12月號",
  announcementId: "202611020 / 202611017 / 202611018",
  period: "2026/12/01 - 2026/12/31",
  title: "SES 門市知識庫｜活動規範與售價測驗平台",
  subtitle: "200題 12月活動・星級禮遇・RRP 題庫 + 10題模擬考 + 挖空記憶 + 打卡牆",
  examQuestionCount: 10,
  passScore: 100,
  gasWebAppUrl: "https://script.google.com/macros/s/AKfycbz5_qKFDfvuM9MovUpRkNUy13BorOc1ulAoWTOmxc5rMccVjJ3_mi3pqX73OrKwL-57Ag/exec"
};

const PARTNERS = [
  "張育誠", "黃上仁", "詹焜樺", "許純禎", "王禮漩",
  "李宗洋", "高建睿", "黃翊綺", "陳偉宸", "劉昱妏",
  "徐庸迪", "阮聖傑", "梁卓婷", "莊青樺", "李宜真", "other"
];

const MEMORY_CARDS = [
  {
    badge: "卡片 1 / 8",
    title: "12月異動總覽｜到期・移除與新增項目",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-red'>到期 / 12月移除</span> 11/30 結束與 12 月公告移除項目",
        color: "var(--bad)",
        body: "<ul><li><b>11/30 到期結束</b>：單筆現折 $2,000、買就送摺疊購物車袋、LINE WEBTOON（購機抽登錄至 12/1）、Samsung Rewards 2倍、11月穿戴單購優惠（雙11 7折 / 下半月最高折 $3,500）</li><li><b>12月公告已移除（原11月標示至12/31）</b>：BUNNIT 自助回收機現折 $2,000（12月活動與併用表皆移除，且星級禮遇紅字標示「Bunnit 無換購加碼優惠」；若遇持券請先向業務確認）</li><li><b>名單縮減</b>：Members 移除 Tab S11 Ultra / Tab S10+；加價購移除 Galaxy Ring 及 Buds3 Pro / Buds3 / Buds FE</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-green'>本月新增 / 調整</span> 12月主打與新制",
        color: "var(--ok)",
        body: "<ul><li>獨家買就送 (12/1-12/31)：買 <b>S26 Ultra</b> 送原廠透明保護殼</li><li>KOL 截圖現折：由 $1,000 升級為 <b>NT$2,000</b>（旗艦不含 S26 FE）</li><li>加購優惠：全月統一 <b>9折</b>；加購「主機」12 月起改為 <b>可與 Members 併用</b></li><li>聖誕加碼 (12/17-12/31)：單購 Watch8 Classic / Buds4 Pro / Buds4 / Buds3 FE <b>85折</b></li><li>7-11 ibon 平板舊換新：Tab S12U 折 $3,000 / S12+ 折 $2,000；舊換新清單新增 <b>Google Pixel</b></li></ul>"
      }
    ]
  },
  {
    badge: "卡片 2 / 8",
    title: "活動併用口訣｜主機與穿戴分流",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-blue'>主機端</span> 教育只配買就送；星讚禮大通吃",
        color: "var(--accent)",
        body: "<ul><li><b>買就送</b>：可配 KOL、加價購(主機)、星讚禮、教育/校園</li><li><b>KOL 截圖現折</b>：可配買就送、加價購(主機)、星讚禮；<b>不配教育</b></li><li><b>星讚禮(好友/入會/生日/升級)</b>：可配買就送、KOL、加價購(主機)、聖誕加碼、Members；<b>不配加價購(穿戴)與教育</b></li><li><b>教育/校園優惠</b>：僅可與「買就送、舊換新」併用</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-amber'>穿戴端</span> 聖誕 85 折 vs 加購 9 折 vs Members",
        color: "var(--warn)",
        body: "<ul><li><b>加價購「穿戴」</b>：不可與 聖誕加碼、Members、星讚禮、教育 併用</li><li><b>聖誕加碼 (85折)</b>：可配 加價購(主機)、星讚禮、舊換新；不可配 加價購(穿戴)、Members、教育</li><li><b>Samsung Members</b>：可配 加價購(主機)、星讚禮；不可配 加價購(穿戴)、聖誕加碼、教育</li></ul>"
      }
    ]
  },
  {
    badge: "卡片 3 / 8",
    title: "KOL 加碼、加價購與聖誕穿戴切換",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-purple'>KOL 加碼</span> 現折與抽獎資格差異",
        color: "var(--accent-strong)",
        body: "<ul><li><b>截圖現折 NT$2,000</b>：旗艦系列適用，<b>不含 S26 FE</b></li><li><b>抽美型購物車($1,290)</b>：旗艦系列（<b>含 S26 FE</b>），歐娜 11/30 上線抽 10 位</li><li>歐娜時程：登錄截止 2027/1/2、補件 2027/1/8、公告 2027/1/15</li><li>珊玉律師時程：登錄截止 12/1、補件 12/2、公告 12/7</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-blue'>加購 9 折</span> vs <span class='m-tag m-tag-red'>聖誕 85 折</span>",
        color: "var(--accent)",
        body: "<ul><li><b>加價購 9 折 (12/1-12/31)</b>：手機/平板/手錶可加購 Buds4 Pro / Buds4 / Buds3 FE / Fit3；手機/平板可加購 Watch8 Classic / Watch8 / Watch Ultra2 / Watch9</li><li><b>聖誕加碼 85 折 (12/17-12/31)</b>：單購 Watch8 Classic / Buds4 Pro / Buds4 / Buds3 FE 享 85 折</li><li>※ <b>Watch8 / Watch Ultra2 / Watch9 / Fit3</b> 不在聖誕 85 折名單內！</li></ul>"
      }
    ]
  },
  {
    badge: "卡片 4 / 8",
    title: "SES 星級禮遇｜舊換新與延長保固",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-green'>舊換新</span> 本月僅限超商平板 + 多裝置規則",
        color: "var(--ok)",
        body: "<ul><li><b>7-11 ibon 平板舊換新</b> (11/16-12/31，網站標示至12/25)：買 Tab S12U 折 $3,000、Tab S12+ 折 $2,000（不可與教育/舊換新加碼併用）</li><li>本月 APP 舊換新與 Bunnit 自助回收機 <b>無加碼優惠</b>；12月新增 <b>Google Pixel</b> 可換購</li><li><b>老客戶專案</b>：延保到期日 <b>14 天(含)前</b> 換購任一新機享專案回收價</li><li><b>多裝置交換</b>：不限裝置數，每支新機僅享 A(當月加碼) 與 B(專案加碼) 各一次</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-blue'>延長保固</span> 30 天登錄・15 天開通計算",
        color: "var(--accent)",
        body: "<ul><li><b>延保 1 年</b>：購機日起 <b>30 天內</b> 登錄（補件時間另計）；起始日為購機 15 天內首次開機連網日（逾 15 天以發票日計）</li><li><b>15 日內新品不良</b>：須先以原始購機資訊完成登錄，並最晚於發票購買日起 30 天內申請變更產品資訊</li></ul>"
      }
    ]
  },
  {
    badge: "卡片 5 / 8",
    title: "金額階梯｜Members・Care+・星讚禮",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-amber'>Samsung Members</span> 12月折抵金額",
        color: "var(--warn)",
        body: "<ul><li><b>$5,000</b>：Watch8 Classic</li><li><b>$4,000</b>：Watch8 / Watch Ultra2</li><li><b>$3,000</b>：Watch9</li><li><b>$2,500</b>：Tab S12 Ultra / Tab S12+</li><li><b>$2,000</b>：Tab S11 / Tab S10 FE+ / Tab S10 FE</li><li><b>$1,000</b>：Tab S10 Lite / Fit3 / Buds4 Pro</li><li><b>$800 / $500</b>：Buds4 ($800) / Buds3 FE ($500)</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-purple'>Care+・星讚禮</span> 階梯速查",
        color: "var(--accent-strong)",
        body: "<ul><li><b>Care+ 一次/分期</b>：Fold8 U/Fold8 ($1,000/4月)、Flip8 ($500/2月)、S26旗艦 ($200/1月)、A57/Watch U2/9 ($100/1月)</li><li><b>星讚禮</b>：新星(入300/生300)、銀星(入300/生500/升500)、金星(入300/生1000/升1000)</li></ul>"
      }
    ]
  },
  {
    badge: "卡片 6 / 8",
    title: "銀行分期加購・教育優惠・軟體禮",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-blue'>銀行分期加購</span> 全台智慧館（含百貨）適用",
        color: "var(--accent)",
        body: "<ul><li><b>星展銀行分期加購</b> (11/1-12/31)：<b>$490</b> 加購 45W 快充旅充頭（限量 500 名）</li><li><b>永豐銀行分期加購</b> (11/1-12/31)：<b>$399</b> 加購 25W 雙向閃充行動電源（限量 500 份）</li><li><b>適用機型與限制</b>：Z8 系列 / S26 系列(含FE) / S25 旗艦系列，須刷卡分期；<b>不得與教育／校園優惠併用</b>，可與買就送、加價購併用</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-green'>教育優惠・Tab S12 贈品・軟體禮</span>",
        color: "var(--ok)",
        body: "<ul><li><b>教育優惠</b>：平板 9 折、手錶 8 折、Fit3 與耳機 7 折；序號領取當月最後一日 23:59 到期；6 校（台大/台科大/台師大/成大/高科大/南臺）限校園序號</li><li><b>Tab S12U / S12+</b>：送多角度書本式保護套 + Photoshop 4個月、Notability 6個月、Google AI Pro 6個月</li><li><b>Z8 系列</b> Google AI Pro 6個月+5TB；<b>Watch U2/9</b> Strava 60天；跨系統 LINE 移轉限 10 天內兌換</li></ul>"
      }
    ]
  },
  {
    badge: "卡片 7 / 8",
    title: "手機 & 穿戴 RRP 速記口訣｜容量跳階公式",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-blue'>旗艦手機</span> 256G→512G (+6千)、512G→1TB (+1萬2)",
        color: "var(--accent)",
        body: "<ul><li><b>記憶起點</b>：S26 ($33,900)、S26+ ($42,900)、S26U ($49,900)、Flip8 ($38,900)、Fold8 ($59,900)、Fold8U ($65,900)</li><li><b>容量跳階全統一</b>：256G 升 512G 全部 <b>+$6,000</b>；512G 升 1TB (S26U/Fold8U) 全部 <b>+$12,000</b></li><li><b>同價巧合</b>：Fold8 (512G) ＝ Fold8U (256G) 皆為 <b>$65,900</b>；S26+ (512G) $48,900 與 S26U (256G) $49,900 只差 $1,000</li><li><b>S26 FE (8+256G)</b>：$25,900（尾數皆為 $900）</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-purple'>A系列 & 穿戴</span> 記憶階梯與 LTE 加價公式",
        color: "var(--accent-strong)",
        body: "<ul><li><b>A系列起跳價</b>：A07 ($8,090) → A17 ($10,490 / +1千升8G $11,490) → A27 ($13,490 / +1.5千升256G $14,990) → A37 ($16,990 / +1.5千升256G $18,490) → A57 ($19,990 / +2.5千升12G $22,490 / +4.5千升512G $26,990)</li><li><b>Watch9 黃金口訣</b>：BT 40mm $12,900 起跳，<b>44mm +$1,000</b>、<b>LTE +$2,000</b>（LTE 44mm = $15,900）</li><li><b>Watch Ultra2</b>：$22,900 ｜ <b>Buds</b>：4 Pro $7,490、4 $5,190、3 FE $3,990</li></ul>"
      }
    ]
  },
  {
    badge: "卡片 8 / 8",
    title: "平板 RRP 速記口訣｜5G 與鍵盤組加價公式",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-blue'>旗艦平板</span> Tab S12 Ultra / S12+ / S11 價差公式",
        color: "var(--accent)",
        body: "<ul><li><b>Tab S12 Ultra</b>：Wi-Fi 256G $46,490 起跳 → 512G <b>+$6,000</b> ($52,490) → <b>+KBD 鍵盤組統一 +$3,100</b> ($49,590 / $55,590) → <b>5G 版統一 +$4,500</b> ($50,990 / $56,990)；1TB+KBD 再 <b>+$12,000</b> ($67,590)</li><li><b>Tab S12+</b>：Wi-Fi 256G $39,490 → 512G <b>+$6,000</b> ($45,490)；<b>5G 版統一 +$4,500</b> ($43,990 / $49,990)</li><li><b>Tab S11</b>：Wi-Fi 128G $31,990 → 256G <b>+$3,000</b> ($34,990)；<b>5G 版統一 +$5,000</b> ($36,990 / $39,990)</li></ul>"
      },
      {
        heading: "<span class='m-tag m-tag-green'>入門與 FE 平板</span> Tab S10 FE+ / FE / Lite / A11+ 雙胞胎公式",
        color: "var(--ok)",
        body: "<ul><li><b>S10 FE+ & FE 雙胞胎公式</b>：8+128G Wi-Fi 起跳價（FE+ $23,490 / FE $17,490，剛好差 $6,000）；升 <b>5G 統一 +$3,000</b>（$26,490 / $20,490）；Wi-Fi 升 12+256G 統一 <b>+$4,000</b>（$27,490 / $21,490）</li><li><b>S10 Lite & A11+ 雙胞胎公式</b>：6+128G Wi-Fi 起跳價（S10 Lite $13,490 / A11+ $9,990）；升 <b>5G 統一 +$2,000</b>（$15,490 / $11,990）；Wi-Fi 升 8+256G 統一 <b>+$3,000</b>（$16,490 / $12,990）</li></ul>"
      }
    ]
  }
];

const CLOZE_ITEMS = [
  {
    title: "1. 獨家買就送與 KOL 加碼規範（12/1~12/31）",
    content: "12 月獨家買就送僅限購買 {{S26 Ultra}} 贈送原廠透明保護殼；KOL 留言截圖現折 NT$2,000 適用旗艦系列但 {{不含 S26 FE}}，而抽獎活動則 {{含 S26 FE}}；KOL 現折 {{不可}} 與教育優惠併用。"
  },
  {
    title: "2. 穿戴加價購 vs 聖誕加碼切換",
    content: "12 月加價購全月統一享 {{9折}}（本月無 Galaxy Ring，耳機改為 Buds4 Pro / Buds4 / Buds3 FE）。{{12/17~12/31}} 單購 Watch8 Classic / Buds4 Pro / Buds4 / Buds3 FE 享聖誕加碼 {{85折}}，但聖誕加碼 {{不可}} 與 Members 或加價購穿戴併用。"
  },
  {
    title: "3. Samsung Members 12 月折抵金額",
    content: "Watch8 Classic 折 {{5,000}} 元、Watch8 / Ultra2 折 {{4,000}} 元、Watch9 折 {{3,000}} 元；Tab S12 Ultra / S12+ 折 {{2,500}} 元，Tab S11 / S10 FE+ / FE 折 {{2,000}} 元；Buds4 Pro 折 1,000 元、Buds4 折 {{800}} 元、Buds3 FE 折 {{500}} 元。"
  },
  {
    title: "4. 銀行分期配件加購（全台智慧館適用）",
    content: "11/1~12/31 於全台智慧館刷卡分期購買 {{Z8 / S26(含FE) / S25}} 旗艦系列，星展銀行享 {{490}} 元加購 45W 快充旅充頭、永豐銀行享 {{399}} 元加購 25W 行動電源（各限量 {{500}} 份），皆 {{不可}} 與教育／校園優惠併用。"
  },
  {
    title: "5. 7-11 ibon 平板舊換新與本月舊換新規則",
    content: "7-11 ibon 平板舊換新購買 Tab S12 Ultra 折 {{3,000}} 元、Tab S12+ 折 {{2,000}} 元（每筆限用一組，不可與教育優惠併用）。12 月 APP 舊換新與 Bunnit 自助回收機 {{無加碼}} 優惠，可換購品牌新增 {{Google Pixel}} 手機。"
  },
  {
    title: "6. SES 星級禮遇｜延長保固與老客戶專案",
    content: "買新機享 1 年延長保固須於購買日起 {{30}} 天內完成登錄；保固起始日為發票購買日起 {{15}} 天內首次開機連網日（逾時以發票日計）。老客戶於延保到期日 {{14}} 天(含)前換購任一新機享專案回收價。"
  },
  {
    title: "7. 教育優惠・時效・星讚禮",
    content: "教育優惠為平板 {{9折}}、手錶 {{8折}}、Fit3 與耳機 {{7折}}，序號期限至領取 {{當月最後一日}} 23:59；星讚禮（好友/入會/生日/升級）於主機端可與買就送、KOL、聖誕加碼、Members 併用，但 {{不可}} 與教育優惠或加價購穿戴併用。"
  }
];

const QUESTIONS = [
  // =========================================================================
  // 一、活動併用表（23 題，含各式併用與排除陷阱）
  // =========================================================================
  {
    id: 1,
    category: "活動併用表",
    question: "顧客以「教育優惠」購買 Galaxy 平板、手錶或耳機，依據 12 月活動併用表，該筆訂單僅能與下列哪一組活動併用？",
    options: ["買就送與舊換新", "KOL 截圖現折與買就送", "Samsung Members 與星讚禮", "聖誕加碼穿戴優惠與買就送"],
    answer: 0,
    explanation: "教育／校園優惠限制最嚴格，僅可與「買就送」及「舊換新」併用，其餘 KOL、加價購、聖誕加碼、Members、星讚禮皆不可併用。"
  },
  {
    id: 2,
    category: "活動併用表",
    question: "顧客於 12/20 購買 S26 Ultra，想同時使用「獨家買就送」、「KOL 截圖現折 $2,000」與「星讚禮（生日禮）」，請問是否可行？",
    options: ["可以，三者皆可併用", "不可，KOL 現折與買就送互斥", "不可，KOL 現折與星讚禮互斥", "不可，買就送僅能單獨使用"],
    answer: 0,
    explanation: "12 月併用表：買就送、KOL、星讚禮三者在主機端皆可互相併用。"
  },
  {
    id: 3,
    category: "活動併用表",
    question: "顧客購買 S26 Ultra 並「加價購 9 折 Buds4 Pro」，同時想使用「Samsung Members 折 $1,000」折抵該耳機，請問規定為何？",
    options: ["不可併用，加價購之穿戴不可與 Members 併用", "可以併用，先打 9 折再折 $1,000", "可以併用，先折 $1,000 再打 9 折", "僅限 12/17 後才可併用"],
    answer: 0,
    explanation: "加價購需區分「主機」與「穿戴」：主機可配 Members，但被加購的「穿戴」不可與 Members、聖誕加碼、星讚禮或教育優惠併用。"
  },
  {
    id: 4,
    category: "活動併用表",
    question: "顧客買 S26+（加價購主機）同時加購 Watch8 Classic，結帳時若想在「S26+ 主機」端搭配「星讚禮生日禮 $500」，是否符合併用表？",
    options: ["可以，加價購「主機」可與星讚禮併用", "不可以，只要有加價購就全單禁用星讚禮", "不可以，星讚禮僅限單購穿戴使用", "僅限金星會員才可併用"],
    answer: 0,
    explanation: "併用表明確區分「加價購（主機）」與「加價購（穿戴）」：主機端可與買就送、KOL、聖誕加碼、Members、星讚禮併用。"
  },
  {
    id: 5,
    category: "活動併用表",
    question: "12/17～12/31「聖誕加碼穿戴優惠（85 折）」期間，顧客單購 Watch8 Classic 85 折，可以與下列哪一項優惠併用？",
    options: ["星讚禮（含好友/入會/生日/升級）與舊換新", "Samsung Members 折價券", "加價購（穿戴）9 折優惠", "教育／校園優惠"],
    answer: 0,
    explanation: "聖誕加碼可與「買就送、舊換新、加價購（主機）、星讚禮」併用；不可與「加價購（穿戴）、Members、教育／校園優惠」併用。"
  },
  {
    id: 6,
    category: "活動併用表",
    question: "顧客想在 12/20 單買 Buds4 Pro，同時套用「聖誕加碼 85 折」與「Samsung Members $1,000 折抵」，請問是否可行？",
    options: ["不可併用，聖誕加碼與 Members 互斥", "可以併用，先 85 折再折 $1,000", "可以併用，先折 $1,000 再 85 折", "僅限金星會員可併用"],
    answer: 0,
    explanation: "依據 12 月併用表，聖誕加碼（85折）與 Samsung Members 明確不可併用。"
  },
  {
    id: 7,
    category: "活動併用表",
    question: "顧客同時持有「Samsung Members 折價券」與「星讚禮（如入會禮 $300）」，購買單品時兩者是否可以併用？",
    options: ["可以，Members 與星讚禮可併用", "不可，Members 不可與任何禮券併用", "僅限平板品項可併用", "僅限手錶品項可併用"],
    answer: 0,
    explanation: "12 月併用表中，Samsung Members 與星讚禮（好友/入會/生日/升級）為「V」可併用。"
  },
  {
    id: 8,
    category: "活動併用表",
    question: "關於「星讚禮（入會禮、生日禮、升級禮）」內部的併用規定，下列何者正確？",
    options: ["入會禮、生日禮、升級禮彼此可併用", "三者每月僅能擇一使用", "生日禮不可與升級禮併用", "入會禮僅能與好友卡併用"],
    answer: 0,
    explanation: "星讚禮（入會禮、生日禮、升級禮）可互相併用，也可與多數主機／穿戴活動（不含教育優惠及加價購穿戴）併用。"
  },
  {
    id: 9,
    category: "活動併用表",
    question: "顧客使用「永豐銀行」或「星展銀行」分期加購配件（$399 行動電源 / $490 旅充頭），是否可與「教育／校園優惠」併用？",
    options: ["不可併用", "可以併用", "僅星展可併用", "僅永豐可併用"],
    answer: 0,
    explanation: "銀行分期加購配件（星展 45W 旅充頭 / 永豐 25W 行動電源）皆明確規定不得與教育／校園優惠併用。"
  },
  {
    id: 10,
    category: "活動併用表",
    question: "顧客參加「7-11 ibon 舊機換新機（平板）」折抵購買 Tab S12 Ultra，請問該折扣可否與「教育／校園優惠」併用？",
    options: ["不可併用，7-11 ibon 優惠券不得與教育／校園優惠同時使用", "可以，兩者皆適用平板", "僅 Tab S12 Ultra 可併用，S12+ 不可", "可併用但每筆限用兩組"],
    answer: 0,
    explanation: "7-11 ibon 平板舊換新明確規定不可與「舊換新加碼／BUNNIT／教育／校園優惠」併用。"
  },
  {
    id: 11,
    category: "活動併用表",
    question: "顧客購買 S26+（KOL 截圖現折 $2,000）並同時「加價購 9 折 Watch9」，請問「KOL 現折」與「加價購（主機）」是否可併用？",
    options: ["可以，KOL 與加價購（主機）可併用", "不可，KOL 與加價購全面互斥", "僅限 S26 Ultra 可併用", "僅限加購耳機時可併用"],
    answer: 0,
    explanation: "12 月併用表：KOL 與加價購（主機）為「V」可併用（但加價購穿戴端仍依穿戴規則，且兩者皆不可配教育優惠）。"
  },
  {
    id: 12,
    category: "活動併用表",
    question: "依據 12 月活動併用表與 KOL 活動注意事項，「KOL 合作活動（現折 $2,000）」是否可與「教育／校園優惠」併用？",
    options: ["不可併用，KOL 活動不得與教育／校園優惠併用", "可以併用，兩者皆可疊加折抵", "僅限 6 所合作校園序號可併用", "僅限歐娜 KOL 活動可併用"],
    answer: 0,
    explanation: "KOL 加碼活動明確規定不得與教育／校園優惠併用。"
  },
  {
    id: 13,
    category: "活動併用表",
    question: "顧客購買 Tab S12+ 並於同筆訂單加購「Fit3（9 折）」，此時想在「Tab S12+」使用「Samsung Members 折 $2,500」，是否可行？",
    options: ["可以，Members 與加價購（主機）可併用", "不可，只要有加價購就不可用 Members", "不可，Tab S12+ 沒有 Members 優惠", "僅能擇一使用"],
    answer: 0,
    explanation: "併用表中，Samsung Members 與「加價購（主機）」可併用；只有「加價購（穿戴）」不可用 Members。"
  },
  {
    id: 14,
    category: "活動併用表",
    question: "顧客購買 Tab S12+ 並於同筆訂單加購「Fit3（享加價購 9 折）」，若想針對被加購的「Fit3」再疊加使用「Samsung Members 折 $1,000」，是否可行？",
    options: ["不可，加價購（穿戴）與 Members 互斥", "可以，9 折後再折 $1,000", "僅 Fit3 可以，耳機不行", "12/17 後才可併用"],
    answer: 0,
    explanation: "加價購的「穿戴」項目不可與 Samsung Members、聖誕加碼、星讚禮或教育優惠併用。"
  },
  {
    id: 15,
    category: "活動併用表",
    question: "顧客購買 S26 Ultra，同筆加購 Buds4 Pro（9 折），並於結帳時搭配「星讚禮（入會禮 $300）」，星讚禮是折在主機還是耳機？是否可併用？",
    options: ["主機端可併用星讚禮；加價購穿戴端不可與星讚禮併用", "主機與穿戴皆可併用星讚禮", "全單皆不可使用星讚禮", "僅限購買 Fold8 系列才可併用"],
    answer: 0,
    explanation: "星讚禮可與「加價購（主機）」併用，不可與「加價購（穿戴）」併用。"
  },
  {
    id: 16,
    category: "活動併用表",
    question: "下列哪一項活動在 12 月併用表中「可以」與「教育／校園優惠」同時使用？",
    options: ["買就送", "KOL 加碼折價", "Samsung Members 折抵", "聖誕加碼 85 折"],
    answer: 0,
    explanation: "教育／校園優惠僅能與「買就送」及「舊換新」併用。"
  },
  {
    id: 17,
    category: "活動併用表",
    question: "顧客以「教育優惠（9 折）」購買 Galaxy Tab S12 Ultra，是否仍可獲得 12 月購機買就送的「多角度書本式保護套」？",
    options: ["可以，教育優惠可與買就送併用", "不可，教育優惠無任何贈品", "須加價 $490 才可獲得", "僅限 6 校校園序號可獲得"],
    answer: 0,
    explanation: "12 月併用表：買就送與教育／校園優惠為「V」可併用，故 Tab S12 Ultra 使用教育優惠仍可獲贈多角度書本式保護套。"
  },
  {
    id: 18,
    category: "活動併用表",
    question: "顧客於 12/20（聖誕加碼期間）購買 Watch8 Classic，想同時享受「聖誕加碼 85 折」與「星讚禮（生日禮）」，請問是否合規？",
    options: ["可以，聖誕加碼與星讚禮可併用", "不可，聖誕加碼不可併用任何禮券", "不可，星讚禮僅限手機使用", "僅限 12/25 當日可併用"],
    answer: 0,
    explanation: "12 月併用表：聖誕加碼穿戴優惠與星讚禮為「V」可併用。"
  },
  {
    id: 19,
    category: "活動併用表",
    question: "顧客於 12/20 單購「Watch8 Classic（享聖誕加碼 85 折）」並作為主機加購「Buds4（享加價購 9 折）」，依據 12 月活動併用表，「加價購之主機」與「聖誕加碼優惠」的標示為何？",
    options: ["V（可併用）", "X（不可併用）", "僅限 Buds 系列為 V", "僅限金星會員為 V"],
    answer: 0,
    explanation: "12 月併用表中，「加價購之主機」與「聖誕加碼優惠」為「V」可併用；「加價購之穿戴」與「聖誕加碼優惠」則為「X」不可併用。"
  },
  {
    id: 20,
    category: "活動併用表",
    question: "12 月活動併用表中，「KOL 合作活動」與「Samsung Members」交叉格標示為「-」，原因為何？",
    options: ["KOL 適用於手機旗艦，Members 適用於穿戴與平板，兩者對象不同且不交叉", "兩者可針對同一台 S26 Ultra 疊加折抵", "Members 可折抵 S26 Ultra $2,500", "KOL 可折抵 Tab S12 Ultra $2,000"],
    answer: 0,
    explanation: "12 月 KOL 針對旗艦手機（不含 S26 FE），Samsung Members 針對指定穿戴與平板（無手機項目）。"
  },
  {
    id: 21,
    category: "教育優惠與星讚禮",
    question: "顧客使用「12 月刮刮樂購物金」折抵商品時，結帳金額與面額的規定為何？",
    options: ["結帳金額須高於購物金面額", "結帳金額可等於或低於面額，不找零", "僅限折抵配件，不可折抵主機", "可使用至 2027/01/31"],
    answer: 0,
    explanation: "刮刮樂購物金使用期限至 2026/12/31 止，且結帳金額必須高於購物金面額。"
  },
  {
    id: 22,
    category: "活動併用表",
    question: "顧客購買 Tab S12+ 5G，使用「教育優惠 9 折」後，還能再疊加「Samsung Members $2,500」嗎？",
    options: ["不可以，教育優惠與 Members 互斥", "可以，先 9 折再折 $2,500", "可以，先折 $2,500 再 9 折", "僅限 Tab S12 Ultra 可疊加"],
    answer: 0,
    explanation: "教育／校園優惠與 Samsung Members 明確不可併用。"
  },
  {
    id: 23,
    category: "活動併用表",
    question: "顧客在 12 月購買 Z Fold8，欲使用「KOL 截圖現折 $2,000」，同時搭配「星展銀行分期加購 $490 45W 旅充頭」，是否可行？",
    options: ["可以，Z Fold8 同時符合 KOL 現折與星展分期配件加購資格，兩者可併用", "不可，KOL 與銀行加購互斥", "不可，Z Fold8 不在星展加購名單", "僅限獨立門市可如此搭配"],
    answer: 0,
    explanation: "Z Fold8 同時符合 KOL 現折（旗艦不含 S26 FE）及星展/永豐分期配件加購（Z8 / S26含FE / S25 系列，全台智慧館皆適用）。"
  },

  // =========================================================================
  // 二、12月活動規範（30 題）
  // =========================================================================
  {
    id: 24,
    category: "買就送與LINE移轉",
    question: "12 月「獨家買就送（12/1~12/31）」活動，購買哪一款指定機型可獲贈原廠透明保護殼（EF-QS948CTEGWW）？",
    options: ["僅限 Galaxy S26 Ultra", "Galaxy S26 全系列（含 S26+ / S26）", "Galaxy Z Fold8 Ultra / Fold8", "Galaxy S26 Ultra 與 Z Flip8"],
    answer: 0,
    explanation: "12 月獨家買就送僅限「Galaxy S26 Ultra」，贈送原廠透明保護殼乙個。"
  },
  {
    id: 25,
    category: "買就送與LINE移轉",
    question: "原 iPhone 用戶於全通路購買 Z8 或 S26 旗艦系列參加「跨系統 LINE 資料無痛移轉」活動，取得序號後須於幾天內兌換？",
    options: ["10 天內", "7 天內", "14 天內", "30 天內"],
    answer: 0,
    explanation: "跨系統 LINE 移轉活動（即日起~12/31）規定，序號獲得後須於 10 天內完成兌換。"
  },
  {
    id: 26,
    category: "KOL 加碼",
    question: "12 月「KOL 加碼活動（12/1~12/31）」提供指定機型留言截圖現場折抵多少元？",
    options: ["NT$2,000", "NT$1,500", "NT$3,000", "NT$1,000"],
    answer: 0,
    explanation: "KOL 活動期間出示指定留言截圖，購買適用旗艦機型可現場現折 NT$2,000。"
  },
  {
    id: 27,
    category: "KOL 加碼",
    question: "關於 12 月 KOL 加碼活動中「Galaxy S26 FE」的適用資格，下列何者正確？",
    options: ["不可使用截圖現折 $2,000，但可參加抽獎", "可用截圖現折 $2,000，也可參加抽獎", "可用截圖現折 $2,000，但不可抽獎", "現折與抽獎皆不適用"],
    answer: 0,
    explanation: "KOL 截圖現折 $2,000 適用旗艦系列「不含 S26 FE」；而抽獎活動（美型購物車）則「含 S26 FE」。"
  },
  {
    id: 28,
    category: "KOL 加碼",
    question: "12 月 KOL「歐娜（11/30 上線）」抽獎活動將抽出幾位中獎者？獎品為何？",
    options: ["10 位，美型購物車（價值 $1,290）", "5 位，摺疊購物車袋", "20 位，45W 旅充頭", "10 位，25W 行動電源"],
    answer: 0,
    explanation: "歐娜 KOL 活動抽出 10 位獲得美型購物車（價值 $1,290）。"
  },
  {
    id: 29,
    category: "KOL 加碼",
    question: "關於「歐娜」KOL 抽獎活動的登錄截止、補件截止與中獎公告日期，下列何者完全正確？",
    options: ["登錄 2027/1/2、補件 2027/1/8、公告 2027/1/15", "登錄 2026/12/31、補件 2027/1/5、公告 2027/1/10", "登錄 2026/12/1、補件 12/2、公告 12/7", "登錄 2027/1/5、補件 2027/1/12、公告 2027/1/20"],
    answer: 0,
    explanation: "歐娜抽獎時程：登錄截止 2027/1/2、補件截止 2027/1/8、中獎公告 2027/1/15。"
  },
  {
    id: 30,
    category: "KOL 加碼",
    question: "「珊玉律師」KOL 抽獎活動的登錄截止、補件截止與中獎公告日期分別為何？",
    options: ["登錄截止 12/1、補件 12/2、公告 12/7", "登錄截止 12/15、補件 12/20、公告 12/25", "登錄截止 2027/1/2、補件 1/8、公告 1/15", "登錄截止 12/10、補件 12/12、公告 12/18"],
    answer: 0,
    explanation: "珊玉律師時程為登錄截止 12/1、補件截止 12/2、中獎公告 12/7。"
  },
  {
    id: 31,
    category: "Care+ 保險",
    question: "12 月（8/11~12/31）加購 Samsung Care+，購買「Z Fold8 Ultra / Z Fold8」選擇「一次交付」與「分期交付」優惠分別為何？",
    options: ["一次交付送悠遊卡 $1,000 ／ 分期享首 4 個月免保費", "一次交付送悠遊卡 $500 ／ 分期享首 2 個月免保費", "一次交付送悠遊卡 $1,500 ／ 分期享首 6 個月免保費", "一次交付送悠遊卡 $200 ／ 分期享首 1 個月免保費"],
    answer: 0,
    explanation: "Z Fold8 Ultra / Z Fold8 加購 Care+：一次交付贈悠遊卡 $1,000；分期交付享首 4 個月免保費。"
  },
  {
    id: 32,
    category: "Care+ 保險",
    question: "購買「Z Flip8」加購 Samsung Care+，「一次交付」與「分期交付」的優惠分別為何？",
    options: ["一次交付悠遊卡 $500 ／ 分期首 2 個月免保費", "一次交付悠遊卡 $1,000 ／ 分期首 4 個月免保費", "一次交付悠遊卡 $200 ／ 分期首 1 個月免保費", "一次交付悠遊卡 $100 ／ 分期首 1 個月免保費"],
    answer: 0,
    explanation: "Z Flip8 Care+：一次交付送悠遊卡 $500；分期享首 2 個月免保費。"
  },
  {
    id: 33,
    category: "Care+ 保險",
    question: "購買「S26 旗艦系列」與「A57 5G / Watch Ultra2 / Watch9」加購 Care+，一次交付悠遊卡與分期免保費分別為多少？",
    options: ["S26 旗艦 $200（首1月）／ A57 及手錶 $100（首1月）", "S26 旗艦 $500（首2月）／ A57 及手錶 $200（首1月）", "S26 旗艦 $300（首2月）／ A57 及手錶 $100（首2月）", "S26 旗艦與 A57 皆為 $200（首1月）"],
    answer: 0,
    explanation: "Care+：S26 旗艦為悠遊卡 $200 / 首 1 個月免保費；A57 5G 與 Watch Ultra2 / Watch9 為悠遊卡 $100 / 首 1 個月免保費。"
  },
  {
    id: 34,
    category: "加價購與聖誕加碼",
    question: "12 月「加購優惠（12/1~12/31）」所有適用穿戴品項全月統一享幾折？",
    options: ["9 折", "85 折", "8 折", "7 折"],
    answer: 0,
    explanation: "12 月加購優惠取消 11 月雙11 分段折數，全月統一享 9 折。"
  },
  {
    id: 35,
    category: "加價購與聖誕加碼",
    question: "12 月加購優惠中，購買「手錶」主機可加購下列哪一組穿戴品項享 9 折？",
    options: ["Buds4 Pro / Buds4 / Buds3 FE / Fit3", "Watch8 Classic / Watch8 / Watch Ultra2", "Galaxy Ring / Buds3 Pro", "所有平板與手錶皆可"],
    answer: 0,
    explanation: "12 月手錶主機可加購「Buds4 Pro / Buds4 / Buds3 FE / Fit3」；手機與平板除了上述耳機/手環外，還可加購指定 Watch。本月加購無 Galaxy Ring。"
  },
  {
    id: 36,
    category: "加價購與聖誕加碼",
    question: "12 月加購優惠中，購買「手機或平板」欲加購手錶享 9 折，適用哪幾款手錶？",
    options: ["Watch8 Classic / Watch8 / Watch Ultra2 / Watch9", "僅限 Watch9 與 Watch Ultra2", "僅限 Watch8 Classic 與 Watch8", "僅限 Watch9 BT 版"],
    answer: 0,
    explanation: "手機／平板可加購 Watch8 Classic / Watch8 / Watch Ultra2 / Watch9 享 9 折。"
  },
  {
    id: 37,
    category: "加價購與聖誕加碼",
    question: "「聖誕加碼穿戴優惠」的活動期間與折扣分別為何？",
    options: ["12/17～12/31，單購指定穿戴享 85 折", "12/1～12/31，加價購享 85 折", "12/20～12/25，單購享 8 折", "12/17～12/31，全系列手錶與耳機皆 85 折"],
    answer: 0,
    explanation: "聖誕加碼穿戴優惠期間為 12/17～12/31，單購指定穿戴享 85 折。"
  },
  {
    id: 38,
    category: "加價購與聖誕加碼",
    question: "下列哪一款穿戴裝置「不在」12/17～12/31 聖誕加碼 85 折的適用名單內？",
    options: ["Watch Ultra2", "Watch8 Classic", "Buds4 Pro", "Buds4"],
    answer: 0,
    explanation: "聖誕加碼 85 折僅限：Watch8 Classic、Buds4 Pro、Buds4、Buds3 FE；Watch Ultra2、Watch9、Watch8、Fit3 均不在 85 折名單內。"
  },
  {
    id: 39,
    category: "Music Studio 5 與影音禮",
    question: "12 月購買「Music Studio 5（11/1~12/31）」享有什麼優惠？",
    options: ["現折 NT$2,000", "現折 NT$1,000", "贈送原廠保護殼", "享 85 折優惠"],
    answer: 0,
    explanation: "Music Studio 5 於 11/1～12/31 期間享現折 $2,000 優惠。"
  },
  {
    id: 40,
    category: "Music Studio 5 與影音禮",
    question: "購買「Z Fold8 Ultra / Z Fold8 / Z Flip8」贈送的「Google AI Pro」福利內容為何？",
    options: ["Google AI Pro 6 個月免費 + 5TB 雲端空間", "Google AI Pro 3 個月免費 + 2TB 雲端空間", "Google AI Pro 12 個月免費 + 5TB 雲端空間", "Google AI Pro 6 個月免費（無雲端空間）"],
    answer: 0,
    explanation: "Z8 系列購機（即日起~2027/8/1）享 Google AI Pro 6 個月 + 5TB 雲端空間。"
  },
  {
    id: 41,
    category: "Music Studio 5 與影音禮",
    question: "12 月購買「Tab S12 Ultra / Tab S12+（12/1~12/31）」，隨附贈品與軟體訂閱福利包含哪些？",
    options: ["多角度書本式保護套 + Photoshop 4個月、Notability 6個月、Google AI Pro 6個月", "鍵盤保護套 + Photoshop 6個月、GoodNotes 6個月", "多角度書本式保護套 + Strava 60天", "僅贈送原廠透明保護殼"],
    answer: 0,
    explanation: "Tab S12U / S12+ 12 月贈「多角度書本式保護套」及 Photoshop 4 個月、Notability 6 個月、Google AI Pro 6 個月。"
  },
  {
    id: 42,
    category: "Music Studio 5 與影音禮",
    question: "購買「Watch Ultra2 / Watch9」可獲得哪一項運動軟體免費試用？",
    options: ["Strava 免費試用 60 天", "Strava 免費試用 30 天", "Nike Run Club 90 天", "Garmin Connect 60 天"],
    answer: 0,
    explanation: "Watch Ultra2 / Watch9（即日起~2027/7/31）贈送 Strava 免費試用 60 天。"
  },
  {
    id: 43,
    category: "Samsung Members",
    question: "12 月 Samsung Members（12/1~12/31）中，手錶「Watch8 Classic」、「Watch8 / Ultra2」、「Watch9」的折抵金額分別為何？",
    options: ["$5,000 ／ $4,000 ／ $3,000", "$4,000 ／ $3,000 ／ $2,000", "$5,000 ／ $3,000 ／ $2,000", "$6,000 ／ $4,000 ／ $3,000"],
    answer: 0,
    explanation: "12 月 Members 手錶：Watch8 Classic $5,000、Watch8 / Watch Ultra2 $4,000、Watch9 $3,000。"
  },
  {
    id: 44,
    category: "Samsung Members",
    question: "12 月 Samsung Members 中，平板「Tab S12 Ultra / S12+」與「Tab S11 / S10 FE+ / S10 FE」的折抵金額分別為何？",
    options: ["S12U/S12+ 折 $2,500；S11/S10 FE+/FE 折 $2,000", "S12U/S12+ 折 $3,000；S11/S10 FE+/FE 折 $2,500", "S12U/S12+ 折 $2,000；S11/S10 FE+/FE 折 $1,500", "S12U/S12+ 折 $2,500；S11 折 $2,500"],
    answer: 0,
    explanation: "12 月 Members 平板：Tab S12U / S12+ 折 $2,500；Tab S11 / S10 FE+ / S10 FE 折 $2,000；Tab S10 Lite 折 $1,000。"
  },
  {
    id: 45,
    category: "Samsung Members",
    question: "12 月 Samsung Members 中，「Tab S11 Ultra」與「Tab S10+」是否仍有折價券？",
    options: ["無，12 月已從 Members 名單移除", "有，Tab S11 Ultra 折 $3,000", "有，Tab S10+ 折 $2,500", "僅限百貨門市仍有提供"],
    answer: 0,
    explanation: "12 月 Members 已移除 Tab S11 Ultra 與 Tab S10+。"
  },
  {
    id: 46,
    category: "Samsung Members",
    question: "12 月 Samsung Members 中，「Fit3」、「Buds4 Pro」、「Buds4」、「Buds3 FE」的折抵金額依序為何？",
    options: ["$1,000 ／ $1,000 ／ $800 ／ $500", "$1,000 ／ $1,500 ／ $1,000 ／ $500", "$500 ／ $1,000 ／ $800 ／ $500", "$1,000 ／ $1,200 ／ $800 ／ $300"],
    answer: 0,
    explanation: "12 月 Members：Tab S10 Lite、Fit3、Buds4 Pro 折 $1,000；Buds4 折 $800；Buds3 FE 折 $500。"
  },
  {
    id: 47,
    category: "銀行分期加購",
    question: "關於「星展 $490 加購 45W 旅充頭」與「永豐 $399 加購 25W 行動電源」，適用門市、機型與限量各為何？",
    options: ["全台智慧館（含百貨）適用，限 Z8 / S26(含FE) / S25 系列，各限量 500 份", "僅限獨立門市適用，限 Z8 與 S26 Ultra，各限量 300 份", "全台智慧館適用，全機型手機皆可加購，各限量 500 份", "僅限百貨門市適用，限 Z8 / S26 系列，各限量 300 份"],
    answer: 0,
    explanation: "星展（$490 45W 旅充頭）與永豐（$399 25W 行動電源）皆為全台智慧館適用，限分期購買 Z8 / S26(含FE) / S25 系列，各限量 500 份。"
  },
  {
    id: 48,
    category: "教育優惠與星讚禮",
    question: "12 月教育優惠（10/1~12/31）的各品項折扣率為何？",
    options: ["平板 9 折、手錶 8 折、Fit3 與耳機 7 折", "平板 85 折、手錶 8 折、耳機 75 折", "平板 9 折、手錶 85 折、耳機 7 折", "全品項統一 8 折"],
    answer: 0,
    explanation: "教育優惠折扣率：平板 9 折、手錶 8 折、Fit3 與耳機 7 折。"
  },
  {
    id: 49,
    category: "教育優惠與星讚禮",
    question: "教育優惠序號的使用期限計算方式為何？",
    options: ["至領取「當月最後一日」23:59 止", "領取日起算 30 天內", "領取日起算 14 天內", "統一至 2026/12/31 止"],
    answer: 0,
    explanation: "教育優惠序號有效期限為「領取當月最後一日 23:59 止」。"
  },
  {
    id: 50,
    category: "教育優惠與星讚禮",
    question: "星讚禮「新星／銀星／金星」的生日禮金依序為多少元？",
    options: ["新星 $300 ／ 銀星 $500 ／ 金星 $1,000", "新星 $300 ／ 銀星 $300 ／ 金星 $500", "新星 $200 ／ 銀星 $500 ／ 金星 $1,000", "新星 $500 ／ 銀星 $800 ／ 金星 $1,200"],
    answer: 0,
    explanation: "星讚禮：新星(入會300/生日300)、銀星(入會300/生日500/升級500)、金星(入會300/生日1000/升級1000)。"
  },
  {
    id: 51,
    category: "教育優惠與星讚禮",
    question: "星讚禮的「升級禮」發放對象與金額為何？",
    options: ["銀星升級禮 $500、金星升級禮 $1,000", "新星 $300、銀星 $500、金星 $1,000", "僅金星有升級禮 $1,000", "銀星 $300、金星 $500"],
    answer: 0,
    explanation: "銀星享升級禮 $500、金星享升級禮 $1,000，新星僅有入會禮 $300 與生日禮 $300。"
  },
  {
    id: 52,
    category: "教育優惠與星讚禮",
    question: "關於星讚禮「三星好友卡」的認定與會員權益，下列何者正確？",
    options: ["2018 年至今無登錄送資料者，僅享「期間限定禮遇」，無入會禮與生日禮", "全年皆可領取入會禮 $300 與生日禮 $300", "僅限 12/17～12/31 期間綁定才可獲得好友卡", "可同時領取升級禮 $500 與期間限定禮遇"],
    answer: 0,
    explanation: "依據 12 月活動公告第 11–12 頁：綁定之三星帳號自 2018 年至今無登錄送相關資料者，會級為「三星好友卡」，僅享期間限定禮遇，無法享有入會禮及生日禮優惠。"
  },

  // =========================================================================
  // 三、SES 星級禮遇（12月 202611017，共 19 題）
  // =========================================================================
  {
    id: 53,
    category: "星級禮遇｜舊換新",
    question: "12 月「7-11 ibon 平板舊換新（11/16~12/31）」寄件回收舊平板或筆電，購買 Tab S12 Ultra 與 Tab S12+ 分別可折抵多少元？",
    options: ["Tab S12 Ultra 折 NT$3,000 ／ Tab S12+ 折 NT$2,000", "Tab S12 Ultra 折 NT$2,500 ／ Tab S12+ 折 NT$2,000", "Tab S12 Ultra 折 NT$4,000 ／ Tab S12+ 折 NT$3,000", "兩款皆統一折 NT$2,000"],
    answer: 0,
    explanation: "7-11 ibon 平板舊換新：買 Tab S12 Ultra 折 NT$3,000、Tab S12+ 折 NT$2,000（網站雖標示至 12/25，使用延長至 12/31）。"
  },
  {
    id: 54,
    category: "星級禮遇｜舊換新",
    question: "關於 7-11 ibon 平板舊換新折價券的使用規範，下列敘述何者「錯誤」？",
    options: ["每筆訂單最多可使用兩組折價券疊加折抵", "不可與舊換新加碼／BUNNIT／教育／校園優惠併用", "若顧客辦理退貨，該折價券不予補發", "適用指定購機期間延長至 2026/12/31"],
    answer: 0,
    explanation: "7-11 ibon 平板舊換新「每筆訂單限用一組」，不可疊加兩組。"
  },
  {
    id: 55,
    category: "星級禮遇｜舊換新",
    question: "12 月份「APP 舊換新」及「Bunnit 自助回收機」是否有提供換購加碼優惠？",
    options: ["皆無換購加碼優惠", "APP 舊換新加碼 $2,000，Bunnit 無加碼", "Bunnit 加碼 $2,000，APP 無加碼", "兩者皆加碼 $1,500"],
    answer: 0,
    explanation: "12 月星級禮遇（202611017）第 1 頁明確公告：「本月僅有超商舊換新平板換購優惠，APP 舊換新及 Bunnit 自助回收機無換購加碼優惠」，且 12 月活動公告（202611020）與併用表亦已移除 BUNNIT 項目（原 11 月公告雖曾標示至 12/31，實務若遇既有持券顧客建議先向業務確認）。"
  },
  {
    id: 56,
    category: "星級禮遇｜舊換新",
    question: "12 月舊換新可換購品牌清單中，新增了哪一個品牌的手機？",
    options: ["Google Pixel 手機", "Sony Xperia 手機", "Nothing Phone", "ASUS Zenfone"],
    answer: 0,
    explanation: "12 月可換購清單新加入「Google Pixel 手機」。"
  },
  {
    id: 57,
    category: "星級禮遇｜舊換新",
    question: "使用 S26 指定舊機換購時，三星舊手機必須是哪一個世代以後的機型？",
    options: ["S10 / Note10 以後", "S20 / Note20 以後", "S8 / Note8 以後", "S22 / S21 以後"],
    answer: 0,
    explanation: "指定舊機需為 S10/N10 以後（S9/Note9 之前不能換購）、Ax2、Tab S4、Watch5 之後。"
  },
  {
    id: 58,
    category: "星級禮遇｜舊換新",
    question: "智慧館「老客戶專案」規定，於智慧館購機並完成延長保固登錄審核成功者，於延長保固到期日前幾天（含）換購任一新機可享專案回收價？",
    options: ["14 天（含）前", "7 天（含）前", "30 天（含）前", "15 天（含）前"],
    answer: 0,
    explanation: "老客戶須於延長保固到期日「14 天（含）前」換購任一新機，方可享專案回收價。"
  },
  {
    id: 59,
    category: "星級禮遇｜舊換新",
    question: "關於星級禮遇「多裝置交換」通用規則（註：12 月 APP 舊換新無加碼，本題考制度規範），顧客一次拿多台舊機換購 1 支新機，下列何者正確？",
    options: ["不限裝置數量，但每支新機僅享 A(當月舊換新加碼) 與 B(專案加碼) 各一次，最高折至 0 元", "最多限 2 台舊機，且每台舊機都可重複領加碼金", "最多限 3 台舊機，折抵超過新機價格可退現金", "僅能 1 換 1，不可多台換 1 台"],
    answer: 0,
    explanation: "多裝置交換通用制度為不限裝置數量，每支新機的 A(當月加碼) 與 B(專案加碼) 各僅加碼一次，最高折抵至零元為止。（註：12 月份 APP 舊換新及 Bunnit 自助回收機無換購加碼優惠。）"
  },
  {
    id: 60,
    category: "星級禮遇｜延長保固",
    question: "購買指定新機享「延長保固 1 年」，顧客最晚須於購買日起幾天內完成登錄？",
    options: ["30 天內", "15 天內", "14 天內", "7 天內"],
    answer: 0,
    explanation: "延長保固須於購買日起 30 天內完成登錄，補件時間另計。"
  },
  {
    id: 61,
    category: "星級禮遇｜延長保固",
    question: "關於「延長保固起始日」的計算方式，下列何者正確？",
    options: ["發票購買日起 15 天內首次開機連網日；若逾 15 天則以發票日計", "一律以發票購買日當天起算", "以完成網頁登錄審核通過日當天起算", "發票購買日起 30 天後自動起算"],
    answer: 0,
    explanation: "保固起始日為發票購買日起 15 天內首次開機連網日；超過 15 天未連網則以發票日為起始日。"
  },
  {
    id: 62,
    category: "星級禮遇｜延長保固",
    question: "顧客購機後於「15 日內發生新品不良（DOA）」換新機時，延長保固應如何處理？",
    options: ["須先以原始購機資訊完成登錄，並最晚於發票購買日起 30 天內申請變更產品資訊", "等拿到新品後再重新首次登錄即可，不用登錄舊機", "新品不良換機後即自動喪失延長保固資格", "須於換機後 7 天內重新購買延保"],
    answer: 0,
    explanation: "15 日內新品不良須先以原始購機資訊登錄，最晚於發票購買日起 30 天內申請變更產品資訊。"
  },
  {
    id: 63,
    category: "星級禮遇｜綜合",
    question: "顧客於 12/20 透過 7-11 ibon 寄出舊平板，取得 Tab S12+ 換購折價券 $2,000，若他同時具有學生身分，能再打教育優惠 9 折嗎？",
    options: ["不能，7-11 ibon 舊換新不可與教育／校園優惠併用", "可以，先 9 折再折 $2,000", "可以，先折 $2,000 再 9 折", "僅 Tab S12 Ultra 可併用"],
    answer: 0,
    explanation: "7-11 ibon 平板舊換新不可與「舊換新加碼／BUNNIT／教育／校園」併用。"
  },
  {
    id: 64,
    category: "星級禮遇｜綜合",
    question: "顧客持符合 12 月可回收清單的「Google Pixel 手機」與「Galaxy 平板」各 1 台，想同時舊換新折抵 1 支 S26 Ultra，是否符合 12 月規則？",
    options: ["符合，12 月新增 Google Pixel 可換購，且多裝置交換不限台數", "不符合，Google Pixel 尚未納入回收名單", "不符合，平板與手機不可混搭換購", "最多只能折抵 1 台舊機"],
    answer: 0,
    explanation: "12 月可換購清單加入 Google Pixel 手機，且多裝置交換不限裝置數量。"
  },
  {
    id: 65,
    category: "星級禮遇｜綜合",
    question: "老客戶當初在智慧館購買 S24 Ultra 並完成延保登錄（延保至 2026/12/31 到期），他最晚必須在哪一天之前來換購新機才享有「老客戶專案回收價」？",
    options: ["2026/12/17（含）前", "2026/12/31 當天", "2026/12/01 前", "2026/12/24 前"],
    answer: 0,
    explanation: "老客戶專案需於「延長保固到期日 14 天（含）前」換購任一新機。"
  },
  {
    id: 66,
    category: "星級禮遇｜綜合",
    question: "顧客 12/1 購買 S26 Ultra，直到 12/20 才首次開機連網，請問他的「延長保固」起始日應從哪一天起算？",
    options: ["12/1（發票購買日）", "12/20（首次開機連網日）", "12/31（當月底）", "喪失延長保固資格"],
    answer: 0,
    explanation: "保固起始日為發票購買日起「15 天內」首次開機連網日；逾 15 天則以「發票日」計。"
  },
  {
    id: 67,
    category: "星級禮遇｜綜合",
    question: "顧客於 12/1 購買 S26 Ultra 並於 12/5 首次開機連網，且在 12/25 完成延長保固登錄，則其「延長保固起始日」應從哪一天起算？",
    options: ["12/5（首次開機連網日）", "12/1（發票購買日）", "12/25（完成登錄日）", "2027/1/1（次月一日）"],
    answer: 0,
    explanation: "12/5 在發票日起 15 天內首次連網，且於 30 天內完成登錄，故以 12/5 起算。"
  },
  {
    id: 68,
    category: "星級禮遇｜綜合",
    question: "7-11 ibon 平板舊換新回收的舊裝置範圍包含哪些？",
    options: ["舊平板或舊筆電", "僅限三星品牌平板", "僅限 iPad 與三星平板", "所有手機、平板、手錶皆可"],
    answer: 0,
    explanation: "7-11 ibon 平板舊換新為寄件回收「舊平板或筆電」。"
  },
  {
    id: 69,
    category: "星級禮遇｜綜合",
    question: "7-11 ibon 平板舊換新活動網頁雖標示購機至 12/25，但實際延長至哪一天？",
    options: ["2026/12/31", "2027/01/15", "2026/12/28", "無延長，12/25 準時結束"],
    answer: 0,
    explanation: "12 月星級禮遇公告指出：網站標示至 12/25，實際使用延長至 12/31。"
  },
  {
    id: 70,
    category: "星級禮遇｜綜合",
    question: "顧客購買 Tab S12 Ultra（$46,490）欲使用「7-11 ibon 舊換新折 $3,000」，同時他有 2 組序號，能否一起折 $6,000？",
    options: ["不能，每筆交易限用一組", "可以，最多兩組", "可以，不限組數折到 0 元", "僅限 S12 Ultra 鍵盤組可用兩組"],
    answer: 0,
    explanation: "7-11 ibon 平板舊換新每筆限用一組序號。"
  },
  {
    id: 71,
    category: "星級禮遇｜綜合",
    question: "（制度規則題）雖然 12 月 APP 舊換新無提供加碼優惠，但依星級禮遇「多裝置交換」通用規則，若於有加碼活動月份，顧客拿 3 台舊手機換購 1 支新機時，當月加碼（A）與專案加碼（B）最多可領幾次？",
    options: ["每支新機 A 與 B 各僅加碼一次", "每台舊機各加碼一次（共 3 次）", "僅能擇 A 或 B 其中之一", "最多兩台舊機可領加碼（共 2 次）"],
    answer: 0,
    explanation: "星級禮遇「多裝置交換」通用規則為：不限舊裝置數量，但每支新機的 A（當月舊換新加碼）與 B（專案加碼）各僅加碼一次，最高折抵至零元為止。（註：12 月份 APP 舊換新及 Bunnit 自助回收機無換購加碼優惠，本題測驗通用制度規範。）"
  },

  // =========================================================================
  // 四、12月綜合情境與實務計算（16 題，活動與星級禮遇共 87 題）
  // =========================================================================
  {
    id: 72,
    category: "情境實務試算",
    question: "顧客於 12/20 購買 S26 Ultra (12+512G, $55,900)，並出示 KOL 留言截圖與星讚禮生日禮（銀星 $500），門市現場折抵後金額為多少？",
    options: ["$53,400", "$53,900", "$54,400", "$55,400"],
    answer: 0,
    explanation: "S26 Ultra 可併用 KOL 現折 $2,000 與星讚禮銀星生日禮 $500：$55,900 - $2,000 - $500 = $53,400（另可獲贈原廠透明保護殼）。"
  },
  {
    id: 73,
    category: "情境實務試算",
    question: "顧客於 12/22 想單買「Buds4 Pro（$7,490）」，手上有「Samsung Members $1,000」與「聖誕加碼 85 折」，請問哪一種方案對顧客最划算？",
    options: ["聖誕加碼 85 折（實付約 $6,367），且兩者不可併用", "Samsung Members 折 $1,000（實付 $6,490），比 85 折更划算", "兩者疊加實付 $5,367", "加價購 9 折（$6,741）最划算"],
    answer: 0,
    explanation: "聖誕加碼 85 折與 Members 不可併用。Buds4 Pro 85 折為 $7,490 × 0.85 = $6,366.5（約 $6,367），優於 Members 折 $1,000（$6,490）。"
  },
  {
    id: 74,
    category: "情境實務試算",
    question: "顧客於 12/22 單買「Watch8 Classic BT（$16,990）」，手上有「Samsung Members $5,000」與「聖誕加碼 85 折」，哪一種方案最划算？",
    options: ["Samsung Members 折 $5,000（實付 $11,990），優於 85 折的 $14,442", "聖誕加碼 85 折（實付 $14,442）", "兩者可併用，實付 $9,442", "教育優惠 8 折再折 $5,000"],
    answer: 0,
    explanation: "Watch8 Classic 85 折僅省 $2,549（實付 $14,442），而 Members 直折 $5,000（實付 $11,990），且兩者不可併用，故用 Members 最划算！"
  },
  {
    id: 75,
    category: "情境實務試算",
    question: "顧客於 12/18 單買「Buds3 FE（$3,990）」，比較「聖誕加碼 85 折」與「Samsung Members $500」，哪個更便宜？",
    options: ["聖誕加碼 85 折（實付 $3,392，省 $598）", "Members 折 $500（實付 $3,490）", "兩者金額完全相同", "兩者可併用實付 $2,892"],
    answer: 0,
    explanation: "Buds3 FE 85 折為 $3,990 × 0.85 = $3,391.5（省 $598.5），優於 Members 折 $500（$3,490）。"
  },
  {
    id: 76,
    category: "情境實務試算",
    question: "顧客以「教育優惠」購買 Watch9 BT 44mm（$13,900）與 Buds4（$5,190），不搭其他任何活動，總價為多少？",
    options: ["$14,753", "$16,227", "$15,272", "$17,181"],
    answer: 0,
    explanation: "教育優惠手錶 8 折（13,900×0.8 = 11,120）、耳機 7 折（5,190×0.7 = 3,633），合計 $14,753。"
  },
  {
    id: 77,
    category: "情境實務試算",
    question: "顧客於 12/10 購買 S26（256G, $33,900）並加價購「Buds4 Pro（原價 $7,490）」享 9 折，請問耳機加購價為多少？",
    options: ["$6,741", "$6,367", "$6,490", "$5,992"],
    answer: 0,
    explanation: "12 月加價購全月統一 9 折：$7,490 × 0.9 = $6,741。"
  },
  {
    id: 78,
    category: "情境實務試算",
    question: "顧客在 12/20 買 S26（$33,900），同時也想帶一組 Watch8 Classic BT（$16,990），店員應建議他「加價購 9 折」還是讓手錶走「聖誕加碼 85 折」？",
    options: ["讓手錶單購走聖誕加碼 85 折（約 $14,442），比加價購 9 折（$15,291）更省", "一律走加價購 9 折最划算", "加價購 9 折可再疊加 85 折", "手錶不適用聖誕加碼"],
    answer: 0,
    explanation: "12/17-12/31 期間 Watch8 Classic 聖誕 85 折（$14,442）比加價購 9 折（$15,291）便宜；若有 Members $5,000 折抵（$11,990）更省。"
  },
  {
    id: 79,
    category: "情境實務試算",
    question: "顧客於 12/15 購買「Tab S12 Ultra Wi-Fi 512G（$52,490）」，使用「7-11 ibon 平板舊換新折 $3,000」並搭配「星讚禮金星生日禮 $1,000」，請問現場折抵後金額為多少？",
    options: ["$48,490", "$49,490", "$45,990", "$47,241"],
    answer: 0,
    explanation: "7-11 ibon 舊換新（$3,000）與星讚禮金星生日禮（$1,000）折抵：$52,490 - $3,000 - $1,000 = $48,490。"
  },
  {
    id: 80,
    category: "情境實務試算",
    question: "顧客在百貨門市刷「星展銀行」分期購買 Z Flip8，是否符合「$490 加購 45W 快充旅充頭」活動資格？",
    options: ["符合，星展與永豐分期配件加購為全台智慧館（含百貨）適用", "不符合，該加購活動不適用百貨門市", "不符合，Z Flip8 不在適用機型名單內", "須單筆消費滿 $50,000 才可加購"],
    answer: 0,
    explanation: "銀行分期加購配件（星展 45W 旅充頭 $490 / 永豐 25W 行動電源 $399）為「全台智慧館」適用，Z8 系列符合資格。"
  },
  {
    id: 81,
    category: "情境實務試算",
    question: "顧客在 12/5 拿到「教育優惠序號」，預計 1/2 再來門市買平板，請問序號還有效嗎？",
    options: ["無效，序號期限至領取當月最後一日（12/31）23:59 止", "有效，可保留 30 天至 1/4", "有效，全學期皆可使用", "可申請延長至 1/15"],
    answer: 0,
    explanation: "教育優惠序號期限為領取「當月最後一日 23:59 止」，跨月即失效。"
  },
  {
    id: 82,
    category: "情境實務試算",
    question: "台大學生拿一般教育優惠序號來門市要買 Tab S12+，店員應如何提醒？",
    options: ["台大屬於 6 所指定校園之一，僅能申請「校園序號」", "一般教育序號與校園序號皆可通用", "台大生改用 KOL 折價即可", "台大生可同時併用教育與校園序號"],
    answer: 0,
    explanation: "台大、台科大、台師大、成大、高科大、南臺科大這 6 校僅能申請校園序號。"
  },
  {
    id: 83,
    category: "情境實務試算",
    question: "顧客從 iPhone 跳槽，12/10 在智慧館購買 S26 Ultra，當場取得跨系統 LINE 移轉序號，他最晚要在哪一天前完成兌換？",
    options: ["2026/12/20 前", "2026/12/31 前", "2027/01/09 前", "2026/12/17 前"],
    answer: 0,
    explanation: "跨系統 LINE 移轉序號規定於「獲得後 10 天內」兌換。"
  },
  {
    id: 84,
    category: "情境實務試算",
    question: "顧客 12/1 購買 Tab S12+ Wi-Fi 256G（$39,490），使用「Samsung Members 折 $2,500」與「星讚禮入會禮 $300」，現場實付多少？還能拿多角度書本式保護套嗎？",
    options: ["實付 $36,690，且仍可獲得多角度書本式保護套", "實付 $36,690，但用 Members 就沒有保護套", "實付 $36,990，Members 與星讚禮不可併用", "Tab S12+ Wi-Fi 不適用 Members"],
    answer: 0,
    explanation: "Members ($2,500) 與星讚禮 ($300) 可併用：$39,490 - $2,500 - $300 = $36,690，且 Tab S12+ 購機贈保護套與軟體訂閱禮不受影響。"
  },
  {
    id: 85,
    category: "情境實務試算",
    question: "顧客購買「Watch Ultra2（$22,900）」，12/20 單買可享聖誕加碼 85 折嗎？若改用 Samsung Members 可折多少？",
    options: ["不可享聖誕 85 折（不在名單內）；用 Members 可折 $4,000（實付 $18,900）", "可享聖誕 85 折；Members 折 $5,000", "不可享聖誕 85 折；Members 折 $3,000", "兩者皆可且可併用"],
    answer: 0,
    explanation: "Watch Ultra2 不在聖誕 85 折名單（僅 W8C、Buds4 Pro、Buds4、Buds3 FE），但單購可使用 Members 折 $4,000。"
  },
  {
    id: 86,
    category: "情境實務試算",
    question: "一般顧客（非教育資格）想買「Watch9 LTE 44mm（$15,900）」，於 12/20 同時單購 Buds4（$5,190），兩件各自的最佳單品方案為何？",
    options: ["Watch9 用 Members 折 $3,000（$12,900）；Buds4 用 Members 折 $800（$4,390）", "Watch9 與 Buds4 一起走聖誕 85 折", "買 Watch9 加價購 Buds4 打 9 折（$4,671）最便宜", "Watch9 用 Members 折 $3,000（$12,900）；Buds4 走聖誕 85 折（約 $4,412）"],
    answer: 0,
    explanation: "Watch9 不在聖誕 85 折內，單購用 Members 折 $3,000（$12,900）；Buds4 用 Members 折 $800（$4,390）比聖誕 85 折（$4,412）和加價購 9 折（$4,671）更便宜！（註：若具教育優惠資格，手錶 8 折 $12,720、耳機 7 折 $3,633 會更優惠。）"
  },
  {
    id: 87,
    category: "情境實務試算",
    question: "門市銷售「2026 Galaxy 教育優惠」訂單後，最晚須於幾天內回填線上表單並上傳實體學生證／教職員證正本與領取序號信件照片？",
    options: ["7 日內", "14 日內", "30 日內", "當月月底前"],
    answer: 0,
    explanation: "依據 12 月活動公告教育優惠 FAQ：門市須於銷售 7 日內回填線上表單，並上傳實體學生證／教職員證正本＋領取序號信件照片供審核認列。"
  },

  // =========================================================================
  // 五、RRP 建議售價（2026年12月 202611018，共 60 題：手機25 + 穿戴8 + 平板27）
  // 已維持排除：Xcover6 pro (6+128G)、Tab A11 LTE/Wifi (4+64G)、S25 Ultra (12+256G)、S25 (12+256GB)、Watch8 系列
  // =========================================================================
  {
    id: 88,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26 Ultra (16+1TB) 的建議售價為多少？",
    options: ["$67,900", "$65,900", "$69,900", "$63,900"],
    answer: 0,
    explanation: "Galaxy S26 Ultra (16+1TB) 建議售價為 $67,900。"
  },
  {
    id: 89,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26 Ultra (12+512G) 的建議售價為多少？",
    options: ["$55,900", "$53,900", "$57,900", "$49,900"],
    answer: 0,
    explanation: "Galaxy S26 Ultra (12+512G) 建議售價為 $55,900。"
  },
  {
    id: 90,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26 Ultra (12+256G) 的建議售價為多少？",
    options: ["$49,900", "$47,900", "$51,900", "$48,900"],
    answer: 0,
    explanation: "Galaxy S26 Ultra (12+256G) 建議售價為 $49,900。"
  },
  {
    id: 91,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26+ (12+512G) 的建議售價為多少？",
    options: ["$48,900", "$46,900", "$49,900", "$42,900"],
    answer: 0,
    explanation: "Galaxy S26+ (12+512G) 建議售價為 $48,900。"
  },
  {
    id: 92,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26+ (12+256G) 的建議售價為多少？",
    options: ["$42,900", "$40,900", "$44,900", "$39,900"],
    answer: 0,
    explanation: "Galaxy S26+ (12+256G) 建議售價為 $42,900。"
  },
  {
    id: 93,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26 (12+512G) 的建議售價為多少？",
    options: ["$39,900", "$37,900", "$42,900", "$33,900"],
    answer: 0,
    explanation: "Galaxy S26 (12+512G) 建議售價為 $39,900。"
  },
  {
    id: 94,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26 (12+256G) 的建議售價為多少？",
    options: ["$33,900", "$31,900", "$35,900", "$29,900"],
    answer: 0,
    explanation: "Galaxy S26 (12+256G) 建議售價為 $33,900。"
  },
  {
    id: 95,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy S26 FE (8+256G) 的建議售價為多少？",
    options: ["$25,900", "$23,900", "$27,900", "$24,990"],
    answer: 0,
    explanation: "Galaxy S26 FE (8+256G) 建議售價為 $25,900。"
  },
  {
    id: 96,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy Z Fold8 Ultra (16+1TB) 的建議售價為多少？",
    options: ["$83,900", "$79,900", "$85,900", "$71,900"],
    answer: 0,
    explanation: "Galaxy Z Fold8 Ultra (16+1TB) 建議售價為 $83,900。"
  },
  {
    id: 97,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy Z Fold8 Ultra (12+512G) 的建議售價為多少？",
    options: ["$71,900", "$69,900", "$73,900", "$65,900"],
    answer: 0,
    explanation: "Galaxy Z Fold8 Ultra (12+512G) 建議售價為 $71,900。"
  },
  {
    id: 98,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy Z Fold8 Ultra (12+256G) 的建議售價為多少？",
    options: ["$65,900", "$63,900", "$67,900", "$59,900"],
    answer: 0,
    explanation: "Galaxy Z Fold8 Ultra (12+256G) 建議售價為 $65,900。"
  },
  {
    id: 99,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy Z Fold8 (12+512G) 的建議售價為多少？",
    options: ["$65,900", "$63,900", "$67,900", "$59,900"],
    answer: 0,
    explanation: "Galaxy Z Fold8 (12+512G) 建議售價為 $65,900。"
  },
  {
    id: 100,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy Z Fold8 (12+256G) 的建議售價為多少？",
    options: ["$59,900", "$57,900", "$61,900", "$65,900"],
    answer: 0,
    explanation: "Galaxy Z Fold8 (12+256G) 建議售價為 $59,900。"
  },
  {
    id: 101,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy Z Flip8 (12+512G) 的建議售價為多少？",
    options: ["$44,900", "$42,900", "$46,900", "$38,900"],
    answer: 0,
    explanation: "Galaxy Z Flip8 (12+512G) 建議售價為 $44,900。"
  },
  {
    id: 102,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy Z Flip8 (12+256G) 的建議售價為多少？",
    options: ["$38,900", "$36,900", "$40,900", "$44,900"],
    answer: 0,
    explanation: "Galaxy Z Flip8 (12+256G) 建議售價為 $38,900。"
  },
  {
    id: 103,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A57 5G (12+512G) 的建議售價為多少？",
    options: ["$26,990", "$24,990", "$22,490", "$28,990"],
    answer: 0,
    explanation: "Galaxy A57 5G (12+512G) 建議售價為 $26,990。"
  },
  {
    id: 104,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A57 5G (12+256G) 的建議售價為多少？",
    options: ["$22,490", "$20,990", "$19,990", "$24,490"],
    answer: 0,
    explanation: "Galaxy A57 5G (12+256G) 建議售價為 $22,490。"
  },
  {
    id: 105,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A57 5G (8+256G) 的建議售價為多少？",
    options: ["$19,990", "$18,490", "$21,990", "$22,490"],
    answer: 0,
    explanation: "Galaxy A57 5G (8+256G) 建議售價為 $19,990。"
  },
  {
    id: 106,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A37 5G (8+256G) 的建議售價為多少？",
    options: ["$18,490", "$16,990", "$19,990", "$17,490"],
    answer: 0,
    explanation: "Galaxy A37 5G (8+256G) 建議售價為 $18,490。"
  },
  {
    id: 107,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A37 5G (8+128G) 的建議售價為多少？",
    options: ["$16,990", "$15,490", "$18,490", "$14,990"],
    answer: 0,
    explanation: "Galaxy A37 5G (8+128G) 建議售價為 $16,990。"
  },
  {
    id: 108,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A27 5G (8+256G) 的建議售價為多少？",
    options: ["$14,990", "$13,490", "$16,990", "$15,990"],
    answer: 0,
    explanation: "Galaxy A27 5G (8+256G) 建議售價為 $14,990。"
  },
  {
    id: 109,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A27 5G (8+128G) 的建議售價為多少？",
    options: ["$13,490", "$11,990", "$14,990", "$12,490"],
    answer: 0,
    explanation: "Galaxy A27 5G (8+128G) 建議售價為 $13,490。"
  },
  {
    id: 110,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A17 5G (8+128G) 的建議售價為多少？",
    options: ["$11,490", "$10,490", "$12,490", "$13,490"],
    answer: 0,
    explanation: "Galaxy A17 5G (8+128G) 建議售價為 $11,490。"
  },
  {
    id: 111,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A17 5G (6+128G) 的建議售價為多少？",
    options: ["$10,490", "$9,490", "$11,490", "$8,990"],
    answer: 0,
    explanation: "Galaxy A17 5G (6+128G) 建議售價為 $10,490。"
  },
  {
    id: 112,
    category: "RRP｜手機",
    question: "【RRP 12月】Galaxy A07 5G (4+128G) 的建議售價為多少？",
    options: ["$8,090", "$7,490", "$8,990", "$9,090"],
    answer: 0,
    explanation: "Galaxy A07 5G (4+128G) 建議售價為 $8,090。"
  },
  {
    id: 113,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Watch Ultra2 的建議售價為多少？",
    options: ["$22,900", "$21,900", "$23,900", "$18,990"],
    answer: 0,
    explanation: "Galaxy Watch Ultra2 建議售價為 $22,900。"
  },
  {
    id: 114,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Watch9 LTE 44mm 的建議售價為多少？",
    options: ["$15,900", "$14,900", "$13,900", "$16,900"],
    answer: 0,
    explanation: "Galaxy Watch9 LTE 44mm 建議售價為 $15,900。"
  },
  {
    id: 115,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Watch9 BT 44mm 的建議售價為多少？",
    options: ["$13,900", "$12,900", "$14,900", "$15,900"],
    answer: 0,
    explanation: "Galaxy Watch9 BT 44mm 建議售價為 $13,900。"
  },
  {
    id: 116,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Watch9 LTE 40mm 的建議售價為多少？",
    options: ["$14,900", "$13,900", "$15,900", "$12,900"],
    answer: 0,
    explanation: "Galaxy Watch9 LTE 40mm 建議售價為 $14,900。"
  },
  {
    id: 117,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Watch9 BT 40mm 的建議售價為多少？",
    options: ["$12,900", "$11,900", "$13,900", "$14,900"],
    answer: 0,
    explanation: "Galaxy Watch9 BT 40mm 建議售價為 $12,900。"
  },
  {
    id: 118,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Buds4 Pro 的建議售價為多少？",
    options: ["$7,490", "$6,990", "$7,990", "$5,190"],
    answer: 0,
    explanation: "Galaxy Buds4 Pro 建議售價為 $7,490。"
  },
  {
    id: 119,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Buds4 的建議售價為多少？",
    options: ["$5,190", "$4,990", "$5,490", "$3,990"],
    answer: 0,
    explanation: "Galaxy Buds4 建議售價為 $5,190。"
  },
  {
    id: 120,
    category: "RRP｜穿戴",
    question: "【RRP 12月】Galaxy Buds3 FE 的建議售價為多少？",
    options: ["$3,990", "$3,490", "$4,490", "$2,990"],
    answer: 0,
    explanation: "Galaxy Buds3 FE 建議售價為 $3,990。"
  },
  {
    id: 121,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12 Ultra 5G (512G) 的建議售價為多少？",
    options: ["$56,990", "$54,990", "$50,990", "$52,490"],
    answer: 0,
    explanation: "Galaxy Tab S12 Ultra 5G (512G) 建議售價為 $56,990。"
  },
  {
    id: 122,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12 Ultra 5G (256G) 的建議售價為多少？",
    options: ["$50,990", "$49,990", "$52,490", "$46,490"],
    answer: 0,
    explanation: "Galaxy Tab S12 Ultra 5G (256G) 建議售價為 $50,990。"
  },
  {
    id: 123,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12 Ultra Wi-Fi 鍵盤組 (1TB+KBD) 的建議售價為多少？",
    options: ["$67,590", "$65,590", "$69,590", "$55,590"],
    answer: 0,
    explanation: "Galaxy Tab S12 Ultra Wi-Fi (1TB+KBD) 建議售價為 $67,590。"
  },
  {
    id: 124,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12 Ultra Wi-Fi 鍵盤組 (512G+KBD) 的建議售價為多少？",
    options: ["$55,590", "$52,490", "$56,990", "$49,590"],
    answer: 0,
    explanation: "Galaxy Tab S12 Ultra Wi-Fi (512G+KBD) 建議售價為 $55,590。"
  },
  {
    id: 125,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12 Ultra Wi-Fi 單機 (512G) 的建議售價為多少？",
    options: ["$52,490", "$55,590", "$49,590", "$46,490"],
    answer: 0,
    explanation: "Galaxy Tab S12 Ultra Wi-Fi 單機 (512G) 建議售價為 $52,490。"
  },
  {
    id: 126,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12 Ultra Wi-Fi 鍵盤組 (256G+KBD) 的建議售價為多少？",
    options: ["$49,590", "$46,490", "$50,990", "$52,490"],
    answer: 0,
    explanation: "Galaxy Tab S12 Ultra Wi-Fi (256G+KBD) 建議售價為 $49,590。"
  },
  {
    id: 127,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12 Ultra Wi-Fi 單機 (256G) 的建議售價為多少？",
    options: ["$46,490", "$49,590", "$43,990", "$45,490"],
    answer: 0,
    explanation: "Galaxy Tab S12 Ultra Wi-Fi 單機 (256G) 建議售價為 $46,490。"
  },
  {
    id: 128,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12+ 5G (512G) 的建議售價為多少？",
    options: ["$49,990", "$45,490", "$50,990", "$43,990"],
    answer: 0,
    explanation: "Galaxy Tab S12+ 5G (512G) 建議售價為 $49,990。"
  },
  {
    id: 129,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12+ 5G (256G) 的建議售價為多少？",
    options: ["$43,990", "$45,490", "$39,490", "$49,990"],
    answer: 0,
    explanation: "Galaxy Tab S12+ 5G (256G) 建議售價為 $43,990。"
  },
  {
    id: 130,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12+ Wi-Fi (512G) 的建議售價為多少？",
    options: ["$45,490", "$43,990", "$49,990", "$39,490"],
    answer: 0,
    explanation: "Galaxy Tab S12+ Wi-Fi (512G) 建議售價為 $45,490。"
  },
  {
    id: 131,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S12+ Wi-Fi (256G) 的建議售價為多少？",
    options: ["$39,490", "$43,990", "$34,990", "$41,490"],
    answer: 0,
    explanation: "Galaxy Tab S12+ Wi-Fi (256G) 建議售價為 $39,490。"
  },
  {
    id: 132,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S11 5G (256G) 的建議售價為多少？",
    options: ["$39,990", "$36,990", "$34,990", "$41,990"],
    answer: 0,
    explanation: "Galaxy Tab S11 5G (256G) 建議售價為 $39,990。"
  },
  {
    id: 133,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S11 5G (128G) 的建議售價為多少？",
    options: ["$36,990", "$39,990", "$34,990", "$31,990"],
    answer: 0,
    explanation: "Galaxy Tab S11 5G (128G) 建議售價為 $36,990。"
  },
  {
    id: 134,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S11 Wi-Fi (256G) 的建議售價為多少？",
    options: ["$34,990", "$31,990", "$36,990", "$39,990"],
    answer: 0,
    explanation: "Galaxy Tab S11 Wi-Fi (256G) 建議售價為 $34,990。"
  },
  {
    id: 135,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S11 Wi-Fi (128G) 的建議售價為多少？",
    options: ["$31,990", "$34,990", "$29,990", "$36,990"],
    answer: 0,
    explanation: "Galaxy Tab S11 Wi-Fi (128G) 建議售價為 $31,990。"
  },
  {
    id: 136,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 FE+ 5G (8+128G) 的建議售價為多少？",
    options: ["$26,490", "$27,490", "$23,490", "$24,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 FE+ 5G (8+128G) 建議售價為 $26,490。"
  },
  {
    id: 137,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 FE+ Wi-Fi (12+256G) 的建議售價為多少？",
    options: ["$27,490", "$26,490", "$23,490", "$28,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 FE+ Wi-Fi (12+256G) 建議售價為 $27,490。"
  },
  {
    id: 138,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 FE+ Wi-Fi (8+128G) 的建議售價為多少？",
    options: ["$23,490", "$26,490", "$21,490", "$20,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 FE+ Wi-Fi (8+128G) 建議售價為 $23,490。"
  },
  {
    id: 139,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 FE 5G (8+128G) 的建議售價為多少？",
    options: ["$20,490", "$21,490", "$17,490", "$23,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 FE 5G (8+128G) 建議售價為 $20,490。"
  },
  {
    id: 140,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 FE Wi-Fi (12+256G) 的建議售價為多少？",
    options: ["$21,490", "$20,490", "$17,490", "$23,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 FE Wi-Fi (12+256G) 建議售價為 $21,490。"
  },
  {
    id: 141,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 FE Wi-Fi (8+128G) 的建議售價為多少？",
    options: ["$17,490", "$16,490", "$20,490", "$15,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 FE Wi-Fi (8+128G) 建議售價為 $17,490。"
  },
  {
    id: 142,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 Lite 5G (6+128G) 的建議售價為多少？",
    options: ["$15,490", "$16,490", "$13,490", "$17,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 Lite 5G (6+128G) 建議售價為 $15,490。"
  },
  {
    id: 143,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 Lite Wi-Fi (8+256G) 的建議售價為多少？",
    options: ["$16,490", "$15,490", "$13,490", "$17,490"],
    answer: 0,
    explanation: "Galaxy Tab S10 Lite Wi-Fi (8+256G) 建議售價為 $16,490。"
  },
  {
    id: 144,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab S10 Lite Wi-Fi (6+128G) 的建議售價為多少？",
    options: ["$13,490", "$15,490", "$12,990", "$11,990"],
    answer: 0,
    explanation: "Galaxy Tab S10 Lite Wi-Fi (6+128G) 建議售價為 $13,490。"
  },
  {
    id: 145,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab A11+ Wi-Fi (8+256G) 的建議售價為多少？",
    options: ["$12,990", "$11,990", "$9,990", "$13,490"],
    answer: 0,
    explanation: "Galaxy Tab A11+ Wi-Fi (8+256G) 建議售價為 $12,990。"
  },
  {
    id: 146,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab A11+ Wi-Fi (6+128G) 的建議售價為多少？",
    options: ["$9,990", "$11,990", "$12,990", "$8,990"],
    answer: 0,
    explanation: "Galaxy Tab A11+ Wi-Fi (6+128G) 建議售價為 $9,990。"
  },
  {
    id: 147,
    category: "RRP｜平板",
    question: "【RRP 12月】Galaxy Tab A11+ 5G (6+128G) 的建議售價為多少？",
    options: ["$11,990", "$9,990", "$12,990", "$13,490"],
    answer: 0,
    explanation: "Galaxy Tab A11+ 5G (6+128G) 建議售價為 $11,990。"
  },

  // =========================================================================
  // 六、12月進階擴充題庫（#148～#200，共 53 題：活動與星級禮遇）
  // =========================================================================
  {
    id: 148,
    category: "活動併用表",
    question: "12 月活動併用表中，哪兩項優惠不僅皆不得與「教育／校園優惠」併用，且兩者彼此在穿戴端也標示為「X」不可併用？",
    options: ["聖誕加碼優惠與 Samsung Members", "買就送與星讚禮", "KOL 合作活動與買就送", "加價購之主機與星讚禮"],
    answer: 0,
    explanation: "12 月併用表中，聖誕加碼優惠與 Samsung Members 交叉為「X」，且兩者對教育／校園優惠亦皆為「X」。"
  },
  {
    id: 149,
    category: "活動併用表",
    question: "顧客於 12/20 單購 Watch8 Classic（享聖誕加碼 85 折）並作為主機加購 Buds4（享加價購 9 折），若想將「星讚禮生日禮 $500」折在被加購的 Buds4 上，是否可行？",
    options: ["不可，加價購之穿戴不可與星讚禮併用", "可以，星讚禮可折於主機或穿戴任一項", "可以，因 Watch8 Classic 走聖誕加碼", "僅限金星會員可折在穿戴上"],
    answer: 0,
    explanation: "星讚禮可與「加價購之主機」併用，但與「加價購之穿戴」為「X」不可併用。"
  },
  {
    id: 150,
    category: "活動併用表",
    question: "顧客購買 Tab S12 Ultra 使用「教育優惠 9 折」，同筆訂單還能使用「加價購 9 折」購買 Buds4 Pro 嗎？",
    options: ["不可併用，教育優惠不得與加價購併用", "可以，主機用教育優惠、耳機用加價購", "可以，兩者皆可打 9 折", "僅限 12/17 後可併用"],
    answer: 0,
    explanation: "教育／校園優惠在併用表中與「加價購之主機」及「加價購之穿戴」皆為「X」不可併用。"
  },
  {
    id: 151,
    category: "活動併用表",
    question: "顧客購買 Z Fold8 Ultra 使用「KOL 截圖現折 $2,000」，同時刷「星展銀行分期加購 $490 45W 快充旅充頭」，是否符合活動規定？",
    options: ["可以，KOL 現折可與原購機優惠及銀行分期配件加購搭配", "不可，KOL 現折不可與任何銀行活動併用", "不可，Z Fold8 Ultra 不在星展加購名單內", "僅限 Z Flip8 可如此搭配"],
    answer: 0,
    explanation: "KOL 折價僅不得與教育／校園優惠併用，可與原購機優惠及星展分期配件加購（Z8 / S26含FE / S25）同時使用。"
  },
  {
    id: 152,
    category: "活動併用表",
    question: "顧客購買 S26 Ultra，同筆同時使用「獨家買就送原廠透明保護殼」、「KOL 截圖現折 $2,000」與「星讚禮入會禮 $300」，是否合規？",
    options: ["合規，買就送、KOL 與星讚禮主機端皆可互相併用", "不合規，KOL 與買就送不可併用", "不合規，星讚禮不可與 KOL 併用", "僅限 12/17 後才可三者併用"],
    answer: 0,
    explanation: "12 月併用表中，買就送、KOL 合作活動與星讚禮三者兩兩皆為「V」可併用。"
  },
  {
    id: 153,
    category: "活動併用表",
    question: "顧客以「教育優惠 9 折」購買 Tab S12+，是否仍可獲得 12 月「多角度書本式保護套」及 Photoshop／Notability／Google AI Pro 軟體體驗？",
    options: ["可以，教育優惠可與買就送併用", "不可，使用教育優惠即無任何購機贈品", "僅贈送保護套，不含軟體體驗", "須改用 Samsung Members 才可獲得保護套"],
    answer: 0,
    explanation: "教育優惠可與「買就送」併用，故 Tab S12+ 購機贈保護套與軟體體驗皆可正常享有。"
  },
  {
    id: 154,
    category: "活動併用表",
    question: "顧客購買 S26 Ultra（享買就送），同時加購 Watch9（享加價購 9 折），請問能否對被加購的 Watch9 再疊加「教育優惠 8 折」？",
    options: ["不可，加價購之穿戴與教育優惠互斥", "可以，9 折後再打 8 折", "可以，先 8 折再打 9 折", "僅 Watch Ultra2 可疊加"],
    answer: 0,
    explanation: "加價購（主機與穿戴）皆不可與教育／校園優惠併用。"
  },
  {
    id: 155,
    category: "活動併用表",
    question: "顧客於 12/20 單買 Buds4 Pro（聖誕加碼 85 折），想同時使用「星讚禮金星升級禮 $1,000」，且結帳金額高於面額，是否可行？",
    options: ["可以，聖誕加碼優惠與星讚禮可併用", "不可，聖誕加碼不可搭配星讚禮", "不可，星讚禮僅限主機手機使用", "僅限新星會員 $300 可併用"],
    answer: 0,
    explanation: "12 月併用表中，聖誕加碼優惠與星讚禮為「V」可併用，且主機／單品結帳金額大於券面額即可使用。"
  },
  {
    id: 156,
    category: "活動併用表",
    question: "顧客購買 Watch9（使用 Samsung Members 折 $3,000）並作為主機加購 Buds4（加價購 9 折），依 12 月併用表，「Members × 加價購之主機」的標示為何？",
    options: ["V（可併用），但被加購的 Buds4 不可再用 Members", "X（不可併用）", "V（可併用），且 Buds4 也能再折 $800", "僅限平板主機為 V"],
    answer: 0,
    explanation: "12 月併用表中，Samsung Members 與「加價購之主機」為「V」可併用，與「加價購之穿戴」則為「X」不可併用。"
  },
  {
    id: 157,
    category: "活動併用表",
    question: "顧客持有「星讚禮 10 月刮刮樂購物金 $500」，購買剛好售價「$500」的原廠配件時，能否使用該購物金全額折抵至 $0？",
    options: ["不能，單筆結帳金額須高於電子優惠券面額", "可以，直接折抵至 $0 不找零", "可以，但須搭配任一主機", "僅限購買耳機可折抵至 $0"],
    answer: 0,
    explanation: "刮刮樂購物金注意事項明確規定：單筆結帳金額須高於電子優惠券面額；如等於或低於面額將無法使用。"
  },
  {
    id: 158,
    category: "買就送與LINE移轉",
    question: "12 月買 Galaxy S26 Ultra 送原廠透明保護殼（EF-QS948CTEGWW），若門市當下贈品尚未入庫到貨，實務上應如何處理？",
    options: ["贈品尚未到貨前請走客訂訂單（數量有限送完為止）", "直接折現 $500 給顧客", "改送任意副廠保護殼結案", "請顧客自行撥打客服補寄，門市不用接單"],
    answer: 0,
    explanation: "12 月活動公告第 4 頁明確說明：贈品尚未到貨前請走客訂訂單，各門市數量有限送完為止。"
  },
  {
    id: 159,
    category: "買就送與LINE移轉",
    question: "購買 Galaxy Z8 或 S26 旗艦系列參加「跨系統 LINE 資料無痛移轉服務」，原使用舊機的資格限制為何？",
    options: ["須為原使用 iPhone（不限機型）之消費者", "僅限 iPhone 15 以上機型", "所有 Android 與 iPhone 用戶皆可", "僅限三星舊機換新機用戶"],
    answer: 0,
    explanation: "跨系統 LINE 資料移轉服務僅限原使用 iPhone（不限機型）之消費者，登錄時舊機亦須選擇 iPhone 產品。"
  },
  {
    id: 160,
    category: "買就送與LINE移轉",
    question: "關於「跨系統 LINE 資料移轉服務」專屬序號的轉讓與適用裝置規定，下列何者正確？",
    options: ["序號限本人使用不得販售，僅可移轉至本次購買之 Galaxy 指定機型", "可自由轉贈親友購買的其他三星手機", "只要是本人名下任何三星平板皆可使用", "一組序號可同時幫兩支新機移轉"],
    answer: 0,
    explanation: "序號限本人使用不得販售，僅可選擇將 LINE 資料轉移至購買之 Galaxy 指定機型。"
  },
  {
    id: 161,
    category: "買就送與LINE移轉",
    question: "「跨系統 LINE 資料移轉服務」專屬序號若已使用一次，或超過 10 天兌換期限仍未兌換，處理原則為何？",
    options: ["每組序號限用乙次且逾期失效不得要求補發", "逾期可免費重新申請補發乙次", "使用後 7 天內可無限次重新移轉", "可延長兌換至 2027/01/31"],
    answer: 0,
    explanation: "每組序號僅能使用乙次，使用過後即失效；須在獲得序號的 10 天內兌換完畢，逾期失效不得要求補發。"
  },
  {
    id: 162,
    category: "買就送與LINE移轉",
    question: "原 iPhone 用戶於 12 月購買「Galaxy S26+（512G）」，可享有下列哪一項活動資格？",
    options: ["符合「跨系統 LINE 資料移轉」，但不符合「獨家買就送原廠透明保護殼」", "兩項皆符合", "符合「獨家買就送保護殼」，但不符合「LINE 移轉」", "兩項皆不符合"],
    answer: 0,
    explanation: "12 月獨家買就送透明保護殼僅限 S26 Ultra；跨系統 LINE 移轉則適用 Z8 及 S26 旗艦系列（含 S26+）。"
  },
  {
    id: 163,
    category: "KOL 加碼",
    question: "參加 12 月 KOL 抽獎活動登錄後，若收到主辦單位寄發的「補件通知信」，消費者須於多久內完成補件？",
    options: ["24 小時內", "48 小時內", "7 個工作天內", "14 天內"],
    answer: 0,
    explanation: "KOL 抽獎活動步驟規定：若收到補件通知信，須於 24 小時內補件完成。"
  },
  {
    id: 164,
    category: "KOL 加碼",
    question: "參加 KOL 合作貼文留言活動時，若消費者的 FB 暱稱與活動登錄大名不符，應如何處理以加速審核？",
    options: ["須使用本人 META 個人帳號留言，並另提供臉書個人頁面截圖畫面", "改用親友帳號重新留言即可", "僅需口頭向門市店員說明即可", "直接以截圖日期作為證明，不需補截圖"],
    answer: 0,
    explanation: "操作須使用消費者所屬 META 個人帳號；若 FB 暱稱與登錄大名不符，須另提供臉書個人頁面截圖畫面。"
  },
  {
    id: 165,
    category: "KOL 加碼",
    question: "KOL 抽獎活動的中獎人收到得獎通知後，最晚須於幾天內（以郵戳為憑）寄回機會中獎單等領獎文件？",
    options: ["7 個工作天內", "14 個工作天內", "3 個工作天內", "30 日內"],
    answer: 0,
    explanation: "中獎人須於收到得獎通知後 7 個工作天內（以郵戳為憑）回傳領獎文件至三星活動小組。"
  },
  {
    id: 166,
    category: "KOL 加碼",
    question: "KOL 抽獎贈品「美型購物車」若收到後發現異常，關於保固與換貨的規定何者正確？",
    options: ["贈品無保固維修，但收到後 7 日內非人為功能不良可請求換貨（外觀瑕疵不換）", "享有原廠 1 年完整保固與外觀換貨", "拆封後無論功能或外觀皆不可退換", "收到後 30 日內皆可無條件換貨"],
    answer: 0,
    explanation: "贈品恕不提供保固及維修，但收到後 7 日內若經判定非人為功能不良得請求換貨；外觀瑕疵不在換貨範圍內。"
  },
  {
    id: 167,
    category: "KOL 加碼",
    question: "顧客購買 Galaxy Z8 或 S26 旗艦系列（含 FE）並完成 KOL 抽獎登錄後，若後續辦理退貨，對其好禮與抽獎資格有何影響？",
    options: ["限量好禮與中獎資格皆一併失效", "僅退還手機，抽獎資格仍保留", "可改換其他門市取機延續資格", "需扣 $1,290 贈品費後保留資格"],
    answer: 0,
    explanation: "公告明確規定：原購買之旗艦系列（含 FE）如辦理退貨，限量好禮與中獎資格也一併失效。"
  },
  {
    id: 168,
    category: "Care+ 保險",
    question: "購買指定機型並投保「Samsung Care+（含 Lite）」，須達成哪兩項程序後方可享有悠遊卡回饋金或保費優惠？",
    options: ["經核保審核通過並完成信用卡授權", "僅需門市店員口頭登記即可", "須使用現金一次繳清年費", "須於購機 30 天後再補辦投保"],
    answer: 0,
    explanation: "Care+ 活動規定：須購買指定機型並同時投保，經核保審核通過並完成信用卡授權，方依交付方式享優惠。"
  },
  {
    id: 169,
    category: "Care+ 保險",
    question: "下列哪一組機型於 12 月同時加購 Samsung Care+，可享「一次交付悠遊卡 $100 ／ 分期交付首 1 個月免保費」？",
    options: ["Galaxy A57 5G、Watch Ultra2、Watch9", "Galaxy A37 5G、Watch8 Classic", "Galaxy Z Flip8、S26 FE", "Galaxy Tab S12 Ultra、Tab S12+"],
    answer: 0,
    explanation: "Care+ $100 悠遊卡／首 1 個月免保費適用機型為：Galaxy A57 5G 與 Galaxy Watch Ultra2｜Watch9。"
  },
  {
    id: 170,
    category: "Care+ 保險",
    question: "顧客購買「Galaxy A37 5G」或「Galaxy Tab S12 Ultra」並加購 Care+，是否適用 12 月 Care+ 悠遊卡回饋或首月保費優惠？",
    options: ["不適用，該活動僅限 Z8 系列、S26 系列、A57 及 Watch Ultra2 / Watch9", "適用，全系列 A 系列與平板皆享 $100 回饋", "僅 Tab S12 Ultra 適用 $200 回饋", "僅 A37 5G 適用首 1 個月免保費"],
    answer: 0,
    explanation: "12 月 Care+ 優惠僅適用 Z8 Series、S26 Series、A57 與 Watch Ultra2｜Watch9，A37 與平板皆不在名單內。"
  },
  {
    id: 171,
    category: "加價購與聖誕加碼",
    question: "12 月指定機型加購優惠中，購買「1 台」Galaxy 手機或平板主機，最多可同時加購幾台穿戴裝置？",
    options: ["Watch 系列乙台、Buds 系列乙台、Fit3 乙台", "全穿戴品項合計限乙台", "不限台數，每款皆可加購多台", "僅能從手錶或耳機中二擇一"],
    answer: 0,
    explanation: "每台 Galaxy 指定機型，最多可同時加購 Watch 系列乙台、Buds 系列乙台、Fit3 乙台。"
  },
  {
    id: 172,
    category: "加價購與聖誕加碼",
    question: "顧客以加價購 9 折購買 Buds4 或 Fit3 享有 1 年保固，若日後購買證明遺失，保固起算基準為何？",
    options: ["以商品出廠日為準", "以門市盤點日為準", "自動喪失 1 年保固資格", "以官網最新售價公布日為準"],
    answer: 0,
    explanation: "加購之 Buds 系列、Fit3 自購買日起享一年保固及維修服務，若購買證明遺失將會以商品出廠日為準。"
  },
  {
    id: 173,
    category: "加價購與聖誕加碼",
    question: "12/17～12/31「聖誕加碼穿戴指定機型 85 折」活動，必須以何種方式購買才符合資格？",
    options: ["單購指定穿戴裝置（Watch8 Classic / Buds4 Pro / Buds4 / Buds3 FE）", "必須搭配購買 S26 系列手機才享 85 折", "僅限教育優惠身分單購", "必須加購 Care+ 才享 85 折"],
    answer: 0,
    explanation: "聖誕加碼 85 折為「單購」指定穿戴機型優惠，不得與加價購優惠、Members 或教育優惠併用。"
  },
  {
    id: 174,
    category: "加價購與聖誕加碼",
    question: "對照 11 月與 12 月「指定機型加購優惠」名單，原本 11 月有列出的「Galaxy Ring」與「Buds3 Pro / Buds3 / Buds FE」在 12 月情況為何？",
    options: ["皆已移除，12 月加價購 9 折無 Galaxy Ring 與 Buds3 系列", "僅保留 Galaxy Ring 85 折", "僅保留 Buds3 Pro 9 折", "全部調降為 8 折"],
    answer: 0,
    explanation: "12 月加價購 9 折名單僅包含 Buds4 Pro / Buds4 / Buds3 FE / Fit3 及 Watch8 Classic / Watch8 / Watch Ultra2 / Watch9，已無 Galaxy Ring 與 Buds3 Pro / Buds3 / Buds FE。"
  },
  {
    id: 175,
    category: "銀行分期加購",
    question: "「星展 $490 加購」與「永豐 $399 加購」分別對應哪一款建議售價 $1,290 的原廠配件？",
    options: ["星展為 45W 快充旅充頭（單孔 Type C）；永豐為 25W 雙向閃電快充行動電源", "星展為 25W 行動電源；永豐為 45W 快充旅充頭", "兩家銀行皆可任選 45W 旅充頭或 25W 行動電源", "星展為無線閃充板；永豐為原廠保護殼"],
    answer: 0,
    explanation: "星展銀行分期享 $490 加購 45W 快充旅充頭（單孔 Type C）；永豐銀行分期享 $399 加購 25W 雙向閃電快充行動電源（10,000mAh）。"
  },
  {
    id: 176,
    category: "銀行分期加購",
    question: "顧客在智慧館刷永豐銀行信用卡「一次付清」（未分期）購買 Z Fold8，是否符合 $399 加購 25W 行動電源資格？",
    options: ["不符合，須持指定銀行信用卡「分期付款」購機才可加購", "符合，只要刷永豐信用卡即可", "僅限 5 萬元以上一次付清符合", "符合，但加購價改為 $490"],
    answer: 0,
    explanation: "星展 $490 與永豐 $399 配件加購皆明確規定須持該銀行信用卡「分期付款」購買指定旗艦系列。"
  },
  {
    id: 177,
    category: "銀行分期加購",
    question: "星展 $490 與永豐 $399 銀行分期配件加購優惠，是否適用購買「Tab S12 Ultra」或「Galaxy A57 5G」？",
    options: ["不適用，僅限 Z8 系列、S26 系列（含 FE）及 S25 旗艦系列", "適用，全館手機與平板皆可加購", "僅 Tab S12 Ultra 適用", "僅 A57 5G 適用"],
    answer: 0,
    explanation: "兩項銀行分期配件加購限定機型為：Z8 旗艦系列、S26 旗艦系列（含 FE）、S25 旗艦系列。"
  },
  {
    id: 178,
    category: "教育優惠與星讚禮",
    question: "依據 12 月「2026 Galaxy 教育優惠活動」機型表，下列哪一個產品類別「不在」教育優惠折扣範圍內？",
    options: ["Galaxy 智慧型手機（如 S26 / Z8 / A 系列）", "Galaxy Tab 系列平板", "Galaxy Watch 系列手錶", "Galaxy Fit3 與指定 Buds 耳機"],
    answer: 0,
    explanation: "2026 Galaxy 教育優惠僅適用指定平板（9 折）、指定手錶（8 折）、Fit3 與指定耳機（7 折），不含智慧型手機。"
  },
  {
    id: 179,
    category: "教育優惠與星讚禮",
    question: "12 月教育優惠「耳機 7 折」名單中，除了 Buds4 Pro / Buds4 / Buds3 FE 外，還包含哪兩款 Buds 系列機型？",
    options: ["Galaxy Buds3 Pro 與 Buds3", "Galaxy Buds2 Pro 與 Buds2", "Galaxy Buds FE 與 Buds Live", "僅包含 Buds4 系列，無舊款"],
    answer: 0,
    explanation: "教育優惠 7 折耳機包含：Buds3 Pro、Buds3、Buds3 FE、Buds4 Pro、Buds4。"
  },
  {
    id: 180,
    category: "教育優惠與星讚禮",
    question: "關於星讚禮「入會禮」與「生日禮」的會級卡別判定時點，下列何者完全正確？",
    options: ["入會禮以綁定時會級為準（僅領一次）；生日禮以生日前一個月月底最後一天會級為準", "兩者皆以消費結帳當天的會級為準", "生日禮以生日當天的會級為準", "入會禮每年可重複領取一次"],
    answer: 0,
    explanation: "公告第 11 頁規定：入會禮僅能領一次，以綁定時的會級卡別為準；生日禮每年僅能領一次，以生日前一個月月底最後一天的會級卡別發放。"
  },
  {
    id: 181,
    category: "教育優惠與星讚禮",
    question: "星讚禮專案折價序號已刷入但該筆訂單最終未結帳完成，或已結帳後辦理退貨，該序號會如何處理？",
    options: ["序號刷入即視同使用，皆不再退還或提供新序號（退貨僅退實付金額）", "未結帳完成可於 24 小時後恢復原序號", "退貨後系統會自動補發一組新序號", "僅限金星會員可申請補發"],
    answer: 0,
    explanation: "星讚禮序號一經刷入即視同使用，無論訂單結帳完成與否皆無法退還或補發；退貨亦僅退回實際支付金額。"
  },
  {
    id: 182,
    category: "教育優惠與星讚禮",
    question: "星讚禮專案折價序號（入會／生日／升級禮）可兌換哪些商品類別？且對主機結帳金額有何限制？",
    options: ["手機、平板、穿戴、螢幕、The Freestyle、原廠配件；主機結帳金額須大於券面額", "僅限手機與平板；結帳金額可小於券面額", "僅限手機與穿戴；結帳金額須滿 $10,000", "全館含贈品皆可折抵至 $0"],
    answer: 0,
    explanation: "可兌換品項包含手機、平板、穿戴、螢幕、The Freestyle、原廠配件；主機結帳金額必須大於優惠券面額，少於面額將無法使用。"
  },
  {
    id: 183,
    category: "教育優惠與星讚禮",
    question: "綁定三星帳號時屬於「三星好友卡」（原無會級卡別）的會員，日後若初次升等為新星／銀星／金星卡，能否領取入會禮？",
    options: ["可以，好友卡於初次升等時可領取入會禮", "不可以，好友卡終身無入會禮資格", "僅升等至金星卡才可補領入會禮", "須解除綁定重新加入才可領取"],
    answer: 0,
    explanation: "公告第 11 頁規定：綁定時沒有會級卡別的好友卡，則在初次升等時領取入會禮。"
  },
  {
    id: 184,
    category: "星級禮遇｜舊換新",
    question: "顧客於交易完成（已結帳開立發票）後才臨時決定補辦舊換新，依星級禮遇規定應如何處理？",
    options: ["須退貨重新銷貨（百貨亦同）並開立新發票（跨月則開折讓單），以當日價格為準", "直接補登錄舊機序號並退還現金差額即可", "交易完成後即完全無法補辦舊換新", "僅限百貨門市可直接補辦免退貨"],
    answer: 0,
    explanation: "星級禮遇規定：消費者於交易完成後欲舊換新，須退貨重新銷貨（百貨亦同）並開立新發票（跨月開折讓單），並以實際舊換新當日價格為主。"
  },
  {
    id: 185,
    category: "星級禮遇｜舊換新",
    question: "進行多裝置舊換新時，若舊機回收金額與優惠結算後高於新機價格，多出的餘額應如何處理？",
    options: ["最高折抵至零元為止，餘額不得兌換現金或折抵其他商品", "多出的餘額可直接退還現金給顧客", "餘額可折抵同筆其他配件或商品", "保留餘額轉成下次購機購物金"],
    answer: 0,
    explanation: "最高折抵金額若高於新機，最多折抵至零元為止，餘額不得要求兌換現金或折抵其他商品。"
  },
  {
    id: 186,
    category: "星級禮遇｜舊換新",
    question: "顧客持「非當月可回收清單內」的其他品牌舊手機前來估價舊換新，門市應如何處理？",
    options: ["皆不回收亦無回收價，且不可用相似型號回件", "自行估算約略殘值收件", "以清單中最接近的相似型號登錄回件", "僅提供 $500 固定回收價"],
    answer: 0,
    explanation: "星級禮遇規定：非當月可回收清單內機型皆不回收、亦無回收價，請勿以相似型號回件。"
  },
  {
    id: 187,
    category: "星級禮遇｜舊換新",
    question: "顧客購買「三星穿戴裝置」並參加指定舊用戶換購優惠時，舊裝置接受哪些產品類型？",
    options: ["限持三星手機、平板與手錶（非三星品牌不適用）", "可接受任意品牌智慧手錶或藍牙耳機", "僅限持三星舊手錶，不可用手機或平板", "僅限持三星藍牙耳機與手環"],
    answer: 0,
    explanation: "星級禮遇注意事項：穿戴裝置指定舊用戶限持三星手機、平板與穿戴裝置（限手錶），舊裝置非三星品牌不適用。"
  },
  {
    id: 188,
    category: "星級禮遇｜舊換新",
    question: "顧客購買「三星手機或平板」並參加指定舊用戶優惠時，若欲以非三星品牌裝置或一般穿戴裝置參加，是否適用？",
    options: ["不適用，限持三星手機與平板裝置（表格內 N-1~N-4 除外）", "適用，所有品牌穿戴皆可計入指定舊用戶", "僅非三星旗艦手機適用", "僅三星藍牙耳機適用"],
    answer: 0,
    explanation: "手機、平板指定舊用戶限持三星手機與平板裝置，舊裝置為穿戴裝置（表格內 N-1~N-4 除外）或是非三星品牌裝置不適用。"
  },
  {
    id: 189,
    category: "星級禮遇｜延長保固",
    question: "顧客於 15 日內發生新品不良（DOA）換貨並依規定申請變更延長保固產品資訊，一旦審核成功後，能否再次更改購機資訊？",
    options: ["審核成功後即不得再更改購機資訊", "可於 1 年保固期內不限次數申請更改", "每次換貨皆可重新起算 1 年延保並更改", "僅能再修改 IMEI 乙次"],
    answer: 0,
    explanation: "星級禮遇延長保固第 4 條：審核成功後即不得更改購機資訊（若未先以原始資訊登錄或逾 30 天未申請變更，視同放棄）。"
  },
  {
    id: 190,
    category: "星級禮遇｜延長保固",
    question: "關於消費者舊機回收前應注意事項，若顧客未取回舊機內的 SIM 卡、記憶卡、配件或保護貼，責任歸屬為何？",
    options: ["未取回者視同放棄所有權，回收後主辦單位不負責毀損滅失", "主辦單位會免費郵寄歸還給消費者", "門市必須負責拆下保存至少 30 天", "消費者可於 14 天內向回收商索賠殘值"],
    answer: 0,
    explanation: "消費者應自行備份清除資料並取回 SIM 卡、記憶卡、配件與保護貼；未取回者視同放棄所有權，主辦單位不負責毀損滅失。"
  },
  {
    id: 191,
    category: "情境實務試算",
    question: "一般顧客（非教育資格）於 12/10 購買 S26 Ultra (12+256G, $49,900)，出示 KOL 截圖現折 $2,000、星讚禮金星生日禮 $1,000，並同單加購 Buds4（原價 $5,190）享 9 折，整筆結帳總金額為多少？",
    options: ["$51,571", "$52,090", "$50,871", "$51,312"],
    answer: 0,
    explanation: "S26 Ultra：$49,900 - $2,000 (KOL) - $1,000 (金星生日禮) = $46,900；Buds4 加價購 9 折：$5,190 × 0.9 = $4,671；合計 $46,900 + $4,671 = $51,571。"
  },
  {
    id: 192,
    category: "情境實務試算",
    question: "顧客於 12/12 購買「Tab S12 Ultra 5G 512G（$56,990）」，併用「Samsung Members 折 $2,500」與「星讚禮銀星入會禮 $300 ＋ 生日禮 $500」，現場實付金額為多少？",
    options: ["$53,690", "$54,490", "$53,990", "$54,190"],
    answer: 0,
    explanation: "Members ($2,500) 與星讚禮入會/生日禮 ($300 + $500) 皆可併用：$56,990 - $2,500 - $300 - $500 = $53,690。"
  },
  {
    id: 193,
    category: "情境實務試算",
    question: "一般顧客（非教育資格）於 12/20 購買 Z Flip8 (256G, $38,900) 使用 KOL 截圖現折 $2,000，同時想帶一組 Buds3 FE ($3,990)，讓耳機單購走「聖誕加碼 85 折」與走「加價購 9 折」相比，哪個總價較省、省多少？",
    options: ["單購聖誕 85 折較省（總計約 $40,292，省約 $199）", "加價購 9 折較省（總計 $40,092）", "兩者總價完全相同（皆為 $40,491）", "Z Flip8 不可使用 KOL 現折"],
    answer: 0,
    explanation: "Z Flip8 折後 $36,900。Buds3 FE 聖誕 85 折約 $3,392（合計 $40,292），加價購 9 折為 $3,591（合計 $40,491），故單購聖誕 85 折省約 $199。"
  },
  {
    id: 194,
    category: "情境實務試算",
    question: "顧客於 12/15 購買「Tab S11 Wi-Fi 128G（$31,990）」並於同筆訂單加購「Watch9 BT 40mm（原價 $12,900）」享 9 折，平板主機使用「Samsung Members 折 $2,000」，整筆實付多少？",
    options: ["$41,600", "$42,890", "$40,310", "$43,600"],
    answer: 0,
    explanation: "Tab S11：$31,990 - $2,000 = $29,990；Watch9 加價購 9 折：$12,900 × 0.9 = $11,610；合計 $29,990 + $11,610 = $41,600。"
  },
  {
    id: 195,
    category: "情境實務試算",
    question: "顧客以「教育優惠」購買「Tab S12+ Wi-Fi 512G（$45,490）」與「Watch9 BT 44mm（$13,900）」，不搭其他活動，兩件合計實付多少？",
    options: ["$52,061", "$53,451", "$50,671", "$47,512"],
    answer: 0,
    explanation: "教育優惠平板 9 折：$45,490 × 0.9 = $40,941；手錶 8 折：$13,900 × 0.8 = $11,120；合計 $40,941 + $11,120 = $52,061。"
  },
  {
    id: 196,
    category: "情境實務試算",
    question: "具備教育優惠資格的消費者於 12/20 單購「Buds4 Pro（$7,490）」，將「教育優惠 7 折」、「聖誕加碼 85 折」與「Samsung Members 折 $1,000」三種方案依實付金額由低到高排列，正確為何？",
    options: ["教育 7 折 ($5,243) ＜ 聖誕 85 折 (約 $6,367) ＜ Members ($6,490)", "聖誕 85 折 (約 $6,367) ＜ 教育 7 折 ($5,243) ＜ Members ($6,490)", "Members ($6,490) ＜ 聖誕 85 折 (約 $6,367) ＜ 教育 7 折 ($5,243)", "教育 7 折 ($5,243) ＜ Members ($6,490) ＜ 聖誕 85 折 (約 $6,367)"],
    answer: 0,
    explanation: "教育 7 折 = $5,243；聖誕 85 折 = $6,366.5（約 $6,367）；Members = $7,490 - $1,000 = $6,490。"
  },
  {
    id: 197,
    category: "情境實務試算",
    question: "一般顧客於 12/22 購買「Tab S10 Lite Wi-Fi 6+128G（$13,490）」，併用「Samsung Members 折 $1,000」與「星讚禮新星入會禮 $300 ＋ 生日禮 $300」，實付多少？",
    options: ["$11,890", "$12,190", "$12,490", "$11,490"],
    answer: 0,
    explanation: "Members ($1,000) 與星讚禮入會禮/生日禮 ($300 + $300) 皆可併用：$13,490 - $1,000 - $300 - $300 = $11,890。"
  },
  {
    id: 198,
    category: "情境實務試算",
    question: "顧客於 12/10 購買「S26 (12+256G, $33,900)」並同單加購「Watch Ultra2（原價 $22,900）」享 9 折，主機端搭配星讚禮金星升級禮 $1,000，整筆實付多少？",
    options: ["$53,510", "$54,510", "$51,220", "$52,510"],
    answer: 0,
    explanation: "S26：$33,900 - $1,000 = $32,900；Watch Ultra2 加價購 9 折：$22,900 × 0.9 = $20,610；合計 $32,900 + $20,610 = $53,510。"
  },
  {
    id: 199,
    category: "情境實務試算",
    question: "顧客於 12/1 購買「Tab S12+ 5G 256G（$43,990）」並使用「7-11 ibon 平板舊換新折 $2,000」，同單再加購「Buds4 Pro（原價 $7,490）」享 9 折，兩件合計實付多少？",
    options: ["$48,731", "$49,480", "$50,731", "$46,731"],
    answer: 0,
    explanation: "Tab S12+ 5G：$43,990 - $2,000 = $41,990；Buds4 Pro 加價購 9 折：$7,490 × 0.9 = $6,741；合計 $41,990 + $6,741 = $48,731。"
  },
  {
    id: 200,
    category: "情境實務試算",
    question: "一般顧客（非教育資格）於 12/20 單購「Watch8 Classic LTE（$18,990）」，比較「聖誕加碼 85 折」與「Samsung Members 折 $5,000」，實付金額分別為何？哪個更划算？",
    options: ["Members 折 $5,000（$13,990）較聖誕 85 折（約 $16,142）更划算", "聖誕 85 折（約 $16,142）較划算", "Members 折 $4,000（$14,990）較划算", "兩者實付金額相同（皆為 $13,990）"],
    answer: 0,
    explanation: "Watch8 Classic LTE 聖誕 85 折為 $18,990 × 0.85 = $16,141.5（約 $16,142）；Samsung Members 直折 $5,000 為 $13,990，故 Members 更划算。"
  }
];
