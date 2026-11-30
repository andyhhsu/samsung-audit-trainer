// ============================================================================
// 每月公告題庫與記憶卡設定檔 (每月更新公告時，只需替換此檔案即可！)
// ============================================================================

const APP_CONFIG = {
  monthLabel: "2026年11月號",
  announcementId: "202610026",
  period: "2026/11/01 - 2026/11/30",
  title: "SES 門市知識庫｜活動規範與售價測驗平台",
  subtitle: "專為門市夥伴設計：162題稽核+RRP價格題庫 + 10題正式模擬考 + 挖空記憶 + 打卡牆",
  examQuestionCount: 10, // 正式模擬考題數
  passScore: 80,         // 正向打卡牆達標分數
  // 👇 請將 Google Apps Script 部署後的「網頁應用程式網址」貼在下方雙引號內：
  gasWebAppUrl: "https://script.google.com/macros/s/AKfycbwGJeYZTGKQ7F1GhtID1FZk4AQpxRXgL3AxR6vKT6PeIPgc_ZIvcJO9bGrFd6lARzK97Q/exec"
};

// 門市夥伴名單（固定下拉選單，選 other 時可自行輸入名字）
const PARTNERS = [
  "張育誠",
  "黃上仁",
  "詹焜樺",
  "許純禎",
  "王禮漩",
  "李宗洋",
  "高建睿",
  "黃翊綺",
  "陳偉宸",
  "劉昱妏",
  "徐庸迪",
  "阮聖傑",
  "梁卓婷",
  "莊青樺",
  "other"
];

// 5 大對比記憶卡（由 data.js 動態渲染，每月可隨公告替換內容）
const MEMORY_CARDS = [
  {
    badge: "稽核必考率 100%",
    title: "記憶卡 1：【第18頁 活動併用表】4 句口訣秒殺法",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag m-tag-err'>禁止</span> 口訣一：「教育/校園」最孤僻，只配買就送與舊換新",
        color: "error",
        body: "教育優惠/校園優惠 <strong>只能</strong> 與「買就送、舊換新」併用。與現折、KOL、加價購、Rewards、BUNNIT、Members、星讚禮 <strong>全部不可併用 (X)</strong>！"
      },
      {
        heading: "<span class='m-tag m-tag-err'>禁止</span> 口訣二：「被加價購之穿戴」完全不給疊",
        color: "error",
        body: "加價購活動中，「主機」可配多數活動（除教育外）；但<strong>「被加購之穿戴」不可與現折、Rewards、Members、星讚禮、教育、合作品牌加碼折價併用</strong>。"
      },
      {
        heading: "<span class='m-tag m-tag-warn'>注意</span> 口訣三：「現折優惠」與「Members」死對頭",
        color: "warning",
        body: "指定機型單筆現折（最高$2,000）<strong>不可</strong>與「Samsung Members、教育/校園、加價購之穿戴」併用；但<strong>可以</strong>與買就送、加價購主機、舊換新、KOL、Rewards、BUNNIT、星讚禮併用。"
      },
      {
        heading: "<span class='m-tag m-tag-ok'>可併用</span> 口訣四：「買就送」與「星讚禮」百搭王",
        color: "success",
        body: "• <strong>買就送</strong>：除了加價購穿戴外，跟誰都能配（連教育優惠都能配）。<br>• <strong>星讚禮</strong>：入會/生日/升級禮彼此可併用，且除教育/校園及穿戴加購外皆可配。"
      }
    ]
  },
  {
    badge: "活動 9 & 活動 11",
    title: "記憶卡 2：【11/16 vs 11/17】穿戴「加購」與「單購」上下半月切換表",
    type: "table",
    headers: ["項目", "上半月：11/1(日) ~ 11/16(一)", "下半月：11/17(二) ~ 11/30(一)"],
    rows: [
      [
        "<strong>主機加購穿戴</strong><br><span style='color:var(--muted)'>(Watch / Buds / Fit3)</span>",
        "<strong style='color:var(--success)'>享加購 7 折</strong><br>手機/平板/手錶加購 Buds、Fit3；手機/平板加購 Watch",
        "<strong style='color:var(--warning)'>享加購 9 折</strong><br>11/17 起改為 9 折"
      ],
      [
        "<strong>Z8 / S26旗艦加購 Galaxy Ring</strong>",
        "<strong style='color:var(--primary)'>全月 (11/1~11/30) 皆享加購 85 折</strong>（買手錶不可加購 Watch）",
        "<strong style='color:var(--primary)'>全月 (11/1~11/30) 皆享加購 85 折</strong>"
      ],
      [
        "<strong>穿戴單購優惠</strong><br><span style='color:var(--muted)'>(不搭主機直接買)</span>",
        "<strong>指定 4 款享 7 折</strong>：<br>Watch8 Classic (折$5,097)、Buds4 Pro (折$2,247)、Buds4 (折$1,557)、Buds3 FE (折$1,197)",
        "<strong>指定 4 款改定額現折</strong>：<br>Watch Ultra2 折 <strong>$3,500</strong>、Watch9 折 <strong>$2,500</strong>、Buds4 Pro 折 <strong>$1,500</strong>、Buds4 折 <strong>$1,000</strong>"
      ]
    ]
  },
  {
    badge: "活動 1, 6, 8, 14",
    title: "記憶卡 3：【金額階梯記憶】Members 折價 & 旗艦現折 & Care+",
    type: "grid",
    items: [
      {
        heading: "① Samsung Members 序號現折 (7階梯)",
        color: "primary",
        body: "• <strong>$5,000</strong>：Watch8 Classic<br>• <strong>$4,000</strong>：Watch Ultra2、Watch8<br>• <strong>$3,000</strong>：Watch9<br>• <strong>$2,500</strong>：Tab S12U/S12+、S11U、S10+<br>• <strong>$2,000</strong>：Tab S11、Tab S10 FE+ / FE<br>• <strong>$1,000</strong>：Tab S10 Lite、Buds4 Pro、Fit3<br>• <strong>$800 / $500</strong>：Buds4 ($800)、Buds3 FE ($500)"
      },
      {
        heading: "② 旗艦現折 & KOL & Care+",
        color: "primary",
        body: "• <strong>單筆現折 $2,000</strong>：Z Fold8 Ultra、Z Fold8、S26 Ultra<br>• <strong>單筆現折 $1,000</strong>：<strong style='color:var(--error)'>S26+ (唯一折1千)</strong><br>• <strong>KOL 折 $1,000</strong>：Z8 + S26 系列 <strong style='color:var(--error)'>(不含 S26 FE！S26 FE 僅能參加抽美型購物車)</strong><br>• <strong>Care+ (一次悠遊卡 / 分期免首月)</strong>：Fold8系($1,000/首4月)、Flip8($500/首2月)、S26系($200/首1月)、A57與Watch Ultra2/9($100/首1月)"
      }
    ]
  },
  {
    badge: "活動 7, 10, 15, 16, 17, 20",
    title: "記憶卡 4：【支付與分期】銀行刷卡、SF+、Rewards、教育優惠",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag'>銀行</span> 銀行優惠與配件加購 (11/1~12/31)",
        color: "primary",
        body: "• <strong style='color:var(--error)'>刷卡回饋 & 滿5萬送$1,000禮券：限「街邊店」適用，百貨店皆不適用！</strong><br>• <strong>星展最高 $3,700</strong> = 分期滿6萬送$2,500 + 新戶$200 + 滿5萬禮券$1,000（8千/200、3.5萬/1300、6萬/2500）。<br>• <strong>聯邦分期</strong>：1.5萬/300、3萬/600、4萬/900、6萬/1600。<br>• <strong>配件加購</strong>：星展分期 <strong>$490</strong> 加購45W旅充頭；永豐分期 <strong>$399</strong> 加購25W行動電源。"
      },
      {
        heading: "<span class='m-tag'>分期/教育</span> SF+、Rewards、教育優惠",
        color: "primary",
        body: "• <strong>SF+無卡分期 (10/1~12/31)</strong>：滿1萬折$200、滿2.5萬折$300、滿4萬折$500，登錄再送AFTEE $300。<br>• <strong>Rewards 放大2倍 (9/25~11/30)</strong>：100點=$200、300點=$600、500點=$1,000、1000點=$2,000、2000點=$4,000。<br>• <strong>教育優惠 (10/1~12/31)</strong>：平板 <strong>9折</strong>、手錶 <strong>8折</strong>、耳機與Fit3 <strong>7折</strong>。"
      }
    ]
  },
  {
    badge: "活動 3, 4, 18, 19, 21, 22",
    title: "記憶卡 5：【數位贈品、星讚禮與關鍵時效】必考數字總整理",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag'>禮遇</span> 星讚禮卡別 & 數位體驗禮",
        color: "primary",
        body: "• <strong>星讚禮</strong>：好友卡(僅期間限定)；新星(入$300/生$300)；銀星(入$300/生$500/升$500)；金星(入$300/生$1,000/升$1,000)。<br>• <strong>Z8系列</strong>：6個月免費 Google AI Pro + 5TB 雲端。<br>• <strong>Tab S12U/S12+</strong>：保護套 + Photoshop 4個月 + Notability 6個月 + Google AI Pro 6個月。<br>• <strong>Watch Ultra2/9</strong>：Strava App 免費 60 天。"
      },
      {
        heading: "<span class='m-tag m-tag-warn'>時效</span> 稽核必考「時效與系統限制」",
        color: "warning",
        body: "• <strong>WEBTOON 體驗禮</strong>：15枚代幣(限量1,600份)，<strong>僅限 Android</strong>，2027/1/25前兌換，兌換後 <strong>90天</strong> 有效。<br>• <strong>WEBTOON 購機抽獎</strong>：12/1前登錄，收到補件通知 <strong>24小時內</strong> 補件（補件截止12/2，公告12/7），中獎 <strong>7個工作天內</strong> 寄回文件。<br>• <strong>跨系統 LINE 移轉</strong>：獲得序號後 <strong>10天內</strong> 兌換。<br>• <strong>教育序號</strong>：領取當月最後一日 23:59 止。<br>• <strong>刮刮樂購物金</strong>：使用至 <strong>2026/12/31</strong>（結帳需高於面額）。"
      }
    ]
  },
  {
    badge: "價格編號 202610027",
    title: "記憶卡 6：【手機 & 穿戴 RRP 速記口訣】容量跳階公式",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag'>旗艦</span> 旗艦手機：256G→512G (+6千)、512G→1TB (+1萬2)",
        color: "primary",
        body: "• <strong>記憶起點</strong>：S26 ($33,900)、S26+ ($42,900)、S26U ($49,900)、Flip8 ($38,900)、Fold8 ($59,900)、Fold8U ($65,900)。<br>• <strong>容量跳階全統一</strong>：256G 升 512G 全部 <strong>+$6,000</strong>；512G 升 1TB (S26U/Fold8U) 全部 <strong>+$12,000</strong>！<br>• <strong>同價巧合</strong>：Fold8 (512G) ＝ Fold8U (256G) 皆為 <strong>$65,900</strong>；S26+ (512G) $48,900 與 S26U (256G) $49,900 只差 $1,000。<br>• <strong>S26 FE (8+256G)</strong>：$25,900（尾數皆為 $900）。"
      },
      {
        heading: "<span class='m-tag'>A系列/穿戴</span> A系列與穿戴：記憶階梯",
        color: "primary",
        body: "• <strong>A系列起跳價</strong>：A07 ($8,090) → A17 ($10,490 / +1千升8G) → A27 ($13,490 / +1.5千升256G) → A37 ($16,990 / +1.5千升256G) → A57 ($19,990 / +2.5千升12G / +4.5千升512G)。<br>• <strong>Watch9 黃金口訣</strong>：BT 40mm $12,900 起跳，<strong>44mm +$1,000</strong>、<strong>LTE +$2,000</strong>（所以 LTE 44mm = $15,900）。<br>• <strong>Watch8 Classic</strong>：BT $16,990 / LTE $18,990（一樣 <strong>LTE +$2,000</strong>）。<br>• <strong>Watch Ultra2</strong>：$22,900｜<strong>Buds</strong>：4 Pro $7,490、4 $5,190、3 FE $3,990。"
      }
    ]
  },
  {
    badge: "價格編號 202610027",
    title: "記憶卡 7：【平板 RRP 速記口訣】5G 與鍵盤組加價公式",
    type: "grid",
    items: [
      {
        heading: "<span class='m-tag'>旗艦平板</span> Tab S12 Ultra / S12+ / S11 價差公式",
        color: "primary",
        body: "• <strong>Tab S12 Ultra</strong>：Wi-Fi 256G $46,490 起跳 → 512G <strong>+$6,000</strong> ($52,490) → <strong>+KBD 鍵盤組統一 +$3,100</strong> ($49,590 / $55,590) → <strong>5G 版統一 +$4,500</strong> ($50,990 / $56,990)；1TB+KBD 則再 <strong>+$12,000</strong> ($67,590)。<br>• <strong>Tab S12+</strong>：Wi-Fi 256G $39,490 → 512G <strong>+$6,000</strong> ($45,490)；<strong>5G 版統一 +$4,500</strong> ($43,990 / $49,990)。<br>• <strong>Tab S11</strong>：Wi-Fi 128G $31,990 → 256G <strong>+$3,000</strong> ($34,990)；<strong>5G 版統一 +$5,000</strong> ($36,990 / $39,990)。"
      },
      {
        heading: "<span class='m-tag'>中階平板</span> Tab S10 FE+ / FE / Lite / A11+ 價差公式",
        color: "primary",
        body: "• <strong>S10 FE+ & FE 雙胞胎公式</strong>：8+128G Wi-Fi 起跳價（FE+ $23,490 / FE $17,490，剛好差 $6,000）；升 <strong>5G 統一 +$3,000</strong>（$26,490 / $20,490）；Wi-Fi 升 12+256G 統一 <strong>+$4,000</strong>（$27,490 / $21,490）。<br>• <strong>S10 Lite & A11+ 雙胞胎公式</strong>：6+128G Wi-Fi 起跳價（S10 Lite $13,490 / A11+ $9,990）；升 <strong>5G 統一 +$2,000</strong>（$15,490 / $11,990）；Wi-Fi 升 8+256G 統一 <strong>+$3,000</strong>（$16,490 / $12,990）。"
      }
    ]
  }
];

// 挖空遮罩速記法資料（無 NPOS 內容）
const CLOZE_ITEMS = [
  {
    title: "1~2. 旗艦單筆加碼現折 & 獨家買就送",
    content: "11/1~11/30 購買 Z Fold8 Ultra、Z Fold8、S26 Ultra 單筆最高加碼送 {{NT$2,000}}，購買 {{Galaxy S26+}} 則為享 {{NT$1,000}}；此現折不得與 {{Samsung Members、教育/校園優惠}} 併用。購買 Z8 系列與 S26 系列({{含 FE}}) 送 {{摺疊式購物車袋(大)黑}} 乙個，贈品於 {{11/5}} 後陸續到貨。"
  },
  {
    title: "3. LINE WEBTOON 體驗禮 & 購機抽獎",
    content: "10/1~11/30 門市體驗 Z8 與 S26 旗艦系列送 WEBTOON {{15枚}} 回饋型代幣（限量 {{1,600份}}），僅限 {{Android}} 系統兌換，須於 {{2027/1/25}} 前兌換，兌換後 {{90天}} 內有效。10/14~11/30 購機抽露營椅等周邊，須於 {{12/1(二)}} 前登錄，收到補件通知須於 {{24小時}} 內完成補件（補件截止 {{12/2}}、中獎公告 {{12/7}}）。"
  },
  {
    title: "4~5. 跨系統 LINE 移轉 & BUNNIT 舊機回收",
    content: "原使用 {{iPhone}} 消費者購買 Z8 / S26 旗艦系列享免費 LINE 移轉乙次，獲得序號後需在 {{10天內}} 兌換完畢。10/1~12/31 持 BUNNIT 回收優惠券購買 {{S26 Series 或 Z8 Series}} 現折 {{NT$2,000}}，不得與 {{教育優惠、校園優惠、換購優惠(舊換新加碼)}} 併用。"
  },
  {
    title: "6~7. KOL 加碼折價/抽獎 & Samsung Rewards 放大2倍",
    content: "10/1~12/31 出示指定 KOL（艾文的艾/珊玉律師/歐娜）留言截圖購買 Z8 與 S26 旗艦系列（{{不含 S26 FE}}）享現折 {{NT$1,000}}；而 {{S26 FE}} 僅適用登錄抽 {{美型購物車}}（每位KOL抽10位，共30位）。Rewards 點數放大 2 倍（9/25~11/30）：100點換{{$200}}、300點換{{$600}}、500點換{{$1,000}}、1000點換{{$2,000}}、2000點換{{$4,000}}，每台主機限用 {{一張}}。"
  },
  {
    title: "8~9. Samsung Care+ & 指定機型加購穿戴",
    content: "加購 Care+ 一次交付送悠遊卡加值金 / 分期享保費優惠：Fold8 Ultra/Fold8 送 {{$1,000 / 首4個月}}、Flip8 送 {{$500 / 首2個月}}、S26系列送 {{$200 / 首1個月}}、A57 與 Watch Ultra2/9 送 {{$100 / 首1個月}}。主機加購穿戴在 {{11/1~11/16}} 享 {{7折}}，在 {{11/17~11/30}} 改享 {{9折}}；加購 Galaxy Ring 全月皆享 {{85折}}。"
  },
  {
    title: "10~11. SF+ 無卡分期 & 單購穿戴上下半月優惠",
    content: "SF+ 無卡分期（限指定門市）購買手機/平板5G版，最終結帳滿 1萬折{{$200}}、滿 2萬5折{{$300}}、滿 4萬(含)以上折{{$500}}，登錄再送 AFTEE 折扣金 {{$300}}。單購穿戴在 11/1~11/16 指定四款享 {{7折}}；11/17~11/30 改為定額現折：Watch Ultra2 折 {{$3,500}}、Watch9 折 {{$2,500}}、Buds4 Pro 折 {{$1,500}}、Buds4 折 {{$1,000}}。"
  },
  {
    title: "14~17. Members 序號折價 & 銀行刷卡/配件加購",
    content: "Members 序號現折：Watch8 Classic 折 {{$5,000}}、Watch Ultra2/Watch8 折 {{$4,000}}、Watch9 折 {{$3,000}}、Tab S12U/S12+/S11U/S10+ 折 {{$2,500}}、Tab S11/S10 FE+/FE 折 {{$2,000}}。星展/聯邦刷卡回饋與滿 {{5萬元}} 送 $1,000 電子禮券僅限 {{街邊店}} 適用（{{百貨店}} 皆不適用）；星展最高 $3,700 = 滿6萬回饋 {{$2,500}} + 新戶 {{$200}} + 禮券 {{$1,000}}。分期加購配件：星展 {{$490}} 加購 45W 旅充頭、永豐 {{$399}} 加購 25W 行動電源。"
  },
  {
    title: "18~22. 平板/手錶軟體禮、教育優惠 & 星讚禮",
    content: "Tab S12U/S12+ 送保護套及 Photoshop {{4個月}}、Notability {{6個月}}、Google AI Pro {{6個月}}。Watch Ultra2/9 送 Strava {{60天}}。教育優惠：平板 {{9折}}、手錶 {{8折}}、耳機與 Fit3 {{7折}}，序號期限至 {{領取當月最後一日 23:59}}。星讚禮銀星卡生日禮 {{$500}}/升級禮 {{$500}}；金星卡生日禮 {{$1,000}}/升級禮 {{$1,000}}。刮刮樂購物金可使用至 {{2026/12/31}} 止。"
  }
];

// ============================================================================
// 100 題稽核選擇題庫（完全排除 NPOS、MCS、小白單等門市系統操作題）
// 分類：活動併用陷阱、折價與贈品金額、機型與排除條件、銀行與分期優惠、期限與資格規定
// ============================================================================
const QUESTIONS = [
  // --- 活動1：單筆消費現折優惠 (Q1 ~ Q6) ---
  {
    id: 1,
    category: "現折優惠",
    question: "【活動1：指定機型現折】11/1~11/30 購買 Galaxy Z Fold8 Ultra、Z Fold8 或 S26 Ultra，最高可加碼享多少優惠金？",
    options: ["NT$1,000", "NT$1,500", "NT$2,000", "NT$2,500"],
    answer: 2,
    explanation: "公告第5頁：Galaxy Z Fold8 Ultra、Z Fold8、S26 Ultra 享 NT$2,000 優惠金。"
  },
  {
    id: 2,
    category: "現折優惠",
    question: "【活動1：指定機型現折】11/1~11/30 購買下列哪一款機型，單筆加碼現折金額為「NT$1,000」？",
    options: ["Galaxy Z Fold8", "Galaxy S26 Ultra", "Galaxy S26+", "Galaxy Z Flip8"],
    answer: 2,
    explanation: "公告第5頁：Galaxy S26+ 享 NT$1,000 優惠金；Z Fold8 Ultra、Z Fold8、S26 Ultra 為 $2,000；Flip8 不在此活動名單。"
  },
  {
    id: 3,
    category: "現折優惠",
    question: "【活動1：指定機型現折】下列哪一款旗艦機型「不在」11月指定機型單筆現折最高 NT$2,000 的適用名單內？",
    options: ["Galaxy Z Fold8 Ultra", "Galaxy Z Flip8", "Galaxy S26 Ultra", "Galaxy S26+"],
    answer: 1,
    explanation: "公告第1頁及第5頁：活動1適用機型僅為 Z Fold8 Ultra、Z Fold8、S26 Ultra、S26+，不包含 Z Flip8。"
  },
  {
    id: 4,
    category: "現折優惠",
    question: "【活動1】顧客購買 Galaxy S26 Ultra 並使用「現折 NT$2,000」，請問「不可以」與下列哪項活動併用？",
    options: ["買就送摺疊式購物車袋", "舊換新 / BUNNIT 優惠", "Samsung Members 優惠序號", "星讚禮生日禮"],
    answer: 2,
    explanation: "公告第5頁及第18頁：現折優惠不得與「Samsung Members、教育優惠、校園優惠、加價購之穿戴」併用。"
  },
  {
    id: 5,
    category: "現折優惠",
    question: "【活動1】顧客購買 Galaxy Z Fold8 使用「現折 NT$2,000」，請問「可以」與下列哪項活動同時併用？",
    options: ["教育優惠", "校園優惠", "加價購之主機（搭配買手錶/耳機）", "Samsung Members 序號"],
    answer: 2,
    explanation: "公告第5頁及第18頁：現折優惠可與「買就送、加價購之主機、舊換新、KOL、Rewards、BUNNIT、星讚禮」併用。"
  },
  {
    id: 6,
    category: "現折優惠",
    question: "【活動1】指定機型單筆消費最高加碼送 NT$2,000 優惠金的適用通路與期間為何？",
    options: ["11/1~12/31，全通路適用", "11/1~11/30，限三星智慧館適用", "11/1~11/16，限街邊店適用", "10/1~11/30，限校園門市適用"],
    answer: 1,
    explanation: "公告第5頁：活動期間為 11/1(日)-11/30(一)，限三星智慧館適用，數量有限送完為止。"
  },

  // --- 活動2：三星智慧館獨家買就送 (Q7 ~ Q11) ---
  {
    id: 7,
    category: "買就送",
    question: "【活動2：獨家買就送】11/1~11/30 於三星智慧館購買指定旗艦系列，贈送的獨家好禮為何？",
    options: ["美型購物車乙台", "摺疊式購物車袋(大)黑乙個", "45W 快充旅充頭乙個", "25W 雙向閃充行動電源乙個"],
    answer: 1,
    explanation: "公告第5頁：買就送活動贈品為「摺疊式購物車袋(大)黑 乙個」。"
  },
  {
    id: 8,
    category: "買就送",
    question: "【活動2：獨家買就送】關於贈送「摺疊式購物車袋(大)黑」的適用機型，下列何者正確？",
    options: ["僅限 Z Fold8 與 S26 Ultra", "Z Fold8 Ultra/Fold8/Flip8 及 S26 系列(含 S26 FE)", "Z8 與 S26 系列(不含 S26 FE)", "包含 Galaxy A57 與 Tab S12 系列"],
    answer: 1,
    explanation: "公告第5頁：適用機型為 Galaxy Z Fold8 Ultra｜Fold8｜Flip8｜Galaxy S26 (含FE) 旗艦系列。"
  },
  {
    id: 9,
    category: "買就送",
    question: "【活動2：獨家買就送】摺疊式購物車袋(大)黑預計於何時起陸續到貨門市？",
    options: ["11/1 起", "11/5 後陸續到貨", "11/11 後陸續到貨", "11/17 後陸續到貨"],
    answer: 1,
    explanation: "公告第5頁注意事項：贈品到貨日為 11/5 後陸續到貨，數量有限送完為止。"
  },
  {
    id: 10,
    category: "買就送",
    question: "【活動2 & 第18頁併用表】下列哪一項活動「不可以」與「買就送（摺疊式購物車袋）」併用？",
    options: ["教育優惠", "現折優惠", "加價購之穿戴（指該被加購的穿戴本身）", "Samsung Rewards"],
    answer: 2,
    explanation: "公告第18頁併用表：買就送除了「加價購之穿戴」欄為「-」外，其餘所有活動（含教育優惠、現折、KOL、Rewards、BUNNIT、Members、星讚禮）皆可併用！"
  },
  {
    id: 11,
    category: "買就送",
    question: "【第18頁併用表】顧客用「教育優惠」購買指定手機，請問是否還能同時享有「買就送」贈品？",
    options: ["可以，教育優惠可與買就送併用", "不可以，教育優惠不可與任何活動併用", "僅限平板可以，手機不行", "僅限街邊店可以"],
    answer: 0,
    explanation: "公告第15頁及第18頁：教育優惠可與「買就送、舊換新」活動併用。"
  },

  // --- 活動3：LINE WEBTOON (Q12 ~ Q19) ---
  {
    id: 12,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 體驗禮】於全台三星智慧館體驗 Z8 與 S26 旗艦系列，可領取多少枚 LINE WEBTOON 回饋型代幣？限量幾份？",
    options: ["10 枚；限量 1,000 份", "15 枚；限量 1,600 份", "20 枚；限量 2,000 份", "30 枚；限量 600 份"],
    answer: 1,
    explanation: "公告第5頁：可獲得 LINE WEBTOON 15 枚回饋型代幣（限量 1,600 份）。"
  },
  {
    id: 13,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 體驗禮】領取 WEBTOON 15 枚回饋型代幣的專屬序號後，兌換時有什麼作業系統限制？",
    options: ["僅限 iOS 系統版本兌換", "僅限 Android 系統版本兌換，兌換後無法回復", "iOS 與 Android 皆可通用", "僅限 Windows 電腦版兌換"],
    answer: 1,
    explanation: "公告第5~6頁：專屬序號僅限 Android 系統版本兌換，使用兌換代碼後將無法回復。"
  },
  {
    id: 14,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 體驗禮】15 枚代幣的兌換代碼須於何時之前兌換完畢？",
    options: ["2026年11月30日 23:59 前", "2026年12月31日 23:59 前", "2027年1月25日 23:59 前", "2027年8月1日 23:59 前"],
    answer: 2,
    explanation: "公告第6頁：此組兌換代碼須於 2027年1月25日 23:59 前兌換完畢，逾期無法補發。"
  },
  {
    id: 15,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 體驗禮】兌換後獲得之回饋型代幣，使用期限為自兌換日起算幾天內有效？",
    options: ["30 天內", "60 天內", "90 天內", "180 天內"],
    answer: 2,
    explanation: "公告第6頁：兌換後獲得之回饋型代幣使用期限為自兌換日起算 90 天內有效。"
  },
  {
    id: 16,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 購機抽獎】10/14~11/30 購機參加抽獎，消費者最晚須於何時前至顧客專享平台完成登錄？",
    options: ["11/30(一) 前", "12/1(二) 前", "12/2(三) 前", "12/7(一) 前"],
    answer: 1,
    explanation: "公告第6頁：12/1(二)前至三星智慧館顧客專享平台登錄（12/2為補件截止日、12/7為中獎公告日）。"
  },
  {
    id: 17,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 購機抽獎】若消費者收到登錄「補件通知信」，須於幾小時內補件完成？",
    options: ["12 小時內", "24 小時內", "48 小時內", "72 小時內"],
    answer: 1,
    explanation: "公告第6頁：若收到補件通知信，請依照指示更新，須於 24 小時內補件完成。"
  },
  {
    id: 18,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 購機抽獎】下列哪一項「不是」本次購機抽 WEBTOON 限量好禮的獎項？",
    options: ["WEBTOON 品牌露營椅（1組）", "《純情大作戰》&《再婚皇后》周邊（10組）", "WEBTOON 環保飲料提袋 & 吸管組（10組）", "WEBTOON 造型一卡通（20組）"],
    answer: 3,
    explanation: "公告第6頁表格：獎項為品牌露營椅(1組)、《純情大作戰》&《再婚皇后》周邊(10組)、環保飲料提袋&吸管組(10組)，無造型一卡通。"
  },
  {
    id: 19,
    category: "KOL與WEBTOON",
    question: "【活動3：WEBTOON 購機抽獎】中獎人收到得獎通知後，須於幾個工作天內寄回領獎文件（機會中獎單等）？若贈品有功能不良，應於收到後幾天內提出換貨？",
    options: ["3個工作天內寄回；收到後3日內提出", "7個工作天內寄回；收到後7日內提出", "10個工作天內寄回；收到後15日內提出", "14個工作天內寄回；收到後30日內提出"],
    answer: 1,
    explanation: "公告第6頁：中獎人須於收到得獎通知後 7 個工作天內回傳領獎文件；贈品若非人為功能不良，請於收到後 7 日內提出換貨（外觀瑕疵不在換貨範圍內）。"
  },

  // --- 活動4 & 5：跨系統 LINE 移轉 & BUNNIT (Q20 ~ Q26) ---
  {
    id: 20,
    category: "Care+與數位服務",
    question: "【活動4：跨系統 LINE 資料移轉服務】原使用哪一種手機的消費者購買 Z8 / S26 旗艦系列，可免費獲得 LINE 資料轉移服務乙次？",
    options: ["任何 Android 手機", "原使用 iPhone（不限機型）之消費者", "僅限 iPhone 15 以上機型", "僅限三星舊換新手機"],
    answer: 1,
    explanation: "公告第7頁：原使用 iPhone（不限機型）之消費者，於全通路購買 Z Fold8 Ultra｜Fold8｜Flip8｜S26 Series 旗艦系列即可免費獲得。"
  },
  {
    id: 21,
    category: "Care+與數位服務",
    question: "【活動4：跨系統 LINE 資料移轉服務】消費者取得專屬序號後，須在幾天內兌換完畢？",
    options: ["7 天內", "10 天內", "14 天內", "30 天內"],
    answer: 1,
    explanation: "公告第7頁：每組序號僅能使用乙次，需在獲得序號的 10 天內兌換完畢，逾期失效不得補發。"
  },
  {
    id: 22,
    category: "Care+與數位服務",
    question: "【活動4：跨系統 LINE 資料移轉服務】此免費服務適用哪些購買通路？",
    options: ["僅限三星智慧館街邊店", "僅限全台三星智慧館", "全通路購買指定旗艦系列皆適用", "僅限三星線上商城"],
    answer: 2,
    explanation: "公告第1頁及第7頁：原使用 iPhone 之消費者，於「全通路」購買 Z8 及 S26 旗艦系列皆可免費獲得。"
  },
  {
    id: 23,
    category: "BUNNIT回收",
    question: "【活動5：BUNNIT 舊機自助回收機台】憑 BUNNIT 優惠券至三星智慧館購買指定機型，可享購機現折多少元？",
    options: ["NT$1,000", "NT$1,500", "NT$2,000", "NT$3,000"],
    answer: 2,
    explanation: "公告第7頁：10/1(四)-12/31(四) 憑 BUNNIT 優惠券購買 Galaxy S26 Series 或 Z8 Series 享現折 NT$2,000。"
  },
  {
    id: 24,
    category: "BUNNIT回收",
    question: "【活動5：BUNNIT 舊機自助回收機台】此現折 NT$2,000 優惠適用於下列哪組機型？",
    options: ["Galaxy S26 Series & Galaxy Z8 Series", "僅限 Galaxy S26 Ultra & Z Fold8 Ultra", "全系列 Galaxy 手機（含 A57）", "Galaxy Tab S12 系列"],
    answer: 0,
    explanation: "公告第7頁表格：指定機型為 Galaxy S26 Series 及 Galaxy Z8 Series。"
  },
  {
    id: 25,
    category: "BUNNIT回收",
    question: "【活動5：BUNNIT 舊機自助回收機台】使用 BUNNIT 優惠券時，「不可以」與下列哪一組活動併用？",
    options: ["買就送、加價購之主機", "現折優惠、KOL 合作活動", "教育優惠、校園優惠、換購優惠(舊換新加碼)", "Samsung Rewards、星讚禮"],
    answer: 2,
    explanation: "公告第7頁活動限制：本活動不得與「教育優惠、校園優惠、換購優惠(舊換新加碼)」併用，可與買就送、加價購主機、現折、KOL、Rewards、Members、星讚禮併用。"
  },
  {
    id: 26,
    category: "BUNNIT回收",
    question: "【活動5：BUNNIT 舊機自助回收機台】關於 BUNNIT 合作活動的活動期間為何？",
    options: ["11/1(日)-11/30(一)", "10/1(四)-12/31(四)", "10/1(四)-11/30(一)", "9/25(五)-12/31(四)"],
    answer: 1,
    explanation: "公告第7頁：BUNNIT 活動期間為 10/1(四)-12/31(四)。"
  },

  // --- 活動6：KOL 加碼 (Q27 ~ Q34) ---
  {
    id: 27,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】10/1~12/31 憑指定 KOL 合作貼文留言截圖至三星智慧館購買指定機型，可享多少限量折扣？",
    options: ["NT$500", "NT$1,000", "NT$1,500", "NT$2,000"],
    answer: 1,
    explanation: "公告第8頁：結帳時出示留言畫面，享 NT$1,000 限量折扣，完成登錄再加碼享活動抽獎資格。"
  },
  {
    id: 28,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】關於「Galaxy S26 FE」在 KOL 活動中的適用規範，下列何者正確？",
    options: ["折價 $1,000 與抽獎皆適用", "僅適用 KOL 抽獎活動（抽美型購物車），KOL 折價 $1,000 不適用", "僅適用 KOL 折價 $1,000，不可抽獎", "折價與抽獎皆不適用"],
    answer: 1,
    explanation: "公告第8頁紅字重點：S26 FE 僅適用 KOL 抽獎活動，KOL 折價活動不適用。"
  },
  {
    id: 29,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】本次 KOL 加碼活動合作的 3 位 KOL 分別是誰？",
    options: ["艾文的艾、珊玉律師、歐娜", "艾文的艾、丹妮婊姐、歐娜", "珊玉律師、阿滴、千千", "莫莉、艾文的艾、歐娜"],
    answer: 0,
    explanation: "公告第8頁表格：三位合作 KOL 為「艾文的艾 (10/1上線)」、「珊玉律師 (10/31上線)」、「歐娜 (11/30上線)」。"
  },
  {
    id: 30,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】KOL 抽獎活動的獎項為何？總計抽出幾位得獎者？",
    options: ["摺疊式購物車袋(大)黑；共 15 位", "美型購物車(建議售價 $1,290)；每位 KOL 10 位，共 30 位", "WEBTOON 露營椅；共 10 位", "45W 快充旅充頭；共 30 位"],
    answer: 1,
    explanation: "公告第8頁：活動好禮為「美型購物車 (建議售價 NT$1,290)」，艾文的艾 10 位、珊玉律師 10 位、歐娜 10 位，共 30 位。"
  },
  {
    id: 31,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】KOL 折價 NT$1,000 活動「不得」與下列哪一組活動同時併用？",
    options: ["原購機優惠（單筆現折）、買就送", "Samsung Rewards、BUNNIT、星讚禮", "LINE WEBTOON、校園優惠、教育優惠", "加價購之主機"],
    answer: 2,
    explanation: "公告第8頁注意事項：本折價活動可與原購機優惠活動同時併用，不得與「LINE WEBTOON、校園優惠、教育優惠」等活動併用。"
  },
  {
    id: 32,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】消費者參加 KOL 活動留言截圖時，若 FB 暱稱與活動登錄大名不符，須額外提供什麼？",
    options: ["身分證正反面截圖", "臉書個人頁面截圖畫面，以加速審核作業", "銀行存摺封面", "重新辦一個相符名字的帳號"],
    answer: 1,
    explanation: "公告第8頁活動步驟 STEP 2：若 FB 暱稱與活動登錄大名不符者，須另提供臉書個人頁面截圖畫面，以加速審核作業。"
  },
  {
    id: 33,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】關於 KOL「優惠專屬序號」的使用限制，下列何者正確？",
    options: ["每組專屬序號限使用於指定主機乙次，不得重複或累加使用", "同一台主機可累加使用兩組不同 KOL 的序號折 $2,000", "若顧客退貨，序號可退還給顧客下次再用", "序號無數量限制，門市可無限接單"],
    answer: 0,
    explanation: "公告第8頁：每組優惠專屬序號限使用於指定主機乙次，不得重複或累加使用；各門市數量有限用完為止。"
  },
  {
    id: 34,
    category: "KOL與WEBTOON",
    question: "【活動6：KOL 加碼】合作廣告貼文「歐娜」的上線日為何時？",
    options: ["10/1(四)", "10/31(六)", "11/15(日)", "11/30(一)"],
    answer: 3,
    explanation: "公告第8頁表格：艾文的艾 10/1(四)、珊玉律師 10/31(六)、歐娜 11/30(一)。"
  },

  // --- 活動7：Samsung Rewards (Q35 ~ Q40) ---
  {
    id: 35,
    category: "星讚禮與Rewards",
    question: "【活動7：Samsung Rewards 放大2倍】於 9/25~11/30 期間，用 100 點、300 點、500 點 Rewards 點數可分別兌換多少面額的折價券？",
    options: ["$100 / $300 / $500", "$200 / $600 / $1,000", "$300 / $900 / $1,500", "$200 / $500 / $1,000"],
    answer: 1,
    explanation: "公告第9頁表格：優惠放大 2 倍，故 100點=$200、300點=$600、500點=$1,000、1000點=$2,000、2000點=$4,000。"
  },
  {
    id: 36,
    category: "星讚禮與Rewards",
    question: "【活動7：Samsung Rewards 放大2倍】使用 1,000 點與 2,000 點 Rewards 點數，分別可兌換多少面額之三星智慧館折價券？",
    options: ["$1,000 與 $2,000", "$2,000 與 $4,000", "$2,500 與 $5,000", "$1,500 與 $3,000"],
    answer: 1,
    explanation: "公告第9頁表格：1000 點可兌換 $2,000；2000 點可兌換 $4,000。"
  },
  {
    id: 37,
    category: "星讚禮與Rewards",
    question: "【活動7：Samsung Rewards 放大2倍】兌換的三星智慧館折價券序號，適用於下列哪些機型？",
    options: ["Z Fold8 Ultra｜Fold8｜Flip8系列、S26系列(含FE)、Tab S12系列", "全館所有手機、平板與穿戴裝置", "僅限 Z Fold8 Ultra 與 S26 Ultra", "僅限 Galaxy A57 與 Tab S11 系列"],
    answer: 0,
    explanation: "公告第9頁：適用購買 Galaxy Z Fold8 Ultra｜Fold8｜Flip8系列、Galaxy S26系列(含FE)、Galaxy Tab S12系列。"
  },
  {
    id: 38,
    category: "星讚禮與Rewards",
    question: "【活動7：Samsung Rewards 放大2倍】本折價券序號「不得」與下列哪一組活動併用？",
    options: ["買就送、現折優惠", "教育優惠活動、加價購與配件購物金（及Members、加價購之穿戴）", "KOL 合作活動、BUNNIT", "星讚禮"],
    answer: 1,
    explanation: "公告第9頁及第18頁：不得與「教育優惠活動、加價購與配件購物金」兌換之主機併用（第18頁表亦顯示不可與加價購之穿戴、教育/校園併用，但可與買就送、現折、KOL、加價購之主機、BUNNIT、Members、星讚禮併用）。"
  },
  {
    id: 39,
    category: "星讚禮與Rewards",
    question: "【活動7：Samsung Rewards 放大2倍】關於 Rewards 折價券的疊加與兌換次數限制，下列何者正確？",
    options: ["同一台主機可疊加使用兩張不同面額折價券", "每台主機限用一張折價券；每個三星帳號每月僅能兌換一次該面額折價券", "若結帳金額低於折價券面額，多餘部分可退還現金找零", "折價券序號可轉贈給親友使用"],
    answer: 1,
    explanation: "公告第9頁注意事項：每台主機限用一張折價券，不同面額不得疊加；每個三星帳號每月僅能兌換一次該面額；結帳金額需大於零元，低於面額不找零；不得轉贈。"
  },
  {
    id: 40,
    category: "星讚禮與Rewards",
    question: "【活動7：Samsung Rewards 放大2倍】本活動期間為何？",
    options: ["11/1(日)-11/30(一)", "9/25(五)-11/30(一)", "10/1(四)-12/31(四)", "8/11(二)-12/31(四)"],
    answer: 1,
    explanation: "公告第9頁：活動期間為 9/25(五)-11/30(一)。"
  },

  // --- 活動8：Samsung Care+ (Q41 ~ Q46) ---
  {
    id: 41,
    category: "Care+與數位服務",
    question: "【活動8：加購 Samsung Care+】8/11~12/31 購買 Z Fold8 Ultra 或 Z Fold8 同時投保 Care+，依交付方式可享什麼優惠？",
    options: ["一次交付：悠遊卡 $1,000；分期交付：首 4 個月保費優惠", "一次交付：悠遊卡 $500；分期交付：首 2 個月保費優惠", "一次交付：悠遊卡 $1,000；分期交付：首 2 個月保費優惠", "一次交付：悠遊卡 $200；分期交付：首 1 個月保費優惠"],
    answer: 0,
    explanation: "公告第9~10頁：Z Fold8 Ultra｜Fold8 一次交付送悠遊卡加值金 NT$1,000；分期交付享首 4 個月保費優惠。"
  },
  {
    id: 42,
    category: "Care+與數位服務",
    question: "【活動8：加購 Samsung Care+】購買 Galaxy Z Flip8 同時投保 Care+，一次交付與分期交付分別享什麼優惠？",
    options: ["悠遊卡 $1,000 / 首 4 個月保費優惠", "悠遊卡 $500 / 首 2 個月保費優惠", "悠遊卡 $200 / 首 1 個月保費優惠", "悠遊卡 $100 / 首 1 個月保費優惠"],
    answer: 1,
    explanation: "公告第9~10頁：Galaxy Z Flip8 一次交付送悠遊卡加值金 NT$500；分期交付享首 2 個月保費優惠。"
  },
  {
    id: 43,
    category: "Care+與數位服務",
    question: "【活動8：加購 Samsung Care+】購買 Galaxy S26 旗艦系列同時投保 Care+，一次交付與分期交付分別享什麼優惠？",
    options: ["悠遊卡 $500 / 首 2 個月保費優惠", "悠遊卡 $200 / 首 1 個月保費優惠", "悠遊卡 $100 / 首 1 個月保費優惠", "悠遊卡 $300 / 首 1 個月保費優惠"],
    answer: 1,
    explanation: "公告第10頁：Galaxy S26 旗艦系列一次交付送悠遊卡加值金 NT$200；分期交付享首 1 個月保費優惠。"
  },
  {
    id: 44,
    category: "Care+與數位服務",
    question: "【活動8：加購 Samsung Care+】購買 Galaxy A57 5G 或 Galaxy Watch Ultra2 / Watch9 同時投保 Care+，優惠內容為何？",
    options: ["一次交付送悠遊卡 $200 / 分期首 2 個月保費優惠", "一次交付送悠遊卡 $100 / 分期首 1 個月保費優惠", "一次交付送悠遊卡 $500 / 分期首 1 個月保費優惠", "僅有分期首 1 個月優惠，無一次交付優惠"],
    answer: 1,
    explanation: "公告第10頁：Galaxy A57 5G 與 Galaxy Watch Ultra2｜Watch9 皆為一次交付送悠遊卡加值金 NT$100；分期交付享首 1 個月保費優惠。"
  },
  {
    id: 45,
    category: "Care+與數位服務",
    question: "【活動8：加購 Samsung Care+】下列哪一組產品「有」包含在 11 月公告 Care+ 投保優惠名單內？",
    options: ["Galaxy Tab S12 Ultra", "Galaxy A57 5G", "Galaxy Watch8 Classic", "Galaxy Buds4 Pro"],
    answer: 1,
    explanation: "公告第9~10頁：適用機型為 Z Fold8 Ultra/Fold8、Z Flip8、S26旗艦系列、A57 5G、Watch Ultra2/Watch9。"
  },
  {
    id: 46,
    category: "Care+與數位服務",
    question: "【活動8：加購 Samsung Care+】加購 Care+ 優惠的活動期間與投保條件為何？",
    options: ["11/1~11/30，限現金付款", "8/11(二)-12/31(四)，須經核保審核通過並完成信用卡授權", "10/1~12/31，可事後於一個月內補投保", "11/1~12/31，僅限街邊店"],
    answer: 1,
    explanation: "公告第9頁：於 8/11(二)-12/31(四) 購買指定機型同時投保（含 Care+ Lite），經核保審核通過並完成信用卡授權即可享有。"
  },

  // --- 活動9 & 11：指定機型加購 & 穿戴單購 (Q47 ~ Q57) ---
  {
    id: 47,
    category: "穿戴加購與單購",
    question: "【活動9：指定機型加購】11/1(日)-11/16(一) 上半月購買 Galaxy 全系列手機/平板/手錶，加購指定 Buds 系列或 Fit3 享幾折優惠？",
    options: ["7 折", "8 折", "85 折", "9 折"],
    answer: 0,
    explanation: "公告第10頁表格：11/1(日)-11/16(一) 享加購 7 折優惠。"
  },
  {
    id: 48,
    category: "穿戴加購與單購",
    question: "【活動9：指定機型加購】11/17(二)-11/30(一) 下半月購買 Galaxy 全系列手機/平板/手錶，加購指定 Buds 系列、Watch 系列或 Fit3 改享幾折優惠？",
    options: ["7 折", "8 折", "85 折", "9 折"],
    answer: 3,
    explanation: "公告第10頁表格：11/17(二)-11/30(一) 加購指定 Buds/Fit3/Watch 皆改為享加購 9 折優惠。"
  },
  {
    id: 49,
    category: "穿戴加購與單購",
    question: "【活動9：指定機型加購】購買 Galaxy 全系列「手機/平板」，在 11/1(日)-11/16(一) 加購指定 Galaxy Watch 系列享幾折優惠？",
    options: ["7 折", "8 折", "85 折", "9 折"],
    answer: 2,
    explanation: "公告第10頁表格：購買手機/平板加購 Watch8 Classic / Watch8 / Watch Ultra2 / Watch9，在 11/1~11/16 享「加購 85 折優惠」（11/17~11/30 享 9 折）。"
  },
  {
    id: 50,
    category: "穿戴加購與單購",
    question: "【活動9：指定機型加購】購買 Galaxy Z8 / S26 旗艦系列加購「Galaxy Ring」，在 11 月份的折扣為何？",
    options: ["上半月 7 折、下半月 9 折", "全月（11/1~11/30）皆享加購 85 折（註：表列上半月85折/下半月9折？請注意表跨欄！）", "11/1~11/16 享 85 折，11/17~11/30 享 9 折", "全月皆享 7 折"],
    answer: 2,
    explanation: "公告第10頁表格：請仔細看第10頁表格，11/1~11/16 欄位中 Galaxy Ring 為「享加購 85 折優惠」，而 11/17~11/30 欄位則整個合併為「享加購 9 折優惠」（此題考驗對第10頁表格合併儲存格的精準判讀：11/17起 Ring 同樣走 9 折欄位）。"
  },
  {
    id: 51,
    category: "穿戴加購與單購",
    question: "【活動9：指定機型加購】顧客購買「Galaxy Watch9 手錶」，請問可以同時用加購優惠購買下列哪一項產品？",
    options: ["另一支 Galaxy Watch8", "Galaxy Buds4 Pro 或 Galaxy Fit3", "Galaxy Ring", "不能加購任何穿戴"],
    answer: 1,
    explanation: "公告第10頁表格：購買機型「Galaxy 全系列手機/平板/手錶」可加購 Buds 系列與 Fit3；而加購 Watch 系列僅限購買「手機/平板」，加購 Ring 僅限「Z8/S26旗艦系列」。"
  },
  {
    id: 52,
    category: "穿戴加購與單購",
    question: "【活動9：指定機型加購】每台 Galaxy 指定主機，最多可同時加購幾項穿戴商品？",
    options: ["僅能從 Watch、Buds、Fit3、Ring 中擇一加購乙台", "最多可同時加購 Watch 乙台、Buds 乙台、Fit3 乙台、Ring 乙台", "每項穿戴最多可加購兩台", "僅限加購 Watch 與 Buds 各乙台"],
    answer: 1,
    explanation: "公告第10頁活動限制：每台 Galaxy 指定機型，最多可同時加購 Galaxy Watch 系列乙台、Galaxy Buds 系列乙台、Galaxy Fit3 乙台、Galaxy Ring 乙台。"
  },
  {
    id: 53,
    category: "穿戴加購與單購",
    question: "【活動9：指定機型加購】關於加購活動的併用限制，下列敘述何者正確？",
    options: ["加購之主機不可與買就送併用", "被加購之穿戴可與現折優惠、Members 併用", "加購之主機可與「指定買就送、舊換新」併用；被加購之穿戴不得與「合作品牌加碼折價」併用", "加購之主機可與教育優惠併用"],
    answer: 2,
    explanation: "公告第10頁：加購之主機可與指定買就送、舊換新併用，不得與 Members、教育/校園優惠併用；被加購之穿戴不得與合作品牌加碼折價併用。"
  },
  {
    id: 54,
    category: "穿戴加購與單購",
    question: "【活動11：單購指定 Watch & Buds】上半月 11/1~11/16 單購指定穿戴享 7 折優惠，請問下列哪一款「不在」這波 7 折名單內？",
    options: ["Galaxy Watch8 Classic（折 $5,097）", "Galaxy Buds4 Pro（折 $2,247）", "Galaxy Buds4（折 $1,557） & Buds3 FE（折 $1,197）", "Galaxy Watch Ultra2"],
    answer: 3,
    explanation: "公告第11~12頁：11/1~11/16 單購 7 折機型為 Watch8 Classic、Buds4 Pro、Buds4、Buds3 FE；Watch Ultra2 是在下半月 11/17~11/30 才有定額現折。"
  },
  {
    id: 55,
    category: "穿戴加購與單購",
    question: "【活動11：單購指定 Watch & Buds】下半月 11/17~11/30 單購指定穿戴改為定額現折，請問「Watch Ultra2」與「Watch9」分別折抵多少？",
    options: ["$5,097 與 $3,500", "$3,500 與 $2,500", "$4,000 與 $3,000", "$2,500 與 $1,500"],
    answer: 1,
    explanation: "公告第12頁表格：11/17~11/30 單購折抵金額：Watch Ultra2 折 NT$3,500、Watch9 折 NT$2,500、Buds4 Pro 折 NT$1,500、Buds4 折 NT$1,000。"
  },
  {
    id: 56,
    category: "穿戴加購與單購",
    question: "【活動11：單購指定 Watch & Buds】下半月 11/17~11/30 單購「Buds4 Pro」與「Buds4」分別可現折多少元？",
    options: ["$2,247 與 $1,557", "$1,500 與 $1,000", "$1,000 與 $800", "$1,500 與 $500"],
    answer: 1,
    explanation: "公告第12頁表格：11/17~11/30 單購 Buds4 Pro 折 NT$1,500、Buds4 折 NT$1,000。"
  },
  {
    id: 57,
    category: "穿戴加購與單購",
    question: "【活動11：單購指定 Watch & Buds】單購穿戴優惠「不得」與下列哪些活動併用？",
    options: ["Members、加價購之穿戴、教育優惠、校園優惠", "星讚禮", "街邊店銀行刷卡滿額禮", "以上皆可併用"],
    answer: 0,
    explanation: "公告第12頁活動限制：本活動不得與「Members、加價購之穿戴、教育優惠、校園優惠」併用。"
  },

  // --- 活動10：Samsung Finance+ 無卡分期 (Q58 ~ Q62) ---
  {
    id: 58,
    category: "銀行與SF+分期",
    question: "【活動10：SF+ 無卡分期】使用 Samsung Finance+ 結帳享滿萬現折優惠，適用的產品類別為何？",
    options: ["Galaxy 手機(不限型號) 及 Galaxy 平板(限 5G 版)", "僅限 Z8 與 S26 旗艦手機", "全館手機、平板(含 Wi-Fi 版)及手錶", "僅限 Galaxy 平板全系列"],
    answer: 0,
    explanation: "公告第3頁及第11頁：購買 Galaxy 手機（不限型號）、平板 5G 版（限 5G 版），並使用 SF+ 結帳（不限期數）。"
  },
  {
    id: 59,
    category: "銀行與SF+分期",
    question: "【活動10：SF+ 無卡分期】單筆最終結帳金額（含稅）在以下三個級距時，分別可折抵多少元？（1萬~24,999 / 25,000~39,999 / 40,000以上）",
    options: ["$100 / $200 / $300", "$200 / $300 / $500", "$200 / $400 / $600", "$300 / $500 / $1,000"],
    answer: 1,
    explanation: "公告第11頁表格：NT$10,000~$24,999 折 NT$200；NT$25,000~$39,999 折 NT$300；NT$40,000(含)以上折 NT$500。"
  },
  {
    id: 60,
    category: "銀行與SF+分期",
    question: "【活動10：SF+ 無卡分期】<活動2> 至指定頁面完成登錄，加碼再送多少 AFTEE 折扣金？",
    options: ["NT$200", "NT$300", "NT$500", "NT$1,000"],
    answer: 1,
    explanation: "公告第11頁：至指定頁面登錄，加碼再送 AFTEE 折扣金 NT$300，可用於所有 AFTEE 合作通路作折抵。"
  },
  {
    id: 61,
    category: "銀行與SF+分期",
    question: "【活動10：SF+ 無卡分期】SF+ 滿萬折抵優惠可與原購機優惠併用，但「不得」與下列哪項活動併用？",
    options: ["買就送、現折優惠", "校園優惠、教育優惠", "Samsung Rewards", "星讚禮"],
    answer: 1,
    explanation: "公告第11頁活動限制：本活動可與原購機優惠活動同時併用，不得與「校園優惠、教育優惠」等活動併用。"
  },
  {
    id: 62,
    category: "銀行與SF+分期",
    question: "【活動10：SF+ 無卡分期】關於「結帳金額」門檻的計算方式，下列何者正確？",
    options: ["以商品原價計算，未折扣前達門檻即可", "以參加其他優惠活動折扣後的「最終結帳金額」（不含 SF+ 本身之滿萬折抵）計算", "可以合併搭配現金或信用卡混合支付一起湊滿額", "全台所有三星智慧館門市皆可申辦 SF+"],
    answer: 1,
    explanation: "公告第11頁注意事項：結帳金額為參加其他優惠活動折扣後的最終結帳金額（不含 SF+ 本身折抵）；不得與其他產品或支付方式搭配使用；僅限 SF+ 指定申辦門市適用。"
  },

  // --- 活動12 & 13 & 18 & 19：Music Studio 5 / Google AI Pro / Tab S12 / Strava (Q63 ~ Q68) ---
  {
    id: 63,
    category: "Care+與數位服務",
    question: "【活動12：Music Studio 5】11/1~12/31 於全台三星智慧館購買 Music Studio 5，可享限時購機現折多少元？",
    options: ["NT$1,000", "NT$1,500", "NT$2,000", "NT$3,000"],
    answer: 2,
    explanation: "公告第12頁：購買 Music Studio 5 享限時購機現折 NT$2,000 優惠（活動期間 11/1~12/31）。"
  },
  {
    id: 64,
    category: "Care+與數位服務",
    question: "【活動13：Google AI Pro 免費試用】即日起至 2027/8/1 購買 Galaxy Z Fold8 Ultra / Z Fold8 / Z Flip8，可免費享有哪些福利？",
    options: ["免費 3 個月 Google AI Pro + 2TB 雲端空間", "免費 6 個月 Google AI Pro + 5TB 雲端空間", "免費 12 個月 Google AI Pro + 5TB 雲端空間", "免費 6 個月 Notability + 1TB 雲端空間"],
    answer: 1,
    explanation: "公告第12頁：享免費 6 個月 Google AI Pro（含 5TB 雲端空間）。"
  },
  {
    id: 65,
    category: "買就送",
    question: "【活動18：Tab S12 購機禮】11/1~11/30 購買 Galaxy Tab S12 Ultra | S12+，贈送哪一款實體配件？",
    options: ["原廠鍵盤皮套", "多角度書本式保護套（送完為止）", "45W 快充旅充頭", "S Pen 補充筆芯組"],
    answer: 1,
    explanation: "公告第14頁：購買 Galaxy Tab S12 Ultra | S12+ 送多角度書本式保護套（送完為止）。"
  },
  {
    id: 66,
    category: "買就送",
    question: "【活動18：Tab S12 購機禮】購買 Tab S12 Ultra | S12+ 享 3 款專業軟體 APP 免費體驗，下列免費月數何者完全正確？",
    options: ["Photoshop 4個月、Notability 6個月、Google AI Pro 6個月", "Photoshop 6個月、Notability 4個月、Google AI Pro 6個月", "Photoshop 4個月、Notability 4個月、Google AI Pro 3個月", "Photoshop 12個月、Notability 6個月、Google AI Pro 6個月"],
    answer: 0,
    explanation: "公告第14頁：Photoshop Photo Editor（免費 4 個月）、Notability（免費 6 個月）、Google AI Pro（免費 6 個月）。"
  },
  {
    id: 67,
    category: "Care+與數位服務",
    question: "【活動19：Strava App 免費體驗】購買哪兩款手錶並於 2027/7/31 前開通，可享 Strava App 免費使用 60 天？",
    options: ["Galaxy Watch8 & Watch8 Classic", "Galaxy Watch Ultra2 & Galaxy Watch9", "Galaxy Watch Ultra (2025) & Watch8", "Galaxy Fit3 & Watch9"],
    answer: 1,
    explanation: "公告第14頁：購買 Galaxy Watch Ultra2 & Galaxy Watch9 並於 2027/7/31 前開通即可享有 Strava App 60 天免費使用（建議售價 NT$450）。"
  },
  {
    id: 68,
    category: "Care+與數位服務",
    question: "【活動13 & 19】購買 Z8 系列送 Google AI Pro 與購買 Watch Ultra2/9 送 Strava App 的活動截止日分別為何時？",
    options: ["皆為 2026/12/31", "Google AI Pro 至 2027/8/1；Strava App 至 2027/7/31", "皆為 2026/11/30", "Google AI Pro 至 2027/1/25；Strava App 至 2027/6/30"],
    answer: 1,
    explanation: "公告第12頁及第14頁：Google AI Pro 為即日起~2027/8/1；Strava App 為即日起~2027/7/31。"
  },

  // --- 活動14：Samsung Members 購機折價 (Q69 ~ Q74) ---
  {
    id: 69,
    category: "MEMBERS優惠",
    question: "【活動14：Samsung Members 折價】持有指定機型用戶領取序號後，哪一款機型現折金額最高（NT$5,000）？",
    options: ["Galaxy Watch Ultra2", "Galaxy Watch8 Classic", "Galaxy Tab S12 Ultra", "Galaxy Watch9"],
    answer: 1,
    explanation: "公告第13頁表格：Galaxy Watch8 Classic 現折 NT$5,000 為最高。"
  },
  {
    id: 70,
    category: "MEMBERS優惠",
    question: "【活動14：Samsung Members 折價】憑 Members 序號購買「Watch Ultra2 / Watch8」與「Watch9」，分別可現折多少元？",
    options: ["$4,000 與 $3,000", "$5,000 與 $4,000", "$3,500 與 $2,500", "$2,500 與 $2,000"],
    answer: 0,
    explanation: "公告第13頁表格：Watch Ultra2 與 Watch8 折 NT$4,000；Watch9 折 NT$3,000。"
  },
  {
    id: 71,
    category: "MEMBERS優惠",
    question: "【活動14：Samsung Members 折價】憑 Members 序號購買平板，下列哪一組機型皆為現折「NT$2,500」？",
    options: ["Tab S12 Ultra / S12+ / Tab S11 Ultra / Tab S10+", "Tab S11 / Tab S10 FE+ / Tab S10 FE", "Tab S10 Lite / Tab A11+", "僅限 Tab S12 Ultra 折 $2,500"],
    answer: 0,
    explanation: "公告第12頁表格：Tab S12 Ultra｜S12+、Tab S11 Ultra、Tab S10+ 皆為現折 NT$2,500；Tab S11、S10 FE+、S10 FE 為折 NT$2,000；Tab S10 Lite 為折 NT$1,000。"
  },
  {
    id: 72,
    category: "MEMBERS優惠",
    question: "【活動14：Samsung Members 折價】憑 Members 序號購買「Galaxy Fit3 / Buds4 Pro」、「Buds4」、「Buds3 FE」，分別現折多少？",
    options: ["$1,500 / $1,000 / $800", "$1,000 / $800 / $500", "$1,000 / $500 / $300", "$800 / $500 / $300"],
    answer: 1,
    explanation: "公告第13頁表格：Fit3 與 Buds4 Pro 折 NT$1,000；Buds4 折 NT$800；Buds3 FE 折 NT$500。"
  },
  {
    id: 73,
    category: "MEMBERS優惠",
    question: "【活動14：Samsung Members 折價】使用 Members 折價序號，「不得」與下列哪一組活動併用？",
    options: ["舊換新、換購優惠(舊換新加碼)", "星讚禮、買就送", "Samsung Wallet折價（指第13頁原文寫法）、加價購之穿戴、教育優惠、校園優惠、現折優惠", "BUNNIT"],
    answer: 2,
    explanation: "公告第13頁活動限制：不得與「Samsung Wallet 折價、加價購之穿戴、教育優惠、校園優惠」併用（且第18頁表亦不得與現折優惠併用），可與「舊換新、換購優惠(舊換新加碼)」等併用。"
  },
  {
    id: 74,
    category: "MEMBERS優惠",
    question: "【活動14：Samsung Members 折價】若顧客的 Members 帳號中出現「多台主機合促案併一券」的優惠券狀況，應該如何處理？",
    options: ["全部一起折抵在同一筆訂單", "僅可擇一優惠使用，推薦銷售時需再留意", "可以拆成兩筆發票重複使用同一組序號", "無法使用該序號"],
    answer: 1,
    explanation: "公告第13頁注意事項：會有多台主機合促案併一券狀況，僅可擇一優惠使用。"
  },

  // --- 活動15, 16, 17：銀行刷卡與分期加購 (Q75 ~ Q82) ---
  {
    id: 75,
    category: "銀行與SF+分期",
    question: "【活動15：銀行刷卡回饋】星展銀行與聯邦銀行的刷卡滿額回饋與電子禮券活動，僅限哪種門市適用？",
    options: ["全台三星智慧館皆適用", "僅限三星智慧館「街邊店（獨立門市）」；「百貨店」皆不適用", "僅限三星智慧館「百貨店」；「街邊店」不適用", "僅限校園門市"],
    answer: 1,
    explanation: "公告第13頁紅字：刷卡金回饋與電子禮券活動指定門市為三星智慧館「街邊店」門市；「百貨店」門市皆不適用。"
  },
  {
    id: 76,
    category: "銀行與SF+分期",
    question: "【活動15：銀行刷卡回饋】星展銀行最高回饋 NT$3,700 是如何組成的？",
    options: ["分期滿6萬回饋 $2,500 + 分期新戶 $200 + 單筆分期滿5萬電子禮券 $1,000", "分期滿6萬回饋 $3,000 + 電子禮券 $700", "分期滿5萬回饋 $2,700 + 電子禮券 $1,000", "分期滿3.5萬回饋 $1,300 + 分期滿6萬 $2,400"],
    answer: 0,
    explanation: "公告第13頁注意事項：最高 $3,700 回饋 = 星展分期滿額最高 NT$2,500 + 星展分期新戶 NT$200 + 電子禮券 NT$1,000。"
  },
  {
    id: 77,
    category: "銀行與SF+分期",
    question: "【活動15：銀行刷卡回饋】星展銀行分期滿 NT$8,000、NT$35,000、NT$60,000，分別回饋多少？",
    options: ["$200 / $1,000 / $2,000", "$200 / $1,300 / $2,500", "$300 / $1,300 / $2,500", "$200 / $1,500 / $3,000"],
    answer: 1,
    explanation: "公告第13頁：星展分期滿 $8,000 回饋 $200；滿 $35,000 回饋 $1,300；滿 $60,000 回饋 $2,500。"
  },
  {
    id: 78,
    category: "銀行與SF+分期",
    question: "【活動15：銀行刷卡回饋】聯邦銀行分期滿 NT$15,000、NT$30,000、NT$40,000、NT$60,000，分別回饋多少？",
    options: ["$300 / $600 / $900 / $1,600", "$300 / $600 / $1,000 / $2,000", "$200 / $500 / $1,000 / $1,600", "$300 / $800 / $1,200 / $2,000"],
    answer: 0,
    explanation: "公告第13頁：聯邦分期滿 $15,000→$300；滿 $30,000→$600；滿 $40,000→$900；滿 $60,000→$1,600。"
  },
  {
    id: 79,
    category: "銀行與SF+分期",
    question: "【活動15：電子禮券回饋】使用星展或聯邦信用卡於指定街邊店全館單筆分期消費滿多少元以上，享電子禮券 NT$1,000 乙份？每家銀行限量幾份？",
    options: ["滿 NT$40,000；限量 500 份", "滿 NT$50,000(含)以上；每家銀行限量 300 份", "滿 NT$60,000；限量 300 份", "滿 NT$35,000；限量 200 份"],
    answer: 1,
    explanation: "公告第13~14頁：單筆消費滿 NT$50,000(含)以上分期付款享電子禮券 NT$1,000 乙份，每家銀行限量發送 300 份。"
  },
  {
    id: 80,
    category: "銀行與SF+分期",
    question: "【活動16：星展分期配件加購】11/1~12/31 持星展信用卡分期購買 Z8 / S26(含FE) / S25 旗艦系列，可享多少元加購「45W 快充旅充頭(單孔 Type C)」？",
    options: ["NT$399", "NT$490", "NT$590", "NT$690"],
    answer: 1,
    explanation: "公告第14頁：星展銀行分期享 NT$490 加購 45W 快充旅充頭（建議售價 NT$1,290，限量 500 名）。"
  },
  {
    id: 81,
    category: "銀行與SF+分期",
    question: "【活動17：永豐分期配件加購】11/1~12/31 持永豐信用卡分期購買 Z8 / S26(含FE) / S25 旗艦系列，可享多少元加購「雙向閃電閃充行動電源(10,000mAh, 25W)」？",
    options: ["NT$299", "NT$399", "NT$490", "NT$599"],
    answer: 1,
    explanation: "公告第14頁：永豐銀行分期享 NT$399 加購雙向閃電閃充行動電源（建議售價 NT$1,290，限量 500 份）。"
  },
  {
    id: 82,
    category: "銀行與SF+分期",
    question: "【活動16 & 17：銀行分期配件加購】星展與永豐銀行分期配件加購優惠，適用哪些門市？又不得與哪些活動併用？",
    options: ["限街邊店；不得與買就送併用", "全台三星智慧館適用；不得與「教育優惠、校園優惠」併用", "限百貨店；不得與加價購併用", "全台三星智慧館適用；不得與任何活動併用"],
    answer: 1,
    explanation: "公告第14頁：至全台三星智慧館皆適用（不限街邊店）；不得與「教育優惠、校園優惠」併用，可與「買就送、加價購」併用。"
  },

  // --- 活動20：2026 Galaxy 教育優惠活動 (Q83 ~ Q88) ---
  {
    id: 83,
    category: "教育優惠",
    question: "【活動20：教育優惠】適用對象須使用哪一種電子郵件信箱於三星 Galaxy 教育優惠網站登錄，才能領取優惠序號？",
    options: ["個人 Gmail 信箱", "教育部 .edu.tw 電子郵件信箱", "公司行號 .com.tw 信箱", "Yahoo 信箱"],
    answer: 1,
    explanation: "公告第14頁：凡活動適用對象使用教育部 .edu.tw 電子郵件信箱填寫資料並完成登錄即可領取。"
  },
  {
    id: 84,
    category: "教育優惠",
    question: "【活動20：教育優惠】教育優惠各產品類別的折數為何？（平板 / 手錶 / Fit3與指定耳機）",
    options: ["平板 9 折 / 手錶 8 折 / Fit3 與耳機 7 折", "平板 85 折 / 手錶 8 折 / 耳機 7 折", "平板 9 折 / 手錶 85 折 / 耳機 75 折", "全品項一律 8 折"],
    answer: 0,
    explanation: "公告第15頁表格：指定平板 9 折；指定手錶（Watch8/8 Classic/Ultra 2025/Ultra2/Watch9）8 折；Galaxy Fit3 與指定耳機（Buds3/3 Pro/3 FE/4 Pro/4）7 折。"
  },
  {
    id: 85,
    category: "教育優惠",
    question: "【活動20：教育優惠】下列哪一款平板「有」包含在教育優惠 9 折名單內？",
    options: ["Galaxy Tab S12 全系列(含鍵盤套裝組) 與 Tab A11+", "僅限 Tab S12 Ultra 單機版（不含鍵盤組）", "僅限 Tab S11 系列", "不包含 Tab S10 Lite"],
    answer: 0,
    explanation: "公告第15頁表格：平板 9 折包含 Tab S12/S11/S10 全系列(含鍵盤套裝組)、Tab S10 FE、Tab S10 FE+、Tab S10 Lite、Tab A11+。"
  },
  {
    id: 86,
    category: "教育優惠",
    question: "【活動20：教育優惠】教育優惠序號的使用期限到何時為止？",
    options: ["領取後 7 天內", "領取後 14 天內", "領取當月最後一日 23:59 止（未於領取當月使用即失效）", "統一至 2026/12/31 止"],
    answer: 2,
    explanation: "公告第15頁注意事項：優惠序號使用期限至「領取當月最後一日 23:59 止」，若未於領取當月使用即失效。"
  },
  {
    id: 87,
    category: "教育優惠",
    question: "【活動20：教育優惠】教育優惠活動「唯一」可以與下列哪兩項活動併用？",
    options: ["買就送、舊換新", "換購優惠(舊換新加碼)、Members", "星讚禮、加價購", "KOL 折價、Rewards"],
    answer: 0,
    explanation: "公告第15頁活動限制：本活動可與「買就送、舊換新」活動併用，不得與「換購優惠(舊換新加碼)、Members、加價購」等其餘活動併用。"
  },
  {
    id: 88,
    category: "教育優惠",
    question: "【活動20：教育優惠】哪 6 所校園門市所在學校的學生及教職員，僅能申請「校園優惠序號」（開頭 CTY/CWY/CEY）？",
    options: ["台大、台科大、台師大、成大、高科大、南臺科大", "台大、清大、交大、政大、成大、中山", "輔大、淡江、逢甲、東海、中原、元智", "台大、北科大、中央、中興、中正、中山"],
    answer: 0,
    explanation: "公告第15頁常見 FAQ：含國立台灣大學、台灣科技大學、台灣師範大學、台南成功大學、高雄科技大學及南臺科技大學。"
  },

  // --- 活動21 & 22：星讚禮 & 期間限定刮刮樂 (Q89 ~ Q96) ---
  {
    id: 89,
    category: "星讚禮與Rewards",
    question: "【活動21：星讚禮】完成 LINE 官方帳號與三星帳號綁定，但該三星帳號自 2018 年至今無登錄送相關資料者，會級卡別為何？享有哪些禮遇？",
    options: ["新星卡；可享入會禮與生日禮", "三星好友卡；僅可享期間限定禮遇，無法享有入會禮及生日禮", "銀星卡；可享升級禮", "無任何會級卡別"],
    answer: 1,
    explanation: "公告第15頁：2018年至今無登錄送相關資料者，會級卡別為「三星好友卡」，可享期間限定禮遇，無法享有入會禮及生日禮優惠。"
  },
  {
    id: 90,
    category: "星讚禮與Rewards",
    question: "【活動21：星讚禮】新星卡、銀星卡、金星卡的「入會禮」與「生日禮」分別為多少元？",
    options: ["入會禮皆 $300；生日禮依序為 $300 / $500 / $1,000", "入會禮依序為 $100/$300/$500；生日禮皆 $500", "入會禮皆 $500；生日禮依序為 $500 / $800 / $1,000", "入會禮皆 $300；生日禮依序為 $300 / $600 / $1,200"],
    answer: 0,
    explanation: "公告第16頁：新星卡(入會$300/生日$300)、銀星卡(入會$300/生日$500/升級$500)、金星卡(入會$300/生日$1,000/升級$1,000)。"
  },
  {
    id: 91,
    category: "星讚禮與Rewards",
    question: "【活動21：星讚禮】關於星讚禮「升級禮」的面額，升級至「銀星卡」與升級至「金星卡」分別可獲得多少元？",
    options: ["$300 與 $500", "$500 與 $1,000", "$500 與 $800", "$1,000 與 $2,000"],
    answer: 1,
    explanation: "公告第16頁：升級至銀星卡贈送升級禮 NT$500；升級至金星卡贈送升級禮 NT$1,000。"
  },
  {
    id: 92,
    category: "星讚禮與Rewards",
    question: "【活動21：星讚禮】星讚禮「生日禮」每年僅能領一次，是以什麼時間點的會級卡別作為發放依據？",
    options: ["生日當天的會級卡別", "生日前一個月月底最後一天的會級卡別", "生日前一週的會級卡別", "當年度 1 月 1 日的會級卡別"],
    answer: 1,
    explanation: "公告第15頁注意事項：生日禮每年僅能領一次，以「生日前一個月月底最後一天」的會級卡別做為發放依據。"
  },
  {
    id: 93,
    category: "星讚禮與Rewards",
    question: "【活動21：星讚禮】星讚禮專案折價序號「可兌換」的品項包含下列哪些？",
    options: ["手機、平板、穿戴、螢幕、The Freestyle、原廠配件", "僅限手機與平板", "僅限原廠配件", "包含非原廠副廠配件"],
    answer: 0,
    explanation: "公告第16頁：折價序號可兌換品項為手機、平板、穿戴、螢幕、The Freestyle、原廠配件。"
  },
  {
    id: 94,
    category: "星讚禮與Rewards",
    question: "【活動21：星讚禮】關於星讚禮折價序號的併用規則，下列何者正確？",
    options: ["入會禮、生日禮、升級禮彼此「不可」併用", "入會禮、生日禮、升級禮「可」併用；且本活動可與買就送、換購優惠、Members、加價購主機併用，但不得與教育/校園優惠併用", "可與教育優惠併用", "若主機結帳金額等於優惠券面額，可以 0 元結帳"],
    answer: 1,
    explanation: "公告第16頁：入會禮、生日禮、升級禮可併用；可與買就送、換購優惠、Samsung Members、加價購(主機)等併用，不得與教育/校園優惠併用；主機結帳金額必須「大於」優惠券面額。"
  },
  {
    id: 95,
    category: "星讚禮與Rewards",
    question: "【活動22：星讚禮刮刮樂】刮刮樂活動已於 10/31 結束，但抽中的「三星智慧館購物金 ($1,000 / $500 / $300)」使用期限至何時止？",
    options: ["2026/11/30(一) 止", "2026/12/31(四) 止", "2027/1/25(一) 止", "永久有效"],
    answer: 1,
    explanation: "公告第16頁及第18頁：活動於 10/31 結束，購物金使用期限自電子優惠券發券日起至 2026/12/31(四) 止。"
  },
  {
    id: 96,
    category: "星讚禮與Rewards",
    question: "【活動22：星讚禮刮刮樂】刮刮樂抽中的「三星智慧館購物金」適用商品範圍為何？單筆結帳金額需符合什麼條件？",
    options: ["Galaxy 手機、平板、穿戴、原廠配件、The Freestyle、電腦螢幕及顯示器；單筆結帳金額須「高於」電子優惠券面額", "僅限 Galaxy 手機；結帳金額等於面額即可折抵", "全館任何商品（含副廠配件）皆可用", "可拆分兩筆交易分次使用"],
    answer: 0,
    explanation: "公告第16~18頁：適用手機、平板、穿戴(手錶/耳機)、原廠配件、The Freestyle、電腦螢幕及顯示器；單筆結帳金額須「高於」面額（等於或低於無法使用）；每張限折抵一次不得拆分。"
  },

  // --- 第18頁活動併用表綜合情境題 (Q97 ~ Q100) ---
  {
    id: 97,
    category: "活動併用表",
    question: "【第18頁併用表】顧客購買 Galaxy Z Fold8 Ultra，下列哪一組優惠「可以」全部同時併用？",
    options: ["現折 $2,000 ＋ 買就送購物車袋 ＋ KOL 折 $1,000 ＋ Samsung Rewards 折價券 ＋ 星讚禮", "現折 $2,000 ＋ Samsung Members 序號 ＋ 星讚禮", "KOL 折 $1,000 ＋ 教育優惠 ＋ 買就送", "BUNNIT 折 $2,000 ＋ 教育優惠"],
    answer: 0,
    explanation: "公告第18頁併用表：現折優惠、買就送、KOL合作活動、Samsung Rewards、星讚禮這五項兩兩交叉全部都是「V（可併用）」！"
  },
  {
    id: 98,
    category: "活動併用表",
    question: "【第18頁併用表】顧客購買手機並「加價購 Watch9 享 85 折」，請問該「被加價購之手錶（加價購之穿戴）」可以再搭配下列哪一項活動折價？",
    options: ["Samsung Members 序號", "星讚禮折價序號", "Samsung Rewards 折價券", "以上皆不可併用（加價購之穿戴不得與現折、Rewards、Members、星讚禮、教育/校園併用）"],
    answer: 3,
    explanation: "公告第18頁併用表：「加價購之穿戴」那一行，與現折、Samsung Rewards、Members、星讚禮、教育/校園全部為「X（不可併用）」！"
  },
  {
    id: 99,
    category: "活動併用表",
    question: "【第18頁併用表】下列哪兩項活動「可以」同時併用？",
    options: ["Samsung Members 序號 ＋ 現折優惠", "Samsung Members 序號 ＋ BUNNIT 舊機回收優惠", "教育優惠 ＋ 星讚禮", "教育優惠 ＋ Samsung Rewards"],
    answer: 1,
    explanation: "公告第18頁併用表：Members 與 BUNNIT 交叉為「V（可併用）」！Members 不可配現折、教育/校園、穿戴加購；教育優惠不可配星讚禮與 Rewards。"
  },
  {
    id: 100,
    category: "活動併用表",
    question: "【綜合情境題】11/20 顧客持 iPhone 來店購買 Galaxy S26 FE，下列哪一項敘述「錯誤」？",
    options: ["可參加買就送摺疊式購物車袋(大)黑", "可獲得跨系統 LINE 資料移轉服務乙次", "可使用 Samsung Rewards 折價券折抵", "出示指定 KOL 留言截圖可現折 NT$1,000"],
    answer: 3,
    explanation: "公告第5、7、8、9頁：S26 FE 適用買就送、跨系統 LINE 移轉、Samsung Rewards，也可參加 KOL 抽美型購物車，但唯獨「不適用 KOL 折價 NT$1,000」！"
  }
  ,{
    id: 101,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 Ultra (16+1TB)」（型號 SM-S9480）的建議售價為多少？",
    options: ["NT$67,900", "NT$65,900", "NT$71,900", "NT$55,900"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 Ultra (16+1TB)（SM-S9480）建議售價為 NT$67,900。"
  }
  ,{
    id: 102,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 Ultra (12+512G)」（型號 SM-S9480）的建議售價為多少？",
    options: ["NT$49,900", "NT$55,900", "NT$59,900", "NT$67,900"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 Ultra (12+512G)（SM-S9480）建議售價為 NT$55,900。"
  }
  ,{
    id: 103,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 Ultra (12+256G)」（型號 SM-S9480）的建議售價為多少？",
    options: ["NT$48,900", "NT$55,900", "NT$49,900", "NT$42,900"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 Ultra (12+256G)（SM-S9480）建議售價為 NT$49,900。"
  }
  ,{
    id: 104,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 + (12+512G)」（型號 SM-S9470）的建議售價為多少？",
    options: ["NT$42,900", "NT$49,900", "NT$55,900", "NT$48,900"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 + (12+512G)（SM-S9470）建議售價為 NT$48,900。"
  }
  ,{
    id: 105,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 + (12+256G)」（型號 SM-S9470）的建議售價為多少？",
    options: ["NT$42,900", "NT$39,900", "NT$48,900", "NT$44,900"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 + (12+256G)（SM-S9470）建議售價為 NT$42,900。"
  }
  ,{
    id: 106,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 (12+512G)」（型號 SM-S9420）的建議售價為多少？",
    options: ["NT$33,900", "NT$39,900", "NT$42,900", "NT$38,900"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 (12+512G)（SM-S9420）建議售價為 NT$39,900。"
  }
  ,{
    id: 107,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 (12+256G)」（型號 SM-S9420）的建議售價為多少？",
    options: ["NT$27,900", "NT$39,900", "NT$33,900", "NT$35,900"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 (12+256G)（SM-S9420）建議售價為 NT$33,900。"
  }
  ,{
    id: 108,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「S26 FE (8+256G)」（型號 SM-S741B）的建議售價為多少？",
    options: ["NT$22,490", "NT$27,900", "NT$33,900", "NT$25,900"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：S26 FE (8+256G)（SM-S741B）建議售價為 NT$25,900。"
  }
  ,{
    id: 109,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「Z Fold8 Ultra (16+1TB)」（型號 SM-F9760）的建議售價為多少？",
    options: ["NT$83,900", "NT$71,900", "NT$79,900", "NT$67,900"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Z Fold8 Ultra (16+1TB)（SM-F9760）建議售價為 NT$83,900。"
  }
  ,{
    id: 110,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「Z Fold8 Ultra (12+512G)」（型號 SM-F9760）的建議售價為多少？",
    options: ["NT$65,900", "NT$71,900", "NT$83,900", "NT$67,900"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Z Fold8 Ultra (12+512G)（SM-F9760）建議售價為 NT$71,900。"
  }
  ,{
    id: 111,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「Z Fold8 Ultra (12+256G)」（型號 SM-F9760）的建議售價為多少？",
    options: ["NT$59,900", "NT$71,900", "NT$65,900", "NT$67,900"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Z Fold8 Ultra (12+256G)（SM-F9760）建議售價為 NT$65,900。"
  }
  ,{
    id: 112,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「Z Fold8 (12+512G)」（型號 SM-F9710）的建議售價為多少？",
    options: ["NT$59,900", "NT$71,900", "NT$63,900", "NT$65,900"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Z Fold8 (12+512G)（SM-F9710）建議售價為 NT$65,900。"
  }
  ,{
    id: 113,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「Z Fold8 (12+256G)」（型號 SM-F9710）的建議售價為多少？",
    options: ["NT$59,900", "NT$55,900", "NT$65,900", "NT$49,900"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Z Fold8 (12+256G)（SM-F9710）建議售價為 NT$59,900。"
  }
  ,{
    id: 114,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「Z Flip8 (12+512G)」（型號 SM-F7760）的建議售價為多少？",
    options: ["NT$38,900", "NT$44,900", "NT$48,900", "NT$42,900"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Z Flip8 (12+512G)（SM-F7760）建議售價為 NT$44,900。"
  }
  ,{
    id: 115,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「Z Flip8 (12+256G)」（型號 SM-F7760）的建議售價為多少？",
    options: ["NT$33,900", "NT$44,900", "NT$38,900", "NT$40,900"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Z Flip8 (12+256G)（SM-F7760）建議售價為 NT$38,900。"
  }
  
  
  ,{
    id: 116,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A57 5G (12+512G)」（型號 SM-A576B）的建議售價為多少？",
    options: ["NT$22,490", "NT$26,990", "NT$24,990", "NT$29,990"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：A57 5G (12+512G)（SM-A576B）建議售價為 NT$26,990。"
  }
  ,{
    id: 117,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A57 5G (12+256G)」（型號 SM-A576B）的建議售價為多少？",
    options: ["NT$19,990", "NT$26,990", "NT$22,490", "NT$24,990"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：A57 5G (12+256G)（SM-A576B）建議售價為 NT$22,490。"
  }
  ,{
    id: 118,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A57 5G (8+256G)」（型號 SM-A576B）的建議售價為多少？",
    options: ["NT$18,490", "NT$22,490", "NT$16,990", "NT$19,990"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：A57 5G (8+256G)（SM-A576B）建議售價為 NT$19,990。"
  }
  ,{
    id: 119,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A37 5G (8+256G)」（型號 SM-A376B）的建議售價為多少？",
    options: ["NT$18,490", "NT$16,990", "NT$19,990", "NT$14,990"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：A37 5G (8+256G)（SM-A376B）建議售價為 NT$18,490。"
  }
  ,{
    id: 120,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A37 5G (8+128G)」（型號 SM-A376B）的建議售價為多少？",
    options: ["NT$14,990", "NT$16,990", "NT$18,490", "NT$19,990"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：A37 5G (8+128G)（SM-A376B）建議售價為 NT$16,990。"
  }
  ,{
    id: 121,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A27 5G (8+256G)」（型號 SM-A2760）的建議售價為多少？",
    options: ["NT$13,490", "NT$16,990", "NT$14,990", "NT$11,490"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：A27 5G (8+256G)（SM-A2760）建議售價為 NT$14,990。"
  }
  ,{
    id: 122,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A27 5G (8+128G)」（型號 SM-A2760）的建議售價為多少？",
    options: ["NT$11,490", "NT$14,990", "NT$16,990", "NT$13,490"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：A27 5G (8+128G)（SM-A2760）建議售價為 NT$13,490。"
  }
  ,{
    id: 123,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A17 5G (8+128G)」（型號 SM-A1760）的建議售價為多少？",
    options: ["NT$11,490", "NT$10,490", "NT$13,490", "NT$8,090"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：A17 5G (8+128G)（SM-A1760）建議售價為 NT$11,490。"
  }
  ,{
    id: 124,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A17 5G (6+128G)」（型號 SM-A1760）的建議售價為多少？",
    options: ["NT$8,090", "NT$10,490", "NT$11,490", "NT$13,490"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：A17 5G (6+128G)（SM-A1760）建議售價為 NT$10,490。"
  }
  ,{
    id: 125,
    category: "RRP-手機",
    question: "【11月 RRP 建議售價】請問「A07 5G (4+128G)」（型號 SM-A076B）的建議售價為多少？",
    options: ["NT$6,990", "NT$10,490", "NT$8,090", "NT$11,490"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：A07 5G (4+128G)（SM-A076B）建議售價為 NT$8,090。"
  }
  
  ,{
    id: 126,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Watch Ultra2」（型號 SM-L715）的建議售價為多少？",
    options: ["NT$22,900", "NT$18,990", "NT$24,900", "NT$19,900"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Watch Ultra2（SM-L715）建議售價為 NT$22,900。"
  }
  ,{
    id: 127,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Watch9 LTE 44mm」（型號 SM-L355）的建議售價為多少？",
    options: ["NT$13,900", "NT$15,900", "NT$14,900", "NT$16,990"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Watch9 LTE 44mm（SM-L355）建議售價為 NT$15,900。"
  }
  ,{
    id: 128,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Watch9 BT 44mm」（型號 SM-L350）的建議售價為多少？",
    options: ["NT$12,900", "NT$14,900", "NT$13,900", "NT$15,900"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Watch9 BT 44mm（SM-L350）建議售價為 NT$13,900。"
  }
  ,{
    id: 129,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Watch9 LTE 40mm」（型號 SM-L345）的建議售價為多少？",
    options: ["NT$12,900", "NT$13,900", "NT$15,900", "NT$14,900"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Watch9 LTE 40mm（SM-L345）建議售價為 NT$14,900。"
  }
  ,{
    id: 130,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Watch9 BT 40mm」（型號 SM-L340）的建議售價為多少？",
    options: ["NT$12,900", "NT$11,900", "NT$13,900", "NT$14,900"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Watch9 BT 40mm（SM-L340）建議售價為 NT$12,900。"
  }
  ,{
    id: 131,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Watch8 Classic LTE」（型號 SM-L505F）的建議售價為多少？",
    options: ["NT$16,990", "NT$18,990", "NT$22,900", "NT$15,900"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Watch8 Classic LTE（SM-L505F）建議售價為 NT$18,990。"
  }
  ,{
    id: 132,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Watch8 Classic BT」（型號 SM-L500N）的建議售價為多少？",
    options: ["NT$18,990", "NT$14,900", "NT$16,990", "NT$13,900"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Watch8 Classic BT（SM-L500N）建議售價為 NT$16,990。"
  }
  ,{
    id: 133,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Galaxy Buds4 Pro」（型號 SM-R640N）的建議售價為多少？",
    options: ["NT$5,190", "NT$6,490", "NT$8,490", "NT$7,490"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Galaxy Buds4 Pro（SM-R640N）建議售價為 NT$7,490。"
  }
  ,{
    id: 134,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Galaxy Buds4」（型號 SM-R540N）的建議售價為多少？",
    options: ["NT$5,190", "NT$3,990", "NT$6,490", "NT$7,490"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Galaxy Buds4（SM-R540N）建議售價為 NT$5,190。"
  }
  ,{
    id: 135,
    category: "RRP-穿戴",
    question: "【11月 RRP 建議售價】請問「Galaxy Buds3 FE」（型號 SM-R420N）的建議售價為多少？",
    options: ["NT$5,190", "NT$3,990", "NT$2,990", "NT$4,490"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Galaxy Buds3 FE（SM-R420N）建議售價為 NT$3,990。"
  }
  ,{
    id: 136,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12 Ultra 5G (12+512G)」（型號 SM-X946B）的建議售價為多少？",
    options: ["NT$50,990", "NT$52,490", "NT$56,990", "NT$67,590"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12 Ultra 5G (12+512G)（SM-X946B）建議售價為 NT$56,990。"
  }
  ,{
    id: 137,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12 Ultra 5G (12+256G)」（型號 SM-X946B）的建議售價為多少？",
    options: ["NT$46,490", "NT$56,990", "NT$49,590", "NT$50,990"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12 Ultra 5G (12+256G)（SM-X946B）建議售價為 NT$50,990。"
  }
  ,{
    id: 138,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12 Ultra wifi (16+1TB)+KBD」（型號 SM-X940N）的建議售價為多少？",
    options: ["NT$67,590", "NT$55,590", "NT$56,990", "NT$63,900"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12 Ultra wifi (16+1TB)+KBD（SM-X940N）建議售價為 NT$67,590。"
  }
  ,{
    id: 139,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12 Ultra wifi (12+512G)+KBD」（型號 SM-X940N）的建議售價為多少？",
    options: ["NT$52,490", "NT$55,590", "NT$56,990", "NT$49,590"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12 Ultra wifi (12+512G)+KBD（SM-X940N）建議售價為 NT$55,590。"
  }
  ,{
    id: 140,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12 Ultra wifi (12+512G)」（型號 SM-X940N）的建議售價為多少？",
    options: ["NT$46,490", "NT$55,590", "NT$52,490", "NT$56,990"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12 Ultra wifi (12+512G)（SM-X940N）建議售價為 NT$52,490。"
  }
  ,{
    id: 141,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12 Ultra wifi (12+256G)+KBD」（型號 SM-X940N）的建議售價為多少？",
    options: ["NT$46,490", "NT$50,990", "NT$55,590", "NT$49,590"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12 Ultra wifi (12+256G)+KBD（SM-X940N）建議售價為 NT$49,590。"
  }
  ,{
    id: 142,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12 Ultra wifi (12+256G)」（型號 SM-X940N）的建議售價為多少？",
    options: ["NT$46,490", "NT$43,990", "NT$49,590", "NT$50,990"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12 Ultra wifi (12+256G)（SM-X940N）建議售價為 NT$46,490。"
  }
  ,{
    id: 143,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12+ 5G (12+512G)」（型號 SM-X846B）的建議售價為多少？",
    options: ["NT$43,990", "NT$49,990", "NT$45,490", "NT$50,990"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12+ 5G (12+512G)（SM-X846B）建議售價為 NT$49,990。"
  }
  ,{
    id: 144,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12+ 5G (12+256G)」（型號 SM-X846B）的建議售價為多少？",
    options: ["NT$39,490", "NT$45,490", "NT$43,990", "NT$49,990"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12+ 5G (12+256G)（SM-X846B）建議售價為 NT$43,990。"
  }
  ,{
    id: 145,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12+ wifi (12+512G)」（型號 SM-X840N）的建議售價為多少？",
    options: ["NT$39,490", "NT$43,990", "NT$49,990", "NT$45,490"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12+ wifi (12+512G)（SM-X840N）建議售價為 NT$45,490。"
  }
  ,{
    id: 146,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S12+ wifi (12+256G)」（型號 SM-X840N）的建議售價為多少？",
    options: ["NT$39,490", "NT$34,990", "NT$43,990", "NT$45,490"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S12+ wifi (12+256G)（SM-X840N）建議售價為 NT$39,490。"
  }
  ,{
    id: 147,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S11 5G (12+256G)」（型號 SM-X736B）的建議售價為多少？",
    options: ["NT$36,990", "NT$39,990", "NT$34,990", "NT$43,990"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S11 5G (12+256G)（SM-X736B）建議售價為 NT$39,990。"
  }
  ,{
    id: 148,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S11 5G (12+128G)」（型號 SM-X736B）的建議售價為多少？",
    options: ["NT$31,990", "NT$34,990", "NT$36,990", "NT$39,990"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S11 5G (12+128G)（SM-X736B）建議售價為 NT$36,990。"
  }
  ,{
    id: 149,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S11 wifi (12+256G)」（型號 SM-X730N）的建議售價為多少？",
    options: ["NT$31,990", "NT$36,990", "NT$39,990", "NT$34,990"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S11 wifi (12+256G)（SM-X730N）建議售價為 NT$34,990。"
  }
  ,{
    id: 150,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S11 wifi (12+128G)」（型號 SM-X730N）的建議售價為多少？",
    options: ["NT$31,990", "NT$27,490", "NT$34,990", "NT$36,990"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S11 wifi (12+128G)（SM-X730N）建議售價為 NT$31,990。"
  }
  ,{
    id: 151,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 FE+ 5G (8+128G)」（型號 SM-X626B）的建議售價為多少？",
    options: ["NT$23,490", "NT$26,490", "NT$27,490", "NT$20,490"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 FE+ 5G (8+128G)（SM-X626B）建議售價為 NT$26,490。"
  }
  ,{
    id: 152,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 FE+ wifi (12+256G)」（型號 SM-X620N）的建議售價為多少？",
    options: ["NT$23,490", "NT$26,490", "NT$27,490", "NT$21,490"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 FE+ wifi (12+256G)（SM-X620N）建議售價為 NT$27,490。"
  }
  ,{
    id: 153,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 FE+ wifi (8+128G)」（型號 SM-X620N）的建議售價為多少？",
    options: ["NT$20,490", "NT$26,490", "NT$27,490", "NT$23,490"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 FE+ wifi (8+128G)（SM-X620N）建議售價為 NT$23,490。"
  }
  ,{
    id: 154,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 FE 5G (8+128G)」（型號 SM-X526B）的建議售價為多少？",
    options: ["NT$20,490", "NT$17,490", "NT$21,490", "NT$23,490"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 FE 5G (8+128G)（SM-X526B）建議售價為 NT$20,490。"
  }
  ,{
    id: 155,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 FE wifi (12+256G)」（型號 SM-X520N）的建議售價為多少？",
    options: ["NT$17,490", "NT$21,490", "NT$20,490", "NT$23,490"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 FE wifi (12+256G)（SM-X520N）建議售價為 NT$21,490。"
  }
  ,{
    id: 156,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 FE wifi (8+128G)」（型號 SM-X520N）的建議售價為多少？",
    options: ["NT$15,490", "NT$20,490", "NT$17,490", "NT$21,490"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 FE wifi (8+128G)（SM-X520N）建議售價為 NT$17,490。"
  }
  ,{
    id: 157,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 Lite 5G (6+128G)」（型號 SM-X406B）的建議售價為多少？",
    options: ["NT$13,490", "NT$16,490", "NT$17,490", "NT$15,490"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 Lite 5G (6+128G)（SM-X406B）建議售價為 NT$15,490。"
  }
  ,{
    id: 158,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 Lite wifi (8+256G)」（型號 SM-X400N）的建議售價為多少？",
    options: ["NT$16,490", "NT$13,490", "NT$15,490", "NT$17,490"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 Lite wifi (8+256G)（SM-X400N）建議售價為 NT$16,490。"
  }
  ,{
    id: 159,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab S10 Lite wifi (6+128G)」（型號 SM-X400N）的建議售價為多少？",
    options: ["NT$11,990", "NT$13,490", "NT$15,490", "NT$16,490"],
    answer: 1,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab S10 Lite wifi (6+128G)（SM-X400N）建議售價為 NT$13,490。"
  }
  ,{
    id: 160,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab A11+ Wi-Fi (6+128G)」（型號 SM-X230N）的建議售價為多少？",
    options: ["NT$11,990", "NT$12,990", "NT$9,990", "NT$6,990"],
    answer: 2,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab A11+ Wi-Fi (6+128G)（SM-X230N）建議售價為 NT$9,990。"
  }
  ,{
    id: 161,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab A11+ Wi-Fi (8+256G)」（型號 SM-X230N）的建議售價為多少？",
    options: ["NT$9,990", "NT$11,990", "NT$13,490", "NT$12,990"],
    answer: 3,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab A11+ Wi-Fi (8+256G)（SM-X230N）建議售價為 NT$12,990。"
  }
  ,{
    id: 162,
    category: "RRP-平板",
    question: "【11月 RRP 建議售價】請問「Tab A11+ 5G (6+128G)」（型號 SM-X236B）的建議售價為多少？",
    options: ["NT$11,990", "NT$9,990", "NT$12,990", "NT$13,490"],
    answer: 0,
    explanation: "11月 RRP 價格表（編號 202610027）：Tab A11+ 5G (6+128G)（SM-X236B）建議售價為 NT$11,990。"
  }
  
  
];
