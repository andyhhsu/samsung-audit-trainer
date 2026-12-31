// =========================================================================
// SES 門市知識庫｜2027年1月號（1月活動 202612026・星級禮遇 202612023・RRP 202612024・微風南山限定 202612016/202612018・教育 202612020・LINE移轉 202612015・Readmoo 202612005・瑪奇體驗）
// =========================================================================

const APP_CONFIG = {
  "monthLabel": "2027年1月號",
  "announcementId": "202612026 / 202612023 / 202612024",
  "period": "2027/01/01 - 2027/01/31",
  "title": "SES 門市知識庫",
  "subtitle": "產品・活動・售價一站通",
  "examQuestionCount": 10,
  "passScore": 100,
  "gasWebAppUrl": "https://script.google.com/macros/s/AKfycbz5_qKFDfvuM9MovUpRkNUy13BorOc1ulAoWTOmxc5rMccVjJ3_mi3pqX73OrKwL-57Ag/exec"
};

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
  "李宜真",
  "other"
];

const MEMORY_CARDS = [
  {
    "badge": "卡片 1 / 9",
    "shortLabel": "1. 本月異動",
    "title": "1月異動總覽｜結束停辦 vs 全新重磅",
    "subtitle": "先分清上月已下架項目與本月新增回歸亮點，避免櫃檯誤推過期方案。",
    "sections": [
      {
        "kind": "grid",
        "items": [
          {
            "heading": "<span class='m-tag m-tag-err'>已結束 / 停辦</span> 12/31 到期不再受理",
            "body": "<ul><li><b>檔期結束</b>：單購穿戴 85折、網紅留言截圖現折 $2,000 與抽獎、S26 Ultra 送原廠透明殼、超商平板舊換新</li><li><b>LINE 跨系統移轉停辦</b>：2026/12/31 23:59 截止申請，<b>2027/1/1 00:00 關站</b>（已領序號收尾至 1/8 預約、1/10 轉機）</li><li><b>RRP 建議售價</b>：1月全系列維持不變（續排除 Watch8、S25、Xcover6 pro、Tab A11 非+）</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-ok'>1月新增 / 回歸</span> 本月主打一次掌握",
            "body": "<ul><li><b>最高現折 $3,000 ＋ BUNNIT 回歸</b>（1/1–2/18，<b>兩者可併用</b>！）</li><li><b>舊換新加碼強勢回歸</b>（最高 $2,000）＋回收清單新增 <b>OPPO 手機</b></li><li><b>微風南山雙強票券</b>：金宣虎免費實體票（獨家 1/1–1/31）＋BIGBANG 保留購票序號（1/2–1/15，<b>配量 10組</b>）</li><li><b>全新亮點</b>：廢棄裝置回收 $100、穿戴加購兩段切（9折→85折）、瑪奇 Mobile ＆ Readmoo 體驗</li></ul>"
          }
        ]
      },
      {
        "kind": "callout",
        "tone": "info",
        "body": "<b>本月 9 份公告索引</b>：1月活動 <span class='mono'>202612026</span>・星級禮遇 <span class='mono'>202612023</span>・RRP <span class='mono'>202612024</span>・金宣虎 <span class='mono'>202612016</span>・BIGBANG <span class='mono'>202612018</span>・教育優惠 <span class='mono'>202612020</span>・LINE停辦 <span class='mono'>202612015</span>・Readmoo <span class='mono'>202612005</span>・瑪奇體驗附件"
      }
    ]
  },
  {
    "badge": "卡片 2 / 9",
    "shortLabel": "2. 現折・Care+",
    "title": "1月現折、BUNNIT 與 Care+ 一覽表",
    "subtitle": "查任一機型的單筆現折（1/1–2/18）、BUNNIT（1/1–2/18）與 Care+ 投保回饋（1/1–2/28）。",
    "sections": [
      {
        "kind": "table",
        "headers": [
          "機型系列",
          "1月現折",
          "BUNNIT",
          "Care+ 一次(悠遊卡)",
          "Care+ 分期交付"
        ],
        "numCols": [
          1,
          2,
          3
        ],
        "centerCols": [
          1,
          2,
          3,
          4
        ],
        "rows": [
          [
            "Z Fold8 Ultra",
            "<span class='mc-hi'>$3,000</span>",
            "$2,000",
            "<span class='mc-hi'>$1,500</span>",
            "<span class='mc-hi'>首2個月</span>"
          ],
          [
            "Z Fold8",
            "<span class='mc-hi'>$3,000</span>",
            "$2,000",
            "$1,000",
            "<span class='mc-hi'>首2個月</span>"
          ],
          [
            "Z Flip8",
            "$1,500",
            "<span class='mc-hi-warn'>$1,000</span>",
            "$300",
            "首月"
          ],
          [
            "S26 Ultra",
            "<span class='mc-hi'>$2,500</span>",
            "$2,000",
            "$800",
            "<span class='mc-hi'>首2個月</span>"
          ],
          [
            "S26+",
            "$1,500",
            "$2,000",
            "$300",
            "首月"
          ],
          [
            "S26",
            "$1,000",
            "$2,000",
            "$300",
            "首月"
          ],
          [
            "S26 FE / A57 / A37 5G",
            "<span class='mc-na'>—</span>",
            "<span class='mc-na'>—</span>",
            "$300",
            "首月"
          ],
          [
            "Tab S12 Ultra",
            "$2,000",
            "<span class='mc-na'>—</span>",
            "$600",
            "<span class='mc-hi'>首2個月</span>"
          ],
          [
            "Tab S12+",
            "$1,500",
            "<span class='mc-na'>—</span>",
            "$300",
            "首月"
          ],
          [
            "Watch U2 / Watch9 / Buds4系列",
            "<span class='mc-na'>—</span>",
            "<span class='mc-na'>—</span>",
            "<span class='mc-na'>—</span>",
            "首月"
          ]
        ]
      },
      {
        "kind": "callout",
        "tone": "warn",
        "body": "<b>關鍵提醒</b>：① 1月現折配量分兩批（月初／1月底），送完為止；<b>不含 S26 FE</b>。② 現折可搭 BUNNIT 或舊換新加碼（<b>BUNNIT 與舊換新加碼互斥</b>）；BUNNIT 序號至 <b>2/18 23:59</b>。③ Care+ 須核保通過並完成信用卡授權；美商安達產物客服 <span class='mono'>0800-505-966</span>（週一～五 09:00–17:30）。"
      }
    ]
  },
  {
    "badge": "卡片 3 / 9",
    "shortLabel": "3. 南山雙強票",
    "title": "微風南山限定｜金宣虎 vs BIGBANG 並排對照",
    "subtitle": "期間、機型、免費實體票 vs 自費保留序號、實名制與回收日一次看清，絕對不搞混。",
    "sections": [
      {
        "kind": "table",
        "headers": [
          "項目",
          "金宣虎高雄見面會（微風南山獨家）",
          "BIGBANG 2/26場次（微風南山 10組）"
        ],
        "rows": [
          [
            "活動期間",
            "<b>1/1(五) – 1/31(日)</b>",
            "<span class='mc-hi-err'>1/2(六) – 1/15(五)</span>（⚠️ 元旦尚未開跑）"
          ],
          [
            "通路配量",
            "<b>僅微風南山獨家</b>（先買先得）",
            "全台 28間 SES 限量 145組｜<b>微風南山 10組</b>"
          ],
          [
            "適用機型",
            "Fold8 Ultra / Fold8 / S26 Ultra / Tab S12系列<br><span style='color:var(--muted);font-size:12px;'>不含 Flip8、S26+、S26、S26 FE</span>",
            "Z8全系列 / S26旗艦（不含 FE） / Tab S12系列<br><span style='color:var(--muted);font-size:12px;'>比金宣虎多納入 Flip8、S26+、S26</span>"
          ],
          [
            "好禮內容",
            "<b>免費實體門票 1張</b>（2/20 18:00 高雄海音館 <b>$6,680</b> 票區）",
            "<span class='mc-hi-err'>非免費票！</span>保留購票序號 1組（自費買 VIP2 <b>2張×$9,380</b>）"
          ],
          [
            "實名 / 購票",
            "<b>非實名制</b>、不挑位、簽收單現場交付",
            "<b>個人實名制</b>｜<b>1/20 10:00–1/21 09:59</b>（24h）寬宏官網；開賣前 14個工作日註冊、預建名單不可改、每證件 1張／每會員上限 4張、<b>不開放 ATM</b>"
          ],
          [
            "取票 / 退票",
            "遺失破損不補發；商品退貨須退回完整未毀損實體票",
            "<b>2/15</b> 起郵寄及超商取票；個人退票限購票後 <b>3日內收 5%</b>（第4日起不受理）；商品退貨須繳回序號或所購門票"
          ],
          [
            "簽收單回收",
            "<b>2027/2/1</b> 區域督導到店回收",
            "<b>2027/1/18</b> 神行快遞寄回（備註 <b>1/21前寄達</b>，收件人施明宏）"
          ]
        ]
      },
      {
        "kind": "callout",
        "body": "<b>雙領紅利口訣</b>：兩項活動皆明定「<b>可與所有活動併用</b>」！<b>1/2–1/15</b> 期間在微風南山買共同機型（Fold8U / Fold8 / S26U / Tab S12系列）且兩邊皆有配量時，可一次雙領！每人每筆訂單限購 1台，須親簽簽收單並留存完整客資。"
      }
    ]
  },
  {
    "badge": "卡片 4 / 9",
    "shortLabel": "4. 穿戴與比價",
    "title": "穿戴加購（9折→85折）、Members 與教育比價",
    "subtitle": "幫顧客一秒算出最省方案！上半月（1/1–1/16）9折、下半月（1/17–1/31）升級 85折。",
    "sections": [
      {
        "kind": "table",
        "title": "<span class='m-tag m-tag-info'>櫃檯比價速查</span> 同品項折後實付對照（單位：NT$）",
        "headers": [
          "品項／原價",
          "1/1–16 (9折)",
          "1/17–31 (85折)",
          "Members",
          "教育優惠",
          "櫃檯最省推薦"
        ],
        "numCols": [
          1,
          2,
          3,
          4
        ],
        "centerCols": [
          1,
          2,
          3,
          4
        ],
        "rows": [
          [
            "Tab S12U 256G<span class='mc-sub'>$46,490</span>",
            "<span class='mc-na'>—</span>",
            "<span class='mc-na'>—</span>",
            "$43,990<span class='mc-sub'>折$2,500</span>",
            "<span class='mc-hi'>$41,841</span><span class='mc-sub'>9折</span>",
            "非學生用 Members（贏現折 $500）；學生用教育 9折（有舊換新＋生日禮改搭 Members）"
          ],
          [
            "Tab S12+ 256G<span class='mc-sub'>$39,490</span>",
            "<span class='mc-na'>—</span>",
            "<span class='mc-na'>—</span>",
            "$36,990<span class='mc-sub'>折$2,500</span>",
            "<span class='mc-hi'>$35,541</span><span class='mc-sub'>9折</span>",
            "非學生用 Members（贏現折 $1,000）；學生用教育 9折"
          ],
          [
            "Tab S11 / S10系列<span class='mc-sub'>FE+ / FE / Lite</span>",
            "<span class='mc-na'>—</span>",
            "<span class='mc-na'>—</span>",
            "-$2,000<span class='mc-sub'>Lite 折$1,000</span>",
            "<span class='mc-hi'>9折</span>",
            "非學生用 Members；學生用教育 9折"
          ],
          [
            "Watch Ultra2<span class='mc-sub'>$22,900</span>",
            "$20,610",
            "$19,465",
            "$18,900<span class='mc-sub'>折$4,000</span>",
            "<span class='mc-hi'>$18,320</span><span class='mc-sub'>8折</span>",
            "非學生全月 Members；學生單買教育（有舊換新改搭 Members $17,900）"
          ],
          [
            "Watch9 BT 40<span class='mc-sub'>$12,900（含44/LTE40）</span>",
            "$11,610",
            "$10,965",
            "<span class='mc-hi'>$9,900</span><span class='mc-sub'>折$3,000</span>",
            "$10,320<span class='mc-sub'>8折</span>",
            "<b>連學生都用 Members 更省</b>（BT 40/44、LTE 40 皆同）"
          ],
          [
            "Watch9 LTE 44<span class='mc-sub'>$15,900</span>",
            "$14,310",
            "$13,515",
            "$12,900<span class='mc-sub'>折$3,000</span>",
            "<span class='mc-hi'>$12,720</span><span class='mc-sub'>8折</span>",
            "Watch9 唯一教育 8折反超 Members（多省 $180）"
          ],
          [
            "Buds4 Pro<span class='mc-sub'>$7,490</span>",
            "$6,741",
            "<span class='mc-hi'>約 $6,367</span>",
            "$6,490<span class='mc-sub'>折$1,000</span>",
            "<span class='mc-hi'>$5,243</span><span class='mc-sub'>7折</span>",
            "非學生 <b>1/1–16 Members、1/17起加購 85折</b>；學生 7折"
          ],
          [
            "Buds4<span class='mc-sub'>$5,190</span>",
            "$4,671",
            "約 $4,412",
            "<span class='mc-hi'>$4,390</span><span class='mc-sub'>折$800</span>",
            "<span class='mc-hi'>$3,633</span><span class='mc-sub'>7折</span>",
            "非學生<b>全月 Members 更省</b>；學生 7折"
          ],
          [
            "Buds3 FE<span class='mc-sub'>$3,990</span>",
            "$3,591",
            "<span class='mc-hi'>約 $3,392</span>",
            "$3,490<span class='mc-sub'>折$500</span>",
            "<span class='mc-hi'>$2,793</span><span class='mc-sub'>7折</span>",
            "非學生 <b>1/1–16 Members、1/17起加購 85折</b>；學生 7折"
          ]
        ]
      },
      {
        "kind": "grid",
        "items": [
          {
            "heading": "<span class='m-tag m-tag-blue'>穿戴加購資格 & 保固</span>",
            "body": "<ul><li>買<b>手機／平板</b>可加購手錶、耳機、Fit3；買<b>手錶不可加購手錶</b>（僅可加購耳機／Fit3）</li><li>Fit3：Members 折 <b>$1,000</b>、教育 <b>7折</b></li><li>加購耳機／Fit3 享 1年保固，遺失憑證依<b>商品出廠日</b>計（客服 <span class='mono'>0800-329-999</span>）</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-purple'>2027 Q1 教育優惠合規紅線</span>",
            "body": "<ul><li><b>新序號（10位）</b>：平板 <b>T27</b>、手錶 <b>W27</b>、耳機 <b>E27</b>（不可交替）；每品項限 <b>2筆</b>、每筆 1台；<b>當月月底 23:59 失效</b></li><li><b>紅字新規</b>：姓名逾 <b>20字元</b>或<b>特殊字</b>改字形，須<b>事前通報 Shop Team 窗口同意</b>，未提前申請無法認列及補件</li><li><b>7日內上傳</b>：單卷 1筆、檔名「門市名稱_使用序號」；實體正本＋信件須完整露出<b>姓名／學校／學號</b>（翻拍影本合成無效）</li></ul>"
          }
        ]
      }
    ]
  },
  {
    "badge": "卡片 5 / 9",
    "shortLabel": "5. 活動併用表",
    "title": "1月活動併用總表｜一秒查衝突",
    "subtitle": "依 1月活動公告（202612026）第10頁官方併用矩陣繪製，綠色 ✓ 可併用、紅色 ✕ 互斥。",
    "sections": [
      {
        "kind": "matrix",
        "headers": [
          "活動項目",
          "買就送",
          "1月現折",
          "加購主機",
          "加購穿戴",
          "BUNNIT",
          "Members",
          "教育優惠",
          "星讚禮"
        ],
        "rows": [
          [
            "買就送",
            "-",
            "V",
            "V",
            "V",
            "V",
            "V",
            "V",
            "V"
          ],
          [
            "1月現折",
            "V",
            "-",
            "V",
            "-",
            "V",
            "X",
            "X",
            "V"
          ],
          [
            "加購主機",
            "V",
            "V",
            "-",
            "-",
            "V",
            "V",
            "X",
            "V"
          ],
          [
            "加購穿戴",
            "V",
            "-",
            "-",
            "-",
            "-",
            "X",
            "X",
            "V"
          ],
          [
            "BUNNIT",
            "V",
            "V",
            "V",
            "-",
            "-",
            "V",
            "X",
            "V"
          ],
          [
            "Members",
            "V",
            "X",
            "V",
            "X",
            "V",
            "-",
            "X",
            "V"
          ],
          [
            "教育優惠",
            "V",
            "X",
            "X",
            "X",
            "X",
            "X",
            "-",
            "X"
          ],
          [
            "星讚禮",
            "V",
            "V",
            "V",
            "V",
            "V",
            "V",
            "X",
            "-"
          ]
        ]
      },
      {
        "kind": "grid",
        "items": [
          {
            "heading": "<span class='m-tag m-tag-ok'>1月重大亮點</span> 這些都能疊加",
            "body": "<ul><li><b>星讚禮 × 加價購之穿戴 ＝ ✓</b>（星讚禮僅不可配教育優惠）</li><li><b>1月現折 × BUNNIT ＝ ✓</b>；<b>1月現折 × 舊換新加碼 ＝ ✓</b></li><li><b>Members × 舊換新加碼 ＝ ✓</b></li><li><b>金宣虎 / BIGBANG</b>：兩者皆可與<b>所有活動</b>併用</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-err'>絕對紅線</span> 這些不可併用",
            "body": "<ul><li><b>舊換新加碼 × BUNNIT ＝ ✕</b>（僅能擇一）</li><li><b>教育優惠 × 舊換新加碼 ＝ ✕</b>（教育僅可配舊機殘值、買就送、登錄送、廢棄裝置 $100 主機）</li><li><b>廢棄裝置 $100</b>：<b>被加購商品</b>不得使用（改折主機）</li></ul>"
          }
        ]
      }
    ]
  },
  {
    "badge": "卡片 6 / 9",
    "shortLabel": "6. 贈品與體驗",
    "title": "買就送、LINE收尾、瑪奇與 Readmoo 體驗",
    "subtitle": "四大門市常問日期與操作細節，拆成四格一目了然。",
    "sections": [
      {
        "kind": "grid",
        "items": [
          {
            "heading": "<span class='m-tag m-tag-ok'>買就送贈品</span> 兩段保護套 & 軟體禮",
            "body": "<ul><li><b>多角度書本式保護套（送完為止）</b>：Tab S12U / S12+ <b>1/1–3/31</b>；Tab S11 / S10 FE+ / FE / Lite <b>1/18–3/31</b>（不含 A11+）</li><li><b>Google AI Pro 6個月＋5TB</b>（1/1–8/1）：Z8全系列＋<b>新增 S26 FE</b></li><li><b>Tab S12U / S12+ 專業軟體</b>（1/1–1/31）：Photoshop 4個月、Notability 6個月、Google AI Pro 6個月</li><li><b>Watch U2 / Watch9</b>：Strava 60天（7/31前開通）</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-err'>LINE 移轉收尾</span> 12/31 已停辦申請",
            "body": "<ul><li><b>申請截止</b>：2026/12/31 23:59；<b>2027/1/1 00:00 關站</b></li><li><b>原適用機型</b>：Z8全系列、S26旗艦（不含 FE）、S25 Edge</li><li><b>已領序號收尾</b>：收到 <b>10天內</b>且最晚 <b>1/8</b> 預約（先到期為準），最晚 <b>1/10</b> 轉機；逾期不補約補發</li><li><b>前置作業</b>：iPhone LINE 須先完整備份至 <b>iCloud</b>；預約後 24小時內由第三方聯繫</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-blue'>瑪奇 Mobile 體驗</span> 桌牌陳列與任務",
            "body": "<ul><li><b>陳列位置</b>：1/3前到店，擺放於 <b>Tab S12+ 展示機左後方</b></li><li><b>任務一（Tab S12 旗艦）</b>：自拍 → 側邊面板「<b>創意工作室</b>」選風格匯入 → 輸入「<b>在夜晚的森林裡野餐，旁邊有一堆營火</b>」→ 生成分享</li><li><b>領虛寶</b>：掃 QR 問答填手機收 SMS（頂級時裝/寵物票券各×5、重生石×1、30萬金幣；限 1組 1次）</li><li>⚠️ <b>QR code 紙牌（1張）不可陳列</b>，完成任務再拿出掃描</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-purple'>Readmoo 看書體驗</span> 12/15–1/31",
            "body": "<ul><li><b>展示機安裝</b>：主桌第一台 <b>Z Fold8 & Tab S12 Ultra</b> 半解 Retail Mode 安裝 APP、登展示帳密後<b>恢復 Retail Mode</b>（勿登他機）</li><li><b>獨家優惠碼</b>：體驗 Z Fold8 & Tab S12 旗艦可引導註冊領<b>不限金額折 $30</b>（效期至 <b>2028/12/31</b>）</li><li><b>限制</b>：限新會員每帳號 1次、大小寫完全相符、僅限書籍/雜誌/有聲書且<b>不可與閱讀器併單</b>、不併用首購禮與站上優惠</li><li>⚠️ 帳密與優惠碼詳見內部公告 <span class='mono'>202612005</span>，勿外流非消費者</li></ul>"
          }
        ]
      }
    ]
  },
  {
    "badge": "卡片 7 / 9",
    "shortLabel": "7. 星級與星讚禮",
    "title": "SES 星級禮遇（舊換新＋廢棄$100）與星讚禮",
    "subtitle": "1月舊換新加碼強勢回歸、OPPO 新入清單、全新廢棄裝置 $100 與星讚禮四卡別速查。",
    "sections": [
      {
        "kind": "table",
        "title": "<span class='m-tag m-tag-ok'>1月舊換新加碼表</span> 每支新機限 1次（多台僅第一台回收裝置）",
        "headers": [
          "新機系列",
          "持 N-1~N-4 指定舊機",
          "持其他指定舊機",
          "BUNNIT（不可與加碼併用）"
        ],
        "numCols": [
          1,
          2,
          3
        ],
        "centerCols": [
          1,
          2,
          3
        ],
        "rows": [
          [
            "Z Fold8 Ultra / Z Fold8 / S26旗艦（不含FE）",
            "<span class='mc-hi'>$2,000</span>",
            "$1,000",
            "$2,000"
          ],
          [
            "Tab S12 Ultra",
            "<span class='mc-hi'>$2,000</span>",
            "$1,000",
            "<span class='mc-na'>—</span>"
          ],
          [
            "Z Flip8",
            "$1,000",
            "$1,000",
            "$1,000"
          ],
          [
            "Watch Ultra2 / Watch9 系列 / Tab S12+",
            "$1,000",
            "$1,000",
            "<span class='mc-na'>—</span>"
          ],
          [
            "S26 FE / Tab S11 / Tab S10 FE+ / FE / Lite",
            "<span class='mc-hi-err'>無加碼</span>",
            "<span class='mc-hi-err'>無加碼</span>",
            "<span class='mc-na'>—</span>"
          ]
        ]
      },
      {
        "kind": "kv",
        "title": "<span class='m-tag m-tag-warn'>星讚禮（1/1–12/31）</span> 四卡別折抵面額（入會・生日・升級可併用！）",
        "items": [
          {
            "label": "三星好友卡",
            "value": "僅期間限定禮遇<br><span style='font-size:11.5px;color:var(--muted);font-weight:400;'>2018至今無登錄紀錄</span>"
          },
          {
            "label": "新星卡",
            "value": "入會 <span class='mono'>$300</span>・生日 <span class='mono'>$300</span>"
          },
          {
            "label": "銀星卡",
            "value": "入會 <span class='mono'>$300</span>・生日 <span class='mono'>$500</span>・升級 <span class='mono'>$500</span>"
          },
          {
            "label": "金星卡",
            "value": "入會 <span class='mono'>$300</span>・生日 <span class='mono'>$1,000</span>・升級 <span class='mono'>$1,000</span>"
          }
        ]
      },
      {
        "kind": "grid",
        "items": [
          {
            "heading": "<span class='m-tag m-tag-ok'>舊換新新規 & 廢棄裝置 $100</span>",
            "body": "<ul><li><b>新增與門檻</b>：回收清單新增 <b>OPPO 手機</b>；S26 換購加碼限 <b>S10/N10、Ax2、Tab S4、Watch5 以後</b>；非清單他牌不回收、嚴禁相似型號回件</li><li><b>老客戶／多裝置／補辦</b>：延保到期 <b>14天(含)前</b>享專案價；多裝置 A/B 各限 1次、折至 0元不找零；售後補辦須退貨重銷開新發票（跨月折讓單）以當日價計</li><li><b>2027 Q1 廢棄裝置 $100</b>：不限品牌手機/平板/穿戴，約 <b>5分鐘</b> Email 寄序號；無法開機須<b>破壞傳輸孔</b>；每主機限 1個、<b>被加購商品禁用</b>、有誤請窗口刪除即作廢不補發</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-warn'>星讚禮操作紅線</span>",
            "body": "<ul><li><b>適用範圍</b>：手機、平板、穿戴、電腦螢幕、The Freestyle、原廠配件</li><li><b>領取基準</b>：入會禮終身 1次；生日禮每年 1次，依<b>生日前一個月月底最後一天</b>卡別發放</li><li><b>結帳鐵則</b>：主機金額須 <b>≥ 券面額</b>；序號一經刷入即視同使用，<b>無論結帳成功與否皆不退補</b>；退貨僅退實付；換貨/DAP 回報窗口「<b>依庭</b>」</li></ul>"
          }
        ]
      }
    ]
  },
  {
    "badge": "卡片 8 / 9",
    "shortLabel": "8. 手機穿戴RRP",
    "title": "手機 & 穿戴 RRP 速記口訣（1月維持不變）",
    "subtitle": "旗艦容量跳階全統一：256G→512G 統一 +$6,000、512G→1TB 統一 +$12,000。",
    "sections": [
      {
        "kind": "table",
        "title": "<span class='m-tag m-tag-blue'>旗艦手機</span> 容量跳階對照表",
        "headers": [
          "系列機型",
          "256G 起跳",
          "512G (+$6,000)",
          "1TB (+$12,000)",
          "記憶提示"
        ],
        "numCols": [
          1,
          2,
          3
        ],
        "centerCols": [
          1,
          2,
          3
        ],
        "rows": [
          [
            "Z Fold8 Ultra",
            "$65,900",
            "$71,900",
            "$83,900",
            "256G 與 Fold8 512G 同價"
          ],
          [
            "Z Fold8",
            "$59,900",
            "$65,900",
            "<span class='mc-na'>—</span>",
            "512G ＝ Fold8U 256G"
          ],
          [
            "Z Flip8",
            "$38,900",
            "$44,900",
            "<span class='mc-na'>—</span>",
            "比 S26 貴 $5,000"
          ],
          [
            "S26 Ultra",
            "$49,900",
            "$55,900",
            "$67,900",
            "256G 比 S26+ 512G 僅貴 $1,000"
          ],
          [
            "S26+",
            "$42,900",
            "$48,900",
            "<span class='mc-na'>—</span>",
            "比 S26 貴 $9,000"
          ],
          [
            "S26",
            "$33,900",
            "$39,900",
            "<span class='mc-na'>—</span>",
            "旗艦入門起點"
          ],
          [
            "S26 FE (8+256G)",
            "$25,900",
            "<span class='mc-na'>—</span>",
            "<span class='mc-na'>—</span>",
            "單一容量，尾數皆 $900"
          ]
        ]
      },
      {
        "kind": "grid",
        "items": [
          {
            "heading": "<span class='m-tag m-tag-purple'>A 系列 5G 階梯</span>",
            "body": "<ul><li><b>A07 (4+128G)</b>：<span class='mono'>$8,090</span></li><li><b>A17</b>：6+128G <span class='mono'>$10,490</span> → 8+128G <span class='mono'>$11,490</span>（+$1,000）</li><li><b>A27</b>：8+128G <span class='mono'>$13,490</span> → 8+256G <span class='mono'>$14,990</span>（+$1,500）</li><li><b>A37</b>：8+128G <span class='mono'>$16,990</span> → 8+256G <span class='mono'>$18,490</span>（+$1,500）</li><li><b>A57</b>：8+256G <span class='mono'>$19,990</span> → 12+256G <span class='mono'>$22,490</span>（+$2,500）→ 12+512G <span class='mono'>$26,990</span>（+$4,500）</li></ul>"
          },
          {
            "heading": "<span class='m-tag m-tag-info'>穿戴黃金口訣</span> Watch9 44mm+$1千 / LTE+$2千",
            "body": "<ul><li><b>Watch Ultra2</b>：<span class='mono'>$22,900</span></li><li><b>Watch9 BT</b>：40mm <span class='mono'>$12,900</span> ｜ 44mm <span class='mono'>$13,900</span></li><li><b>Watch9 LTE</b>：40mm <span class='mono'>$14,900</span> ｜ 44mm <span class='mono'>$15,900</span></li><li><b>Buds 耳機</b>：Buds4 Pro <span class='mono'>$7,490</span> ｜ Buds4 <span class='mono'>$5,190</span> ｜ Buds3 FE <span class='mono'>$3,990</span></li></ul>"
          }
        ]
      }
    ]
  },
  {
    "badge": "卡片 9 / 9",
    "shortLabel": "9. 平板RRP",
    "title": "平板 RRP 速記口訣（1月維持不變）",
    "subtitle": "背起跳價＋加價口訣（5G / 鍵盤組 / 升級容量），27 款平板售價瞬間心算！",
    "sections": [
      {
        "kind": "table",
        "title": "<span class='m-tag m-tag-blue'>旗艦平板</span> Tab S12 Ultra / S12+ / S11 公式表",
        "headers": [
          "系列",
          "Wi-Fi 起跳",
          "升大容量",
          "+5G 加價",
          "+KBD 鍵盤組"
        ],
        "numCols": [
          1
        ],
        "rows": [
          [
            "Tab S12 Ultra",
            "$46,490<span class='mc-sub'>256G</span>",
            "$52,490<span class='mc-sub'>512G (+$6,000)</span>",
            "+$4,500<span class='mc-sub'>$50,990 / $56,990</span>",
            "+$3,100（$49,590 / $55,590）<span class='mc-sub'>1TB+KBD $67,590</span>"
          ],
          [
            "Tab S12+",
            "$39,490<span class='mc-sub'>256G</span>",
            "$45,490<span class='mc-sub'>512G (+$6,000)</span>",
            "+$4,500<span class='mc-sub'>$43,990 / $49,990</span>",
            "<span class='mc-na'>—</span>"
          ],
          [
            "Tab S11",
            "$31,990<span class='mc-sub'>128G</span>",
            "$34,990<span class='mc-sub'>256G (+$3,000)</span>",
            "+$5,000<span class='mc-sub'>$36,990 / $39,990</span>",
            "<span class='mc-na'>—</span>"
          ]
        ]
      },
      {
        "kind": "table",
        "title": "<span class='m-tag m-tag-ok'>FE & 入門平板</span> 兩組雙胞胎加價公式",
        "headers": [
          "系列",
          "Wi-Fi 起跳",
          "升 5G 版本",
          "Wi-Fi 升大容量",
          "雙胞胎規律"
        ],
        "numCols": [
          1
        ],
        "rows": [
          [
            "Tab S10 FE+",
            "$23,490<span class='mc-sub'>8+128G</span>",
            "$26,490<span class='mc-sub'>+$3,000</span>",
            "$27,490<span class='mc-sub'>12+256G (+$4,000)</span>",
            "與 FE 剛好差 $6,000"
          ],
          [
            "Tab S10 FE",
            "$17,490<span class='mc-sub'>8+128G</span>",
            "$20,490<span class='mc-sub'>+$3,000</span>",
            "$21,490<span class='mc-sub'>12+256G (+$4,000)</span>",
            "5G +$3千、大容量 +$4千"
          ],
          [
            "Tab S10 Lite",
            "$13,490<span class='mc-sub'>6+128G</span>",
            "$15,490<span class='mc-sub'>+$2,000</span>",
            "$16,490<span class='mc-sub'>8+256G (+$3,000)</span>",
            "與 A11+ 規律完全相同"
          ],
          [
            "Tab A11+",
            "$9,990<span class='mc-sub'>6+128G</span>",
            "$11,990<span class='mc-sub'>+$2,000</span>",
            "$12,990<span class='mc-sub'>8+256G (+$3,000)</span>",
            "5G +$2千、大容量 +$3千"
          ]
        ]
      }
    ]
  }
];

const CLOZE_ITEMS = [
  {
    "title": "1. 1月現折最高 $3,000 與 BUNNIT 自助回收（1/1~2/18）",
    "content": "1/1~2/18 指定機型現折：Z Fold8 Ultra / Fold8 折 {{3,000}} 元、S26 Ultra 折 {{2,500}} 元、Tab S12 Ultra 折 {{2,000}} 元、Flip8 / S26+ / Tab S12+ 折 {{1,500}} 元、S26 折 {{1,000}} 元（{{不含 S26 FE}}）。BUNNIT 折抵 Fold8U / Fold8 / S26旗艦為 {{2,000}} 元、Flip8 為 {{1,000}} 元，{{可}} 與1月現折併用，但 {{不可}} 與舊換新加碼併用。"
  },
  {
    "title": "2. 微風南山獨家｜金宣虎高雄見面會免費實體票（1/1~1/31）",
    "content": "僅限 {{微風南山}} 獨家！購買 Z Fold8 Ultra / Fold8、S26 Ultra、Tab S12 系列（{{不含 Flip8 / S26+ / S26 / FE}}），即贈 2/20 高雄海音館 NT${{6,680}} 票區免費實體門票 1張（{{非實名制}}、不挑位、現場簽收單交付）。可與所有活動併用，退貨須退回完整未毀損實體票，區域督導於 {{2027/2/1}} 到店回收。"
  },
  {
    "title": "3. 微風南山配量 10組｜BIGBANG 2/26 保留購票序號（1/2~1/15）",
    "content": "活動期間 {{1/2~1/15}}（全台 28店限量 145組，微風南山 {{10}} 組），適用 Z8全系列、S26旗艦（不含 FE）、Tab S12系列。序號 {{非免費票}}，須於 {{1/20 10:00~1/21 09:59}}（24小時）至寬宏售票購買 VIP2 票區 {{2}} 張（每張 ${{9,380}}）。採 {{個人實名制}}（不開放 ATM、購票後不可改名單），退票限購票後 {{3日內}} 收 5%，簽收單於 {{1/18}} 寄回。"
  },
  {
    "title": "4. 穿戴兩段加購（9折→85折）、Members 與兩段保護套",
    "content": "1月穿戴加價購 {{1/1~1/16}} 享 {{9折}}，{{1/17~1/31}} 升級 {{85折}}（買手錶 {{不可}} 加購手錶）。Members 折抵：Tab S12U/S12+ 折 {{2,500}} 元、Watch Ultra2 折 {{4,000}} 元、Watch9 折 {{3,000}} 元、Buds4 Pro 折 1,000 元、Buds4 折 {{800}} 元、Buds3 FE 折 {{500}} 元。買平板送保護套：Tab S12U/S12+ 為 {{1/1}} 起，Tab S11/S10 系列為 {{1/18}} 起。"
  },
  {
    "title": "5. Samsung Care+ 1月全新投保回饋（1/1~2/28）",
    "content": "一次交付型悠遊卡加值金：Fold8 Ultra 享 {{1,500}} 元、Fold8 享 {{1,000}} 元、S26 Ultra 享 {{800}} 元、Tab S12 Ultra 享 {{600}} 元、Flip8/S26+/S26/FE/A57/A37/Tab S12+ 享 {{300}} 元（穿戴無）。分期交付型享 {{首2個月}} 保費優惠僅限 Fold8 Ultra / Fold8 / S26 Ultra / Tab S12 Ultra 四款，其餘指定手機、平板及穿戴為 {{首月}} 優惠。"
  },
  {
    "title": "6. 1月活動併用總表關鍵規則",
    "content": "1月併用表大亮點：星讚禮連 {{加價購之穿戴}} 皆可併用（僅不可配 {{教育優惠}}）！1月現折可配 BUNNIT 與舊換新加碼，但不可配 {{Members}} 與教育優惠；教育優惠可配買就送、登錄送與舊換新殘值，但 {{不可}} 與舊換新加碼、現折、Members、BUNNIT、加購或星讚禮併用。"
  },
  {
    "title": "7. SES 星級禮遇｜舊換新復活、OPPO 與廢棄裝置 $100",
    "content": "1月舊換新加碼回歸：Fold8U / Fold8 / S26旗艦(不含FE) / Tab S12U 持 N-1~N-4 加碼 {{2,000}} 元（其他機型 1,000 元）；可回收清單新增 {{OPPO}} 手機；S26 換購門檻限 {{S10/N10}}、Ax2、Tab S4、Watch5 以後；老客戶專案須於延保到期 {{14天(含)前}}。2027 Q1 廢棄裝置不限品牌回收送 ${{100}} 序號（登錄約 {{5分鐘}} Email 寄送），無法開機須 {{破壞傳輸孔}}，{{被加購商品}} 不得使用。"
  },
  {
    "title": "8. 2027 Q1 教育優惠新規、LINE移轉收尾、瑪奇與 Readmoo 體驗",
    "content": "2027 教育序號開頭改為平板 {{T27}}、手錶 {{W27}}、耳機 {{E27}}（7日內上傳表單）；姓名逾 {{20字元}} 或特殊字須先聯繫 {{Shop Team}} 窗口同意。跨系統 LINE 移轉已於 2026/12/31 停辦，已領序號最晚 {{2027/1/8}} 預約、{{2027/1/10}} 轉機。瑪奇 Mobile 桌牌放 {{Tab S12+ 左後方}}、{{QR code 紙牌}} 不陳列。Readmoo 體驗（至 1/31）安裝於主桌第一台 {{Z Fold8 & Tab S12 Ultra}}，新會員不限金額折 ${{30}} 優惠碼效期至 {{2028/12/31}}，限書籍/雜誌/有聲書且不得與 {{閱讀器}} 併單。"
  }
];

const QUESTIONS = [
  {
    "id": 1,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/10 顧客（非學生）在微風南山購買「Z Fold8 Ultra 256G（$65,900）」，持 N-1 三星舊旗艦辦理舊換新，且具金星卡生日禮 $1,000，請問扣除「活動折抵與加碼（未扣舊機殘值）」後，結帳金額最低為多少？還可加領哪些微風南山票券好禮（假設配量皆足）？",
    "options": [
      "$59,900；同時可領金宣虎免費實體票 1張＋BIGBANG 保留購票序號 1組",
      "$60,900；僅能從金宣虎與 BIGBANG 二擇一領取",
      "$57,900；可再疊加 BUNNIT $2,000 與兩項票券",
      "$62,900；現折不可與舊換新加碼併用，僅能領金宣虎門票"
    ],
    "answer": 0,
    "explanation": "Z Fold8 Ultra 享 1月現折 $3,000＋舊換新 N-1 加碼 $2,000＋金星生日禮 $1,000＝共折 $6,000（$65,900−$6,000＝$59,900，舊機殘值另扣）。BUNNIT 與舊換新加碼互斥不可疊加；金宣虎（1/1–1/31）與 BIGBANG（1/2–1/15）皆可與所有活動併用，1/10 買 Fold8 Ultra 兩者皆可同時領取！"
  },
  {
    "id": 2,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/1（元旦當天）顧客在微風南山買「S26 Ultra 256G（$49,900）」，持 BUNNIT 券（$2,000）並使用銀星卡生日禮 $500，請問未加其他配件時實付金額與可領票券為何？",
    "options": [
      "$44,900；可領金宣虎免費實體票 1張，但尚未開始 BIGBANG 活動",
      "$44,900；可同時領金宣虎實體票 1張＋BIGBANG 購票序號 1組",
      "$46,900；BUNNIT 與 1月現折互斥，僅可擇一並領金宣虎實體票",
      "$47,400；星讚禮不可與 BUNNIT 併用，可領金宣虎實體票"
    ],
    "answer": 0,
    "explanation": "S26 Ultra 享 1月現折 $2,500＋BUNNIT $2,000（1月併用表為 V！）＋銀星生日禮 $500＝共折 $5,000 → $49,900−$5,000＝$44,900。注意日期陷阱：金宣虎 1/1 開跑可領，但 BIGBANG 須至 1/2(六) 才開跑，1/1 當天無法領取！"
  },
  {
    "id": 3,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/18 顧客在微風南山買「S26 Ultra 512G（$55,900）」，無舊機但帶了一支報廢舊手機來參加「2027 Q1 廢棄裝置回收」並取得 $100 序號，請問搭配 1月現折後實付金額與可領票券為何？",
    "options": [
      "$53,300；可領金宣虎免費實體票 1張（BIGBANG 已於 1/15 結束）",
      "$53,400；廢棄裝置 $100 不可與 1月現折併用，僅領金宣虎實體票",
      "$53,300；可同時領金宣虎實體票與 BIGBANG 購票序號",
      "$55,800；現折已於 1/15 結束，僅剩廢棄裝置 $100 與金宣虎實體票"
    ],
    "answer": 0,
    "explanation": "1月現折期間為 1/1–2/18，S26 Ultra 折 $2,500，搭配廢棄裝置回收序號 $100 → $55,900−$2,500−$100＝$53,300。1/18 金宣虎（至 1/31）仍有效，BIGBANG 已於 1/15 結束。"
  },
  {
    "id": 4,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/10 顧客（具大學生 .edu.tw 資格，也有三星帳號金星卡生日禮 $1,000 與 N-2 三星舊平板）想在微風南山買「Tab S12 Ultra Wi-Fi 256G（$46,490）」，不計舊機殘值，請問哪個方案折最多、實付最低？",
    "options": [
      "Members $2,500＋舊換新加碼 $2,000＋金星生日禮 $1,000＝折 $5,500（$40,990），比教育 9折省 $851",
      "教育優惠 9折＝折 $4,649（$41,841），已是最便宜方案",
      "1月現折 $2,000＋舊換新加碼 $2,000＋金星生日禮 $1,000＝折 $5,000（$41,490）",
      "教育優惠 9折＋舊換新加碼 $2,000＝折 $6,649（$39,841）"
    ],
    "answer": 0,
    "explanation": "教育 9折為 $46,490×0.9＝$41,841（折 $4,649），且教育優惠不可併用舊換新加碼與星讚禮；改走「Members $2,500＋舊換新 N-2 加碼 $2,000＋金星生日禮 $1,000」三者皆可併用，共折 $5,500（$40,990），比教育 9折還省 $851，且同樣送保護套、專業軟體與微風南山票券！"
  },
  {
    "id": 5,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】非學生顧客（無舊換新、無星讚禮）1月單買「Tab S12 Ultra Wi-Fi 256G（$46,490）」，且持有 Samsung Members 折價序號，請問該推薦哪個方案最划算？",
    "options": [
      "Samsung Members 折 $2,500（$43,990），比 1月現折 $2,000 再省 $500",
      "1月現折 $2,000（$44,490），比 Members 划算",
      "1月現折 $2,000＋Members $2,500 併用，共折 $4,500（$41,990）",
      "1月現折 $3,000（$43,490），折最多"
    ],
    "answer": 0,
    "explanation": "1月現折與 Members 不可併用。Tab S12 Ultra 1月現折為 $2,000（$44,490），而 Members 折 $2,500（$43,990），使用 Members 可多省 $500！"
  },
  {
    "id": 6,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】非學生顧客（無舊換新、無星讚禮）1月單買「Tab S12+ Wi-Fi 256G（$39,490）」，且持有 Samsung Members 折價序號，請問該推薦哪個方案最划算？",
    "options": [
      "Samsung Members 折 $2,500（$36,990），比 1月現折 $1,500 多省 $1,000",
      "1月現折 $1,500（$37,990）較划算",
      "1月現折 $2,000（$37,490）較划算",
      "Members $2,500＋1月現折 $1,500 併用，共折 $4,000（$35,490）"
    ],
    "answer": 0,
    "explanation": "Tab S12+ 1月現折僅 $1,500，而 Members 折 $2,500（兩者不可併用），因此用 Members 結帳 $36,990 可多省 $1,000。"
  },
  {
    "id": 7,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】大學生（無舊換新、無星讚禮）1/12 想單買「Tab S12+ Wi-Fi 256G（$39,490）」，比較「教育優惠 9折」與「Samsung Members 折 $2,500」，哪個比較便宜？差多少？",
    "options": [
      "教育優惠 9折（$35,541）較便宜，比 Members（$36,990）省 $1,449",
      "Samsung Members（$36,990）較便宜",
      "教育優惠 9折與 Members 可併用，實付 $33,041",
      "兩者折抵金額相同，皆為 $36,990"
    ],
    "answer": 0,
    "explanation": "Tab S12+ Wi-Fi 256G 教育 9折＝$39,490×0.9＝$35,541（折 $3,949），比 Members 折 $2,500（$36,990）省 $1,449，且一樣送多角度書本式保護套與微風南山票券！"
  },
  {
    "id": 8,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】大學生（無舊換新、具 Members 資格）想單買「Watch9 BT 40mm（$12,900）」，請問應該建議使用哪一個優惠才最省？",
    "options": [
      "Members 折 $3,000（$9,900），比教育 8折省 $420",
      "教育優惠 8折（$10,320），一定是最省方案",
      "教育 8折併用 Members $3,000（$7,320）",
      "1/17 起加價購 85折（$10,965）最划算"
    ],
    "answer": 0,
    "explanation": "必背櫃檯省錢秘技！Watch9 BT 40mm（$12,900）打教育 8折僅折 $2,580（$10,320），不如用 Members 現折 $3,000（$9,900），直接幫學生多省 $420！"
  },
  {
    "id": 9,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】大學生（無舊換新、具 Members 資格）想單買「Watch9 LTE 44mm（$15,900）」，請問哪一個優惠實付最低？",
    "options": [
      "教育優惠 8折（實付 $12,720），比 Members 折 $3,000（$12,900）省 $180",
      "Samsung Members 折 $3,000（實付 $12,900）最便宜",
      "1/17 起加價購 85折（實付 $13,515）最便宜",
      "兩者同價皆為 $12,900"
    ],
    "answer": 0,
    "explanation": "Watch9 全系列 4款中，唯有頂規「LTE 44mm（$15,900）」教育 8折折抵 $3,180（實付 $12,720），反超 Members 折 $3,000（$12,900），多省 $180！"
  },
  {
    "id": 10,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】大學生（無舊換新、具 Members 資格）想單買「Watch9 BT 44mm（$13,900）」，比較教育 8折與 Members 折 $3,000，何者較省？",
    "options": [
      "Members 折 $3,000（$10,900），較省 $220",
      "教育優惠 8折（$11,120），較省 $220",
      "兩者可併用結帳，實付只要 $8,120",
      "兩者折抵金額相同，實付皆為 $11,120"
    ],
    "answer": 0,
    "explanation": "$13,900×0.8＝$11,120（折 $2,780），使用 Members 折 $3,000 實付 $10,900，比教育 8折省 $220。"
  },
  {
    "id": 11,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/10（上半月）非學生顧客買 S26 Ultra 時，想順便帶「Buds4 Pro（$7,490）」，且本身具備 Samsung Members 領券資格，請問 Buds4 Pro 用哪種方式買最便宜？",
    "options": [
      "單用 Members 折 $1,000（$6,490），省 $251",
      "用 1/1–1/16 加價購 9折（$6,741）較便宜",
      "加價購 9折再疊加 Members $1,000（$5,741）",
      "用 1月單筆現折 $1,000（$6,490）較便宜"
    ],
    "answer": 0,
    "explanation": "1/1–1/16 穿戴加購僅 9折（$7,490×0.9＝$6,741），與 Members 互斥；改用 Members 折 $1,000 實付 $6,490，省下 $251！"
  },
  {
    "id": 12,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/20（下半月）非學生顧客買 S26 Ultra 時，想順便帶「Buds4 Pro（$7,490）」，且具備 Samsung Members 領券資格，請問此時 Buds4 Pro 用哪種方式最便宜？",
    "options": [
      "改用 1/17–1/31 加價購 85折（約 $6,367）",
      "仍是用 Members 折 $1,000（$6,490）較省",
      "加價購 85折併用 Members $1,000（約 $5,367）",
      "兩者折後相同，任選其一皆為 $6,490"
    ],
    "answer": 0,
    "explanation": "1/17 起加價購由 9折升級為 85折！$7,490×0.85＝$6,366.5（約 $6,367），正式反超 Members $6,490，因此 1/17 起改推加購 85折更划算！"
  },
  {
    "id": 13,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/22（下半月）非學生顧客買 S26 時，想順便帶「Buds4（$5,190）」，且具備 Members 領券資格，請問 Buds4 該選「加購 85折」還是「Members 折 $800」？",
    "options": [
      "Members 折 $800（$4,390），較省約 $22",
      "1/17 起加價購 85折（約 $4,412）較省",
      "Members 與加價購 85折可併用（約 $3,612）",
      "加價購 85折再扣廢棄裝置 $100 才最省"
    ],
    "answer": 0,
    "explanation": "Buds4（$5,190）就算在下半月打 85折也要 $4,411.5（約 $4,412），仍比 Members 折 $800（$4,390）貴約 $22；且廢棄裝置 $100 不可用於被加購商品。因此 Buds4 非學生全月都是 Members 較省！"
  },
  {
    "id": 14,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/25（下半月）非學生顧客買 S26 時，想順便帶「Buds3 FE（$3,990）」，且有 Members 領券資格，請問 Buds3 FE 選哪個最省？",
    "options": [
      "1/17–1/31 加價購 85折（約 $3,392）最省",
      "Samsung Members 折 $500（$3,490）最省",
      "1/1–1/16 加價購 9折（$3,591）最省",
      "加價購 85折併用 Members $500（約 $2,892）"
    ],
    "answer": 0,
    "explanation": "Buds3 FE（$3,990）在 1/1–1/16 加購 9折為 $3,591（不如 Members $3,490）；但 1/17 起加購 85折降為約 $3,392，比 Members $3,490 省約 $98！"
  },
  {
    "id": 15,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/20（下半月）非學生顧客買 S26 Ultra，想同時買「Watch Ultra2（$22,900）」，且有 Members 領券資格（無舊機），請問 Watch Ultra2 怎麼買最划算？",
    "options": [
      "單用 Members 折 $4,000（$18,900）最省",
      "用 1/17–1/31 加價購 85折（$19,465）最省",
      "用 1/1–1/16 加價購 9折（$20,610）最省",
      "加價購 85折併用 Members $4,000（$15,465）"
    ],
    "answer": 0,
    "explanation": "Watch Ultra2（$22,900）就算下半月加購 85折仍要 $19,465（折 $3,435），而 Members 直接折 $4,000（$18,900），整個 1月非學生都以 Members 更划算！"
  },
  {
    "id": 16,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】大學生（具教育 8折與 Members 資格）想持一支三星舊手錶換購「Watch Ultra2（$22,900）」，不計舊錶殘值，請問「教育 8折」與「Members＋舊換新加碼」哪個實付更低？",
    "options": [
      "Members $4,000＋舊換新加碼 $1,000（$17,900）",
      "教育優惠 8折＝折 $4,580（$18,320）最省",
      "教育 8折＋舊換新加碼 $1,000（$17,320）",
      "Watch Ultra2 1月無加碼，僅能用教育 8折"
    ],
    "answer": 0,
    "explanation": "Watch Ultra2 1月舊換新加碼 $1,000（可與 Members $4,000 併用，不可與教育優惠併用）！故 Members＋舊換新加碼共折 $5,000（$17,900），勝過教育 8折的 $18,320（折 $4,580），多省 $420！"
  },
  {
    "id": 17,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/18 顧客買 S26 Ultra，並以「1/17–1/31 加價購 85折」加購「Buds4 Pro（$7,490）」，手邊有「星讚禮入會禮 $300」想用在被加購的 Buds4 Pro 上，依據 1月活動併用表，是否可行？",
    "options": [
      "可以，1月「加價購穿戴 × 星讚禮」為 V",
      "不可以，加價購穿戴一律禁止用星讚禮",
      "不可以，星讚禮僅限主機使用、穿戴禁用",
      "僅限金星卡可用，新星卡入會禮不可用"
    ],
    "answer": 0,
    "explanation": "1月併用表重大異動！星讚禮在 1月公告第10頁併用表中，與「加價購之穿戴」明確標示為 V（可併用），且星讚禮適用手機/平板/穿戴等品項，只要結帳金額 ≥ 面額即可使用。"
  },
  {
    "id": 18,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客 1/15 買「S26（$33,900）」同時以 9折加購「Buds3 FE（$3,990→$3,591）」，他剛在店內做完廢棄裝置回收拿到 $100 序號，想把這張 $100 折在加購的 Buds3 FE 上，店員應如何說明？",
    "options": [
      "廢棄裝置 $100 不可用於「被加購商品」，但可改折抵在 S26 主機上（每台主機限用 1個）",
      "可以直接折抵在被加購的 Buds3 FE 上，實付 $3,491",
      "廢棄裝置 $100 全單皆不可與加價購同時出現",
      "廢棄裝置 $100 僅能折抵耳機，不能折抵手機"
    ],
    "answer": 0,
    "explanation": "2027 Q1 廢棄裝置回收注意事項明確規定：優惠序號限購買三星手機/平板/穿戴，每筆訂單每台主機限用 1個，「被加購商品不得使用」。因此引導顧客折在 S26 主機即可！"
  },
  {
    "id": 19,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/5 顧客在微風南山購買「Z Flip8 256G（$38,900）」，持 BUNNIT 券並有新星卡入會禮 $300，請問結帳實付金額與可獲得的贈品／票券為何（假設配量足）？",
    "options": [
      "$36,100；送 Google AI Pro 6個月（含 5TB）＋BIGBANG 保留購票序號 1組（不含金宣虎門票）",
      "$36,100；送 Google AI Pro 6個月＋金宣虎實體門票＋BIGBANG 序號",
      "$35,100；BUNNIT 折 $2,000＋現折 $1,500＋入會禮 $300",
      "$37,100；BUNNIT 與 1月現折不可併用，僅送 BIGBANG 序號"
    ],
    "answer": 0,
    "explanation": "Z Flip8 享 1月現折 $1,500＋BUNNIT $1,000（注意 Flip8 BUNNIT 為 $1,000 非 $2,000！）＋入會禮 $300＝共折 $2,800 → $38,900−$2,800＝$36,100。贈品含 Google AI Pro 6個月（5TB）與 BIGBANG 序號（1/2–1/15），但不含金宣虎（金宣虎僅限 Fold8U/Fold8/S26U/Tab S12系列）。"
  },
  {
    "id": 20,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/8 顧客在微風南山買「S26+ 256G（$42,900）」，無三星舊機但持 BUNNIT 券（$2,000），想同時領取金宣虎實體門票與 BIGBANG 購票序號，店員應如何正確說明？",
    "options": [
      "實付 $39,400，可領 BIGBANG 序號，但不含金宣虎門票",
      "實付 $39,400，屬 S26 旗艦系列，兩項票券皆可雙領",
      "實付 $39,400，兩項票券皆僅限 Ultra，S26+ 皆無資格",
      "實付 $40,900，可領金宣虎實體門票，但不可領 BIGBANG"
    ],
    "answer": 0,
    "explanation": "機型差異考點！BIGBANG 包含 S26 Ultra/S26+/S26（不含 FE），但微風南山獨家金宣虎僅限「Z Fold8 Ultra/Fold8、S26 Ultra、Tab S12系列」，不含 S26+ 與 S26！實付 $42,900−$1,500−$2,000＝$39,400。"
  },
  {
    "id": 21,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客 1/12 在微風南山買「S26 FE（$25,900）」，問能用 1月現折、BUNNIT、舊換新加碼或領演唱會票嗎？且還想保 Samsung Care+ 一次交付型，請問最正確的回覆是？",
    "options": [
      "現折/BUNNIT/舊換新加碼/雙票皆無；送 AI Pro 6個月＋Care+ 一次 $300",
      "可享 1月現折 $1,000 與舊換新加碼 $1,000，並送 AI Pro 6個月",
      "可領 BIGBANG 購票序號但不含金宣虎，保 Care+ 一次享 $800 回饋",
      "S26 FE 全月無現折與雙票，亦無任何買就送軟體與 Care+ 回饋"
    ],
    "answer": 0,
    "explanation": "S26 FE 是經典排除型號：1月現折、BUNNIT、舊換新加碼、金宣虎、BIGBANG 皆「不含 S26 FE」。但 1月新增 S26 FE 買就送「Google AI Pro 6個月（含 5TB）」，且投保 Care+ 一次交付回饋 $300（分期首月優惠）！"
  },
  {
    "id": 22,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客 1/15 來店購買「Tab S11 Wi-Fi 128G（$31,990）」，看到宣傳問：「今天買有送多角度書本式保護套嗎？非學生怎麼買最便宜？」店員應如何回覆？",
    "options": [
      "1/18(一)起才送保護套；非學生最省用 Members 折 $2,000（$29,990）",
      "1/1 起全平板皆送保護套；非學生最省用 1月現折 $2,000（$29,990）",
      "1/15 即可送保護套，且可併用舊換新加碼 $1,000＋Members $2,000",
      "Tab S11 不在保護套與 Members 名單內，非學生僅能原價 $31,990"
    ],
    "answer": 0,
    "explanation": "兩段開送日期陷阱！多角度書本式保護套：Tab S12U/S12+ 為 1/1–3/31；Tab S11 / S10 FE+ / FE / Lite 為「1/18–3/31」才開送！且 Tab S11 無 1月現折、無舊換新加碼，非學生用 Members 折 $2,000（$29,990）最省。"
  },
  {
    "id": 23,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/19 大學生購買「Tab S10 Lite Wi-Fi 128G（$13,490）」，請問使用教育 9折後實付多少？是否可拿「多角度書本式保護套」？",
    "options": [
      "實付 $12,141；可以！1/18 起 Tab S10 Lite 買就送保護套，且教育優惠可與買就送併用",
      "實付 $12,141；不可以，教育優惠不可與買就送併用",
      "實付 $12,490；可以拿保護套",
      "實付 $12,141；Tab S10 Lite 不在保護套贈送名單內"
    ],
    "answer": 0,
    "explanation": "$13,490×0.9＝$12,141（折 $1,349）。1/18–3/31 購買 Tab S10 Lite 享買就送多角度書本式保護套（送完為止），且教育優惠可與買就送併用！"
  },
  {
    "id": 24,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客在 1/14 買「S26 Ultra」並想換購手邊的「舊款 Galaxy S9+」或「OPPO Find 系列（在當月清單內）」，店員該怎麼判斷舊換新資格與加碼？",
    "options": [
      "S9+ 不符 S26 換購加碼門檻；清單內 OPPO 可折殘值但無舊用戶加碼",
      "S9+ 與清單內 OPPO 皆符合資格，每支皆可享 $2,000 舊換新加碼",
      "OPPO 尚未列入 1月回收品牌，僅 S9+ 可享 $1,000 指定舊用戶加碼",
      "S9+ 與 OPPO 皆不列入 1月舊換新，僅能辦理廢棄裝置回收 $100"
    ],
    "answer": 0,
    "explanation": "雙重考點！① S26 指定舊機換購門檻限「S10/N10 以後（S9/Note9 前不可）」；② 1月新增 OPPO 進入可回收清單可折殘值，但「指定舊用戶加碼」限三星指定裝置，非三星品牌不適用舊用戶加碼！"
  },
  {
    "id": 25,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客（無 N-1~N-4 舊機，僅持一支三星 A54，屬「其他機型」加碼 $1,000）想買「S26 Ultra 256G（$49,900）」，手邊剛好另有一張 BUNNIT 自助回收優惠券（折 $2,000），若只想針對折抵加碼最大化（不考慮門市檢驗殘值差異），應如何選擇？",
    "options": [
      "選 1月現折 $2,500＋BUNNIT $2,000＝折 $4,500（$45,400），比搭舊換新其他機型加碼 $1,000 多省 $1,000",
      "1月現折 $2,500＋BUNNIT $2,000＋舊換新加碼 $1,000 全疊加＝折 $5,500",
      "1月現折不可配 BUNNIT，只能選 1月現折 $2,500＋舊換新加碼 $1,000",
      "BUNNIT 僅折 $1,000，兩方案相同"
    ],
    "answer": 0,
    "explanation": "BUNNIT（S26 旗艦折 $2,000）與舊換新加碼互斥不可併用，但兩者皆可與 1月現折（$2,500）併用！當舊機僅符合其他機型 $1,000 加碼時，單論加碼優惠用 BUNNIT $2,000 可多省 $1,000。"
  },
  {
    "id": 26,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】老客戶於微風南山購買的舊機，其延長保固將於「2027/12/30」到期，若他想享有「老客戶專案回收價」，最晚須於哪一天完成換購？",
    "options": [
      "2027/12/16（含）前；2027/12/17 起即不適用",
      "2027/12/30（含）前皆適用",
      "2027/12/23（含）前（到期前 7天）",
      "2027/11/30（含）前（到期前 30天）"
    ],
    "answer": 0,
    "explanation": "星級禮遇明文範例：須於延長保固到期日「14天(含)前」換購任一新機。2027/12/30 減 14天為 2027/12/16(含)前，12/17 起即不適用！"
  },
  {
    "id": 27,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客於 1/2 購買新機並於「1/10」買完回家才想到要辦舊換新（當月），後來另一位顧客則是 12/28 購機、「1/5」才回來辦補辦舊換新（跨月），請問兩者應如何處理？",
    "options": [
      "皆須退貨重銷並依當日價計，當月開新發票、跨月開折讓單",
      "皆不須退貨重銷，直接依當日回收價現金退還顧客即可",
      "售後皆不可補辦舊換新，無論當月或跨月皆限取機當下",
      "皆須退貨重銷並依原購機日計價，且一律重開新發票"
    ],
    "answer": 0,
    "explanation": "星級禮遇操作規範：交易完成後欲補辦舊換新，須退貨重新銷貨（百貨門市亦同），當月開立新發票、跨月開立折讓單，且一律以「實際舊換新當日價格」為準。"
  },
  {
    "id": 28,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客拿了 3台舊裝置（2支三星舊手機＋1台他牌舊手機）來換購 1支「Z Fold8 Ultra」，其中第一台三星手機為 N-1 旗艦，依據 1月星級禮遇「多裝置交換」與舊換新加碼規則，最多可享幾次加碼？",
    "options": [
      "3台皆可折殘值（至 0元），但 A(當月) 與 B(專案) 各限加碼 1次",
      "3台皆可折殘值，且每台舊機各領 $2,000 加碼（共 $6,000）",
      "多裝置最多僅收 2台舊機，第3台拒收且僅第一台有加碼",
      "3台折抵若超過主機售價，餘額可現場折現或抵原廠配件"
    ],
    "answer": 0,
    "explanation": "多裝置交換不限裝置數量，每支新機 A(當月舊換新加碼，僅限第一台回收裝置) 與 B(專案加碼) 各僅 1次；且最高折抵至主機 0元為止，餘額不可折現或抵他物。"
  },
  {
    "id": 29,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客去年 12/26 線上申請「跨系統 LINE 資料移轉服務」並於當天收到 Email 序號，他 1/6 才想到要預約時段，請問他的序號還有效嗎？",
    "options": [
      "已失效！收到 10天內有效（1/5到期，先到期為準），逾期不補約",
      "仍有效！只要在 2027/1/8(五) 前完成預約時段即可正常轉機",
      "仍有效！只要趕在最晚轉機日 2027/1/10(日) 前完成預約即可",
      "雖逾 10天但未過 1/8，致電三星客服即可免費補發一次序號"
    ],
    "answer": 0,
    "explanation": "超容易踩雷的收尾規則！跨系統 LINE 移轉序號「收到起 10天內有效，且最晚須於 2027/1/8 前預約（以先到期者為準）」。12/26 收到者 1/5 即期滿，1/6 已逾期無法補約或補發！"
  },
  {
    "id": 30,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客於 12/31 晚上 22:00 成功申請「跨系統 LINE 資料移轉」並收到序號，請問他最晚哪一天須完成預約？最晚可預約哪一天執行轉機？轉機前須先完成什麼動作？",
    "options": [
      "最晚 2027/1/8(五) 前完成預約、最晚轉機日 2027/1/10(日)；須先將 iPhone LINE 資料完整備份至 iCloud",
      "最晚 2027/1/10(日) 前預約、最晚轉機日 2027/1/15；須先備份至 Google 雲端",
      "因 1/1 00:00 關站，該序號已於 1/1 自動失效",
      "12/31 起算 10天內至 1/10 前預約即可，不須事先備份"
    ],
    "answer": 0,
    "explanation": "12/31 23:59 前申請取得之序號，因 1/8 早於 10天後（1/10），以先到期者為準須於「2027/1/8(五)」前完成預約，最晚轉機日為「2027/1/10(日)」，並須先在 iPhone 將 LINE 完整備份至 iCloud。"
  },
  {
    "id": 31,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客 1/12 購買 Z Fold8 Ultra 並以「微風南山活動」領取金宣虎實體門票，回家後 1/15 因個人因素欲辦理手機退貨，卻把實體門票弄丟了，門市應如何依辦法說明？",
    "options": [
      "遺失恕不補發，退貨須退回完整未毀損實體票（依辦法與法令辦理）",
      "門票採實名制，可由門市線上直接註銷原票號後辦理全額退貨",
      "實體門票屬活動贈品，遺失免還直接辦理手機全額退貨即可",
      "可填寫遺失切結書並請區域督導補發一張空白票讓顧客歸還"
    ],
    "answer": 0,
    "explanation": "金宣虎門票為「非實名制實體票券」，遺失破損恕不補發；若嗣後解除契約或退貨，須一併退回完整、未經使用且未毀損之實體門票。"
  },
  {
    "id": 32,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客 1/5 在微風南山購買 S26 Ultra 取得 BIGBANG 2/26 保留購票序號，1/20 上午 10:30 已在寬宏購票系統買好 2張 VIP2 門票（$18,760），卻在 1/22 想辦理手機退貨，規定為何？",
    "options": [
      "須繳回購票序號，因已購票亦須一併繳回所購門票（依辦法與法令）",
      "因門票屬顧客自費購買，手機退貨時僅須繳回序號紙、免繳門票",
      "只要 1/21 專屬購票時段結束後，該支手機即一律不得辦理退貨",
      "序號一經購票即自動失效，手機可直接辦退貨且保留所購門票"
    ],
    "answer": 0,
    "explanation": "BIGBANG 活動辦法明定：如消費者嗣後就指定商品主張解除契約或退貨，須一併繳回購票序號；如已使用序號購票，另須一併繳回所購得之門票！"
  },
  {
    "id": 33,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客在 1/20 10:15 用 BIGBANG 序號買了 2張 VIP2 門票，但 1/24 臨時有事想跟寬宏辦理「個人因素退票」，請問寬宏售票規定是否受理？",
    "options": [
      "不受理！限購票後 3日內（1/21–1/23）收 5%，第4日起不受理",
      "可受理，超過 3日後手續費由 5% 提高為每張票面金額 10%",
      "可受理，凡演出日 2/26 前 10天內皆可扣 5% 手續費退票",
      "可受理，只要尚未於 2/15 寄出紙本門票皆可免手續費退票"
    ],
    "answer": 0,
    "explanation": "BIGBANG 退票鐵則：個人因素退票限購票後「3日內（不含購票日）」每張收 5% 手續費；購票日起「第4日起」恕不受理！1/20 購票，3日內為 1/21、1/22、1/23，1/24 即第4日不受理。"
  },
  {
    "id": 34,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客 1/10 在微風南山結帳時，店員已先將顧客的「星讚禮金星生日禮 $1,000」刷入系統，但顧客突然改口「今天先不買了、取消結帳」，問序號能否退回下次再用？",
    "options": [
      "無法退還或補發！序號一經刷入即視同使用，無論是否結帳完成",
      "只要未正式開立發票，取消結帳後序號會於 24小時內自動退回",
      "門市可填寫異常表單，請活動窗口「依庭」補發全新 $1,000 序號",
      "當日取消結帳可於營業時間內重刷一次，隔日 00:00 才正式失效"
    ],
    "answer": 0,
    "explanation": "星讚禮高風險操作紅線！折價序號一經刷入即視同使用，無論訂單是否完成結帳，皆無法退還或補發。店員務必確認顧客決定結帳後再操作並先說明。"
  },
  {
    "id": 35,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】某會員於「2026/12/31」為「銀星卡」，在「2027/1/3」購機升級為「金星卡」，他的生日是「2027/1/20」，請問他今年領到的「星讚禮生日禮」面額是多少？",
    "options": [
      "$500（以生日前一個月月底最後一天，即 2026/12/31 的銀星卡別發放）",
      "$1,000（以生日當天 2027/1/20 的金星卡別發放）",
      "$1,500（銀星與金星生日禮皆可領取）",
      "$0（剛升級當月不得領生日禮）"
    ],
    "answer": 0,
    "explanation": "星讚禮生日禮發放基準為「生日前一個月月底最後一天」之會級卡別（此例為 2026/12/31 銀星卡 → $500）。但他 1/3 升金星卡可另獲金星升級禮 $1,000，且可與生日禮併用！"
  },
  {
    "id": 36,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客帶了一組「金星生日禮 $1,000」，想拿來單買一條「$790 的原廠充電線」，請問結帳時能否折抵？",
    "options": [
      "不可使用！星讚禮規定商品結帳金額必須「大於或等於（≥）」優惠券面額，少於面額無法使用",
      "可以使用，直接 0元帶走但不找零",
      "可使用並折抵 $790，剩餘 $210 留待下次消費",
      "星讚禮根本不能買原廠配件"
    ],
    "answer": 0,
    "explanation": "星讚禮雖可用於原廠配件，但明文規定「結帳金額必須大於或等於優惠券面額」（$790 < $1,000 無法使用），若湊滿 $1,000 以上即可折抵！"
  },
  {
    "id": 37,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】外籍研究生（英文全名共 24個字元）想申請「2027 Q1 教育優惠」購買 Tab S12 Ultra，但在網站填寫姓名時因超過 20字元出現錯誤無法申請，門市人員該怎麼協助？",
    "options": [
      "須先聯繫 Shop Team 窗口同意並同步替代資訊，未提前通報不認列",
      "請學生自行刪減中間名縮短至 20字元以內，直接申請並核銷即可",
      "先依 9折結帳，於 7日內上傳表單時再於備註欄補說明姓名過長",
      "可改借同校台灣同學的 .edu.tw 信箱與學生證代為領取序號結帳"
    ],
    "answer": 0,
    "explanation": "2027 Q1 教育優惠紅字新規！申請者姓名超過 20字元或因特殊字須以其他字形申請，務必「先聯繫 Shop Team 窗口確認同意並同步替代資訊」才可核銷，未提前申請將無法認列且不得補件！"
  },
  {
    "id": 38,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】顧客 1/10 在店內體驗《瑪奇 Mobile》平板活動，還沒開始操作創意工作室就想直接掃桌上的 QR code 填手機領虛寶序號，店員應如何把關？",
    "options": [
      "QR code 紙牌不應陳列，須先引導完成任務一（創意工作室生圖）再拿出掃描",
      "讓顧客先掃桌牌上的 QR code 填手機領序號，之後再補操作創意工作室",
      "可讓顧客先把 QR code 拍照帶回家掃描，不須在現場操作展示機",
      "瑪奇 Mobile 活動不須現場體驗，須購買 Tab S12+ 憑發票才可掃描"
    ],
    "answer": 0,
    "explanation": "瑪奇 Mobile 體驗規範明確標示：QR code 紙牌（1張）**不可陳列**，須由門市收好，待體驗玩家於 Tab S12 旗艦系列完成任務一（創意工作室生成並分享照片）時，再拿出讓玩家掃描填答領 SMS 虛寶序號！"
  },
  {
    "id": 39,
    "category": "活動併用表",
    "question": "依據 2027年1月活動併用表，相較於先前規範，「星讚禮」與「加價購之穿戴」在 1月是否可以併用？",
    "options": [
      "可以併用（1月併用表為 V）",
      "不可併用（併用表為 X）",
      "僅限金星卡可併用",
      "僅限 1/17 起 85折期間可併用"
    ],
    "answer": 0,
    "explanation": "1月活動併用表重大亮點：「加價購之穿戴 × 星讚禮」與「星讚禮 × 加價購之穿戴」雙向皆標示為 V（可併用）！"
  },
  {
    "id": 40,
    "category": "活動併用表",
    "question": "依據 1月活動併用表，「1月指定機型現折優惠（最高 $3,000）」與「BUNNIT 自助回收機現折」是否可以併用？",
    "options": [
      "可以併用（併用表為 V）",
      "不可併用，兩者皆為現折互斥",
      "僅限 Z Fold8 系列可併用，S26 不可",
      "僅限 2/1 起第二批配量才可併用"
    ],
    "answer": 0,
    "explanation": "1月併用表明確標示「現折優惠 × BUNNIT ＝ V」，購買 Z Fold8 Ultra / Fold8 / Flip8 / S26 Ultra / S26+ / S26 皆可同時享 1月現折與 BUNNIT 現折！"
  },
  {
    "id": 41,
    "category": "活動併用表",
    "question": "依據 1月活動併用表，「1月現折優惠（最高 $3,000）」不可與下列哪一組活動併用？",
    "options": [
      "Samsung Members、教育優惠",
      "BUNNIT、星讚禮",
      "買就送、加價購之主機",
      "舊換新（含舊換新加碼）、買就送"
    ],
    "answer": 0,
    "explanation": "1月現折優惠不得與「Members、教育優惠」併用；但可與「買就送、加價購之主機、BUNNIT、舊換新（含加碼）、星讚禮」併用。"
  },
  {
    "id": 42,
    "category": "活動併用表",
    "question": "依據 1月活動併用表附註，「換購優惠（舊換新加碼）」明確不得與下列哪幾項活動併用？",
    "options": [
      "BUNNIT、教育優惠",
      "1月現折優惠、Samsung Members",
      "星讚禮、買就送",
      "加價購之主機、星讚禮"
    ],
    "answer": 0,
    "explanation": "1月併用表最下方附註明確規定：「換購優惠（舊換新加碼）不得與 BUNNIT、教育優惠併用」；但可與 1月現折、Members、星讚禮、買就送併用！"
  },
  {
    "id": 43,
    "category": "活動併用表",
    "question": "顧客以「教育優惠」購買 Galaxy 平板或穿戴裝置，依據 1月活動與星級禮遇公告，可與下列哪一組優惠併用？",
    "options": [
      "買就送、登錄送贈品、舊換新殘值（不含加碼）、廢棄裝置 $100（限主機）",
      "1月現折優惠、買就送、星讚禮",
      "Samsung Members、舊換新加碼、買就送",
      "加價購（穿戴）、BUNNIT、買就送"
    ],
    "answer": 0,
    "explanation": "教育優惠不可與現折、Members、BUNNIT、加價購、星讚禮及「舊換新加碼」併用；但可與買就送、登錄送贈品、舊換新（僅殘值）及 2027 Q1 廢棄裝置 $100（限主機）併用。"
  },
  {
    "id": 44,
    "category": "活動併用表",
    "question": "依據 1月活動併用表，「Samsung Members 購機折價」可與下列哪一組活動併用？",
    "options": [
      "買就送、加價購之主機、BUNNIT、星讚禮、舊換新（含加碼）",
      "1月現折優惠、加價購之穿戴",
      "教育優惠、1月現折優惠",
      "加價購之穿戴、教育優惠"
    ],
    "answer": 0,
    "explanation": "1月併用表中，Samsung Members 與買就送、加價購之主機、BUNNIT、星讚禮、舊換新（含加碼）皆為 V；不可與 1月現折、加價購之穿戴、教育優惠併用。"
  },
  {
    "id": 45,
    "category": "活動併用表",
    "question": "顧客購買 Tab S12 Ultra（主機端用 Members 折 $2,500），並同時以「穿戴加購優惠」加購 Watch9，請問「加購之主機（Tab S12 Ultra）用 Members」是否符合併用表？",
    "options": [
      "可以！「加價購之主機 × Members」為 V，但被加購的 Watch9 本身不可再用 Members",
      "不可以，只要整單含加價購，主機與穿戴皆禁用 Members",
      "主機與被加購的 Watch9 兩者皆可使用 Members",
      "主機不可用 Members，只有被加購的 Watch9 可用 Members"
    ],
    "answer": 0,
    "explanation": "併用表精準拆分「加價購之主機」與「加價購之穿戴」：主機端 × Members ＝ V，穿戴端 × Members ＝ X！"
  },
  {
    "id": 46,
    "category": "活動併用表",
    "question": "顧客購買 S26 Ultra 時，同時使用「1月現折 $2,500」與「加價購 Buds4 Pro（9折或 85折）」，此搭配是否符合併用規定？",
    "options": [
      "可以！主機端「現折優惠 × 加價購之主機」為 V，穿戴享加購折數",
      "不可以，用 1月現折就不能加價購穿戴",
      "不可以，加價購主機僅能原價購買",
      "僅限 1/1–1/16 9折期間才可併用"
    ],
    "answer": 0,
    "explanation": "1月併用表「現折優惠 × 加價購之主機 ＝ V」，購買 S26 Ultra 折 $2,500 仍可享穿戴加價購資格！"
  },
  {
    "id": 47,
    "category": "活動併用表",
    "question": "顧客使用「BUNNIT 自助回收機現折」購買 S26+，同時想「加價購 Watch Ultra2」，請問是否可行？",
    "options": [
      "可以，併用表「BUNNIT × 加價購主機」為 V，手錶享加購折數",
      "不可以，併用表「BUNNIT × 加價購主機」為 X，兩者完全互斥",
      "僅限加購耳機與 Fit3 才可併用，加購手錶不可搭 BUNNIT",
      "可以，且 BUNNIT 折抵金可直接從主機轉折在手錶上"
    ],
    "answer": 0,
    "explanation": "1月併用表「BUNNIT × 加價購之主機 ＝ V」，主機使用 BUNNIT 折抵不影響穿戴加價購資格。"
  },
  {
    "id": 48,
    "category": "活動併用表",
    "question": "「星讚禮（含好友卡/入會禮/生日禮/升級禮）」在 1月活動併用表中，唯一「不可併用（X）」的活動是哪一項？",
    "options": [
      "教育優惠",
      "1月現折優惠",
      "加價購之穿戴",
      "BUNNIT 自助回收"
    ],
    "answer": 0,
    "explanation": "1月活動併用表最底列「星讚禮」除了教育優惠為 X 外，其餘買就送、現折、加價購之主機、加價購之穿戴、BUNNIT、Members 全部都是 V！"
  },
  {
    "id": 49,
    "category": "活動併用表",
    "question": "關於微風南山「金宣虎高雄見面會門票」與「BIGBANG 2/26 保留購票序號」的活動併用規定，下列何者正確？",
    "options": [
      "兩者皆明定「可與所有活動併用」，重疊期間買共同機型亦可雙領",
      "兩者皆不可與 1月單筆現折優惠併用，僅能擇優擇一",
      "金宣虎可與所有活動併用，但 BIGBANG 不可與教育優惠併用",
      "兩項票券在同一筆訂單中互相排斥，僅能二擇一領取"
    ],
    "answer": 0,
    "explanation": "兩份正式公告注意事項第 5 點皆明文載明：「本活動可與所有活動併用（如遇特殊檔期限制，依台灣三星最終公告為準）」。"
  },
  {
    "id": 50,
    "category": "活動併用表",
    "question": "顧客想在微風南山買「Tab S12 Ultra（$46,490）」，使用「教育優惠 9折」，請問是否還能領取「金宣虎免費實體門票」與「多角度書本式保護套」？",
    "options": [
      "兩者皆可領取（教育可配買就送，金宣虎可配所有活動）",
      "僅能領多角度保護套，使用教育優惠不可領金宣虎門票",
      "僅能領金宣虎實體門票，使用教育優惠不可領保護套",
      "使用教育優惠不可同時領取任何買就送贈品或實體門票"
    ],
    "answer": 0,
    "explanation": "Tab S12 Ultra 屬於教育 9折機型、1/1起買就送保護套機型，且為金宣虎適用機型；教育優惠可配買就送，金宣虎可配所有活動，三者完美共存！"
  },
  {
    "id": 51,
    "category": "活動併用表",
    "question": "「買就送（如保護套、Google AI Pro、Strava、專業軟體）」在 1月活動併用表中的併用資格為何？",
    "options": [
      "可與所有 1月活動併用（全列皆為 V）",
      "不可與教育優惠併用",
      "不可與 1月現折優惠併用",
      "不可與 BUNNIT 併用"
    ],
    "answer": 0,
    "explanation": "1月併用表第一列「買就送」與所有活動交叉格皆為 V，完全不互斥。"
  },
  {
    "id": 52,
    "category": "活動併用表",
    "question": "關於「2027 Q1 廢棄裝置回收 $100 優惠序號」的併用與使用限制，下列何者正確？",
    "options": [
      "可與舊換新、教育優惠等活動併用，但「被加購商品」不得使用",
      "僅能單獨原價購機使用，不可與任何優惠併用",
      "可折抵在被加購的穿戴裝置上，但不可用於主機",
      "不可與教育優惠併用，但可用於原廠保護殼"
    ],
    "answer": 0,
    "explanation": "星級禮遇公告第 5 頁明定：廢棄裝置 $100 序號限購三星手機/平板/穿戴（每台主機限 1個），可與舊換新、教育優惠等併用，但「被加購商品不得使用」。"
  },
  {
    "id": 53,
    "category": "活動併用表",
    "question": "顧客購買「Tab S12+」時，想同時套用「Samsung Members $2,500」與「舊換新加碼 $1,000」，是否符合 1月併用規定？",
    "options": [
      "可以！Samsung Members 明確可與「舊換新、換購優惠（舊換新加碼）」併用",
      "不可以，Members 與舊換新加碼互斥",
      "僅限 Tab S12 Ultra 可併用，Tab S12+ 不可",
      "僅限持 N-1 舊機才可併用"
    ],
    "answer": 0,
    "explanation": "1月活動公告第 7 頁 Members 注意事項明載：可與「舊換新、換購優惠（舊換新加碼）」併用！"
  },
  {
    "id": 54,
    "category": "活動併用表",
    "question": "顧客購買「S26 Ultra」時，想同時使用「星讚禮入會禮 $300＋生日禮 $500＋升級禮 $500」共 $1,300，並搭配「1月現折 $2,500」，是否可行？",
    "options": [
      "可以！入會禮、生日禮、升級禮彼此可併用，且星讚禮可與 1月現折併用",
      "不可以，星讚禮每次結帳僅能擇一張使用",
      "入會禮與生日禮可併用，但升級禮不可併用",
      "星讚禮合計金額不得超過 $1,000"
    ],
    "answer": 0,
    "explanation": "星讚禮明文規定「入會禮、生日禮、升級禮可併用」，且併用表「星讚禮 × 現折優惠 ＝ V」，只要主機結帳金額 ≥ 券面額即可全數折抵！"
  },
  {
    "id": 55,
    "category": "活動併用表",
    "question": "顧客購買「Watch9」時，想同時使用「教育優惠 8折」與「舊換新（含 $1,000 換購加碼）」，下列何者正確？",
    "options": [
      "僅可併用「舊機殘值」，不可同時享有「舊換新加碼 $1,000」",
      "殘值與 $1,000 加碼皆可與教育優惠同時併用",
      "教育優惠連舊機殘值都完全不能辦理舊換新",
      "僅限拿三星舊手錶才可同時享教育 8折與 $1,000 加碼"
    ],
    "answer": 0,
    "explanation": "1月併用表附註明確載明：「換購優惠（舊換新加碼）不得與 BUNNIT、教育優惠併用」；教育優惠僅可搭配一般舊換新殘值折抵。"
  },
  {
    "id": 56,
    "category": "活動併用表",
    "question": "顧客買手機加價購「Buds4 Pro」，並出示「Samsung Members $1,000 折價券」要求折在該耳機上，店員應如何判斷？",
    "options": [
      "不可併用！併用表「加價購之穿戴 × Members ＝ X」，僅能擇優使用",
      "可以併用，先打加購折數再折 $1,000",
      "1/1–1/16 可併用，1/17 起 85折不可併用",
      "僅限買旗艦手機時才可併用"
    ],
    "answer": 0,
    "explanation": "加價購之穿戴不可與 Members、教育優惠併用。請幫顧客比價：1/1–1/16 推 Members（$6,490）、1/17 起推加購 85折（約 $6,367）！"
  },
  {
    "id": 57,
    "category": "活動併用表",
    "question": "「BUNNIT 自助回收優惠券」可與「Samsung Members 購機折價」併用嗎？實務上需要注意什麼？",
    "options": [
      "併用表為 V（可併用），但適用機型不重疊（手機 vs 平板/穿戴）",
      "併用表為 X（不可併用），同一筆訂單中不可同時出現兩項優惠",
      "併用表為 V，且可同時套用在 S26 Ultra 上合計現折 $4,500",
      "併用表為 V，且可同時套用在 Tab S12 Ultra 上合計現折 $4,500"
    ],
    "answer": 0,
    "explanation": "非常精準的觀念！併用表雖標示 BUNNIT × Members ＝ V，但 BUNNIT 僅適用 Z8/S26 旗艦手機，Members 僅適用平板與穿戴，同筆訂單若買手機（用 BUNNIT）＋單購平板/穿戴（用 Members）完全不衝突！"
  },
  {
    "id": 58,
    "category": "活動併用表",
    "question": "顧客以「教育優惠 9折」買「Tab S12 Ultra」，想順便用「穿戴加價購 85折」加購「Buds4 Pro」，依據 1月併用表是否可以？",
    "options": [
      "不可以（教育 × 加購為 X），改用教育 7折買 Buds4 Pro 更省",
      "可以併用，平板套用教育 9折、耳機套用加價購 85折",
      "只要拆成兩筆刷卡付款就能同時套用教育 9折與加購 85折",
      "教育優惠僅禁止加購手錶，加購耳機 Buds4 Pro 仍可併用"
    ],
    "answer": 0,
    "explanation": "教育優惠與加價購（主機＆穿戴）皆不可併用；而且大學生直接用教育優惠 7折買 Buds4 Pro 只要 $5,243，比加購 85折（約 $6,367）便宜超過 $1,120！"
  },
  {
    "id": 59,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "「購機享金宣虎 2027＜LOVE FACTORY＞高雄見面會門票」活動，全台共有幾間三星智慧館適用？活動期間為何？",
    "options": [
      "僅「三星智慧館 微風南山」獨家 1間；期間 2027/1/1(五) – 2027/1/31(日)",
      "全台 28間 SES 指定門市皆適用；期間 2027/1/2 – 2027/1/15",
      "北區 16間百貨門市適用；期間 2027/1/1 – 2027/1/31",
      "全台所有三星智慧館適用；期間 2027/1/1 – 2027/2/18"
    ],
    "answer": 0,
    "explanation": "金宣虎見面會門票為「微風南山獨家」活動！期間 2027/1/1(五)–1/31(日)，依營業時間內結帳先後順序發放，先買先得贈完為止。"
  },
  {
    "id": 60,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "下列哪一組機型「全部」符合微風南山獨家「金宣虎見面會實體門票」的贈票資格？",
    "options": [
      "Z Fold8 Ultra、Z Fold8、S26 Ultra、Tab S12 Ultra、Tab S12+",
      "Z Fold8 Ultra、Z Fold8、Z Flip8、S26 Ultra、S26+",
      "S26 Ultra、S26+、S26、S26 FE",
      "Z Fold8 Ultra、Tab S12 系列、Tab S11"
    ],
    "answer": 0,
    "explanation": "金宣虎適用機型為「Z Fold8 Ultra｜Z Fold8（不含 Flip8）、S26 Ultra（不含 S26+/S26/FE）、Tab S12 系列（Ultra/S12+）」，版本及容量不限！"
  },
  {
    "id": 61,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "微風南山「金宣虎高雄見面會」贈送的好禮規格為何？",
    "options": [
      "2027/2/20(六) 18:00 高雄流行音樂中心海音館 NT$6,680 票區免費實體門票 1張（非實名制、不挑位）",
      "2027/2/20 高雄場 NT$6,680 保留購票序號 1組（須自費至拓元購票）",
      "2027/2/26 高雄場 NT$9,380 票區免費實體門票 2張（實名制）",
      "2027/2/20 台北小巨蛋 NT$6,680 免費實體門票 1張（可現場挑位）"
    ],
    "answer": 0,
    "explanation": "金宣虎送的是「免費實體門票 1張」（非實名制、免上售票網兌換、不挑位），場次為 2027/2/20(六) 18:00 高雄流行音樂中心海音館 NT$6,680 票區！"
  },
  {
    "id": 62,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "微風南山顧客符合金宣虎活動資格時，交付門票的標準流程與購買數量限制為何？",
    "options": [
      "每人每筆限購 1台，核對票面並親簽「消費者簽收單」現場交付",
      "每人每筆最多可購 3台領 3張實體票，憑發票交付免簽收單",
      "每人每筆限購 1台，須上網登錄發票待活動結束後掛號寄送",
      "須預留身分證字號並於拓元售票網完成實名綁定後方可領票"
    ],
    "answer": 0,
    "explanation": "每人每筆訂單限購指定機型 1台（每組 IMEI、S/N 及發票限兌換 1份），現場核對票面並親筆簽署「消費者簽收單」後當場交付實體票。"
  },
  {
    "id": 63,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "微風南山「金宣虎見面會」的剩餘實體票券、消費者簽收單及活動序號，預計於何時由誰回收？",
    "options": [
      "2027/2/1 由負責的區域督導前往門市回收",
      "2027/1/18 由門市自行透過神行快遞寄回",
      "2027/2/20 演出當天由主辦單位回收",
      "2027/1/31 打烊前由門市寄給窗口依庭"
    ],
    "answer": 0,
    "explanation": "金宣虎公告注意事項第 8 點：2027/2/1 區域督導會前往負責回收實體票券、消費者簽收單與活動序號！（別和 BIGBANG 的 1/18 神行快遞搞混！）"
  },
  {
    "id": 64,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "關於金宣虎實體門票的保管、轉售與主辦單位資訊，下列敘述何者「錯誤」？",
    "options": [
      "若門票不小心遺失或破損，只要出示購買發票與簽收單即可向門市申請補發 1次",
      "實體門票一經交付，遺失、破損、燒毀或無法辨識恕不補發",
      "門票不得轉售、轉讓或提供第三人作商業營利使用",
      "票券使用、入場及退換票依主辦單位（大步整合行銷）與拓元售票系統規定辦理"
    ],
    "answer": 0,
    "explanation": "實體門票一經交付，遇遺失、破損、燒毀或無法辨識等情形「恕不補發」，提醒顧客務必妥善保管！"
  },
  {
    "id": 65,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "「購機享 BIGBANG 2026-2027 WORLD TOUR〈XX : COSMOS〉IN KAOHSIUNG 2/26 場次購票序號」的活動期間、全台限量與微風南山配量分別為何？",
    "options": [
      "2027/1/2(六) – 2027/1/15(五)；全台 28間 SES 限量 145組；微風南山配量 10組",
      "2027/1/1(五) – 2027/1/31(日)；全台限量 100組；微風南山配量 20組",
      "2027/1/2(六) – 2027/1/20(三)；全台限量 145組；微風南山配量 5組",
      "2027/1/1(五) – 2027/1/15(五)；僅微風南山獨家 10組"
    ],
    "answer": 0,
    "explanation": "必背三大數字：期間「1/2(六)–1/15(五)」（注意 1/2 開跑！）、全台 28間 SES 指定門市共限量 145組、微風南山配量 10組（採先買先得制）！"
  },
  {
    "id": 66,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "相較於金宣虎見面會，BIGBANG 購票序號活動「多納入」了哪 3款手機型號？哪一款 S26 機型仍「不包含」？",
    "options": [
      "多納入 Z Flip8、S26+、S26；仍不包含 S26 FE",
      "多納入 S26 FE、A57、Z Flip8；仍不包含 Tab S12+",
      "多納入 Z Flip8、S26 FE、Tab S11；仍不包含 S26",
      "兩者適用機型完全相同"
    ],
    "answer": 0,
    "explanation": "BIGBANG 適用機型：Z Fold8 Ultra / Fold8 / Flip8、S26 Ultra / S26+ / S26、Tab S12 Ultra / S12+（版本容量不限，不含 S26 FE）；比金宣虎多了 Flip8、S26+、S26！"
  },
  {
    "id": 67,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "有顧客誤以為買機就「免費送」BIGBANG 門票，店員應如何清楚說明該購票序號的實際權益？",
    "options": [
      "非免費票！僅保留購票權，須於指定時段至寬宏自費買 VIP2 2張×$9,380",
      "等同免費兌換碼，於指定時段輸入寬宏官網即可免費領 VIP2 門票 2張",
      "屬現金抵用序號，可折抵 VIP2 1張票價 $9,380、只需自費另 1張",
      "可於寬宏售票網任選 2/26 場次所有票區，且不限張數優先搶購"
    ],
    "answer": 0,
    "explanation": "務必於結帳前講清楚！BIGBANG 給的是「保留席次購票序號」（非免費票），每組限購 2/26 場次 VIP2 票區門票 2張，每張 NT$9,380，且不保證座位排號優於其他開賣階段。"
  },
  {
    "id": 68,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "取得 BIGBANG 三星星粉購票序號後，專屬購票時段與售票平台為何？",
    "options": [
      "2027/1/20(三) 10:00 – 2027/1/21(四) 09:59（共 24小時），至寬宏售票官網（kham.com.tw）購票",
      "2027/1/15 12:00 – 2027/1/17 23:59（共 60小時），至拓元售票系統購票",
      "2027/1/20 10:00 – 2027/1/25 23:59，至寬宏售票官網購票",
      "取得序號當下即可立即上寬宏官網購票，至 1/31 截止"
    ],
    "answer": 0,
    "explanation": "限時僅 24小時：2027/1/20(三) 10:00 至 2027/1/21(四) 09:59（TST），至寬宏售票官網（kham.com.tw）購票，逾期視同放棄不補發，輸入時須留意全半形及大小寫。"
  },
  {
    "id": 69,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "關於 BIGBANG 2/26 場次「個人實名制」購票前準備與入場規範，下列何者「正確」？",
    "options": [
      "建議開賣前至少 14個工作日註冊寬宏會員，預建另一入場人名單且購票後不可改",
      "開賣當天臨時註冊寬宏帳號即可購票，並可於購票後 3日內修改入場人資料",
      "僅須主要購票人持證件正本核對，另一位同行入場人持證件影本即可入場",
      "購票時無須先建立實名制名單，待 2/15 收到實體紙本門票後再上網補登"
    ],
    "answer": 0,
    "explanation": "寬宏個人實名制規定嚴格：建議開賣前至少 14個工作日註冊會員，購票前先預建另一位入場人資料，購票後不可修改，演出當日入場人須持本人證件正本核對入場！"
  },
  {
    "id": 70,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "關於 BIGBANG 2/26 場次的張數上限與付款方式限制，下列何者正確？",
    "options": [
      "每證件號每場限購 1張；每會員每場上限 4張（含本序號 2張）；且本場次「不開放 ATM 付款」",
      "每證件號每場限購 2張；每會員每場無張數上限；支援 ATM 與信用卡",
      "本序號之 2張不計入會員每場 4張上限；僅限 ATM 付款",
      "每證件號每場限購 1張；每會員每場上限 2張；支援 ATM 付款"
    ],
    "answer": 0,
    "explanation": "三大實名細節：每個證件號碼每場限購 1張；每位會員每場購票上限 4張（含各階段及本序號 2張）；且本場次「不開放 ATM 付款」！"
  },
  {
    "id": 71,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "BIGBANG 2/26 場次門票預計何時開始郵寄與開放超商取票？",
    "options": [
      "2027/2/15 起開始郵寄，並同時開放超商取票",
      "2027/1/22 購票隔日即可於超商取票",
      "2027/2/26 演出當天現場憑序號領票",
      "2027/2/1 起開始郵寄，不開放超商取票"
    ],
    "answer": 0,
    "explanation": "BIGBANG 活動辦法第 6 點：票券預計於 2027/2/15 起開始郵寄，並同時開放超商取票。"
  },
  {
    "id": 72,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "微風南山收齊 BIGBANG 活動之「消費者簽收單」後，須於何時、以何種方式寄回？並備註何時前寄達？",
    "options": [
      "2027/1/18(一) 聯繫神行快遞寄回，備註 01/21(四)前寄達",
      "2027/2/1(一) 留置門市等待區域督導到店現場點收帶回",
      "2027/1/15(五) 營業結束後由門市以掛號平信寄回三星總公司",
      "2027/1/31(日) 月底結案時與金宣虎簽收單合併裝箱寄回"
    ],
    "answer": 0,
    "explanation": "切勿搞混兩檔回收時程！BIGBANG 是「2027/1/18(一) 聯繫神行快遞寄回，備註 01/21(四)前寄達」（收件人：施明宏）；金宣虎才是 2027/2/1 區域督導到店回收！"
  },
  {
    "id": 73,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "顧客在「三星官方線上商城」或「電信商門市」買了 S26 Ultra，拿發票來微風南山要求補領 BIGBANG 購票序號或金宣虎門票，店員應如何處理？",
    "options": [
      "皆不可領！兩項活動皆限指定實體門市現場結帳，不適用商城與電信商",
      "只要發票日期落在活動期間內，微風南山門市皆可代為補發 BIGBANG 序號",
      "電信商訂單不可跨通路補領，但三星官方線上商城訂單可來店領金宣虎",
      "金宣虎限微風南山現場購買，但 BIGBANG 序號可憑全通路發票現場兌換"
    ],
    "answer": 0,
    "explanation": "兩項活動皆嚴格限指定實體門市現場結帳先買先得，不適用於三星商城、電信商及其他通路。"
  },
  {
    "id": 74,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "關於 BIGBANG 購票序號的保管、轉讓與法律責任，下列敘述何者「正確」？",
    "options": [
      "遺失外洩恕不補發、不得轉售營利，且負《文創法》第 10-1 條法律責任",
      "若序號不慎外洩但尚未被使用，憑原購買發票可向門市申請補發 1次",
      "若顧客臨時無法前往觀看，可將序號折現、換等值配件或加價轉售親友",
      "序號雖禁止商業轉售，但可由門市協助將受贈資格登記移轉予第三人"
    ],
    "answer": 0,
    "explanation": "序號遺失/外洩/被盜用恕不補發，不得折現、換贈品或轉售營利，且明確提醒使用者應負《文創法》第 10-1 條（黃牛條款）相關法律責任。"
  },
  {
    "id": 75,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "若顧客已於 1/20 用 BIGBANG 序號成功購票 1次（僅買 1張），隔天 1/21 09:00 想再用同一組序號補買第2張，是否可行？",
    "options": [
      "不可行！序號一經使用購票成功後即失效，無法重複使用",
      "可行，24小時內最多可分兩次各買 1張",
      "可行，只要總張數不超過 2張即可分批購買",
      "致電寬宏客服可重啟該序號購買第2張"
    ],
    "answer": 0,
    "explanation": "BIGBANG 公告第 4 點明定：「序號一經使用購票成功後即失效，無法重複使用。」提醒顧客務必一次選購所需張數（最多 2張）！"
  },
  {
    "id": 76,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "下列哪一項對照「金宣虎見面會」與「BIGBANG 演唱會」的差異描述完全正確？",
    "options": [
      "金宣虎：免費實體票 1張（$6,680 非實名）；BIGBANG：保留序號買 2張×$9,380（實名）",
      "金宣虎：保留序號自費買 $6,680（實名）；BIGBANG：免費實體票 2張（非實名）",
      "金宣虎：全台 28店限量 145組（南山 10組）；BIGBANG：僅微風南山獨家贈送",
      "金宣虎：活動期間 1/2–1/15；BIGBANG：活動期間 1/1–1/31 全月贈送"
    ],
    "answer": 0,
    "explanation": "快速區分雙強：金宣虎＝微風南山獨家、1/1–1/31、免費 $6,680 實體票 1張、非實名制；BIGBANG＝全台 28店（南山 10組）、1/2–1/15、保留序號自費買 VIP2 2張×$9,380、個人實名制！"
  },
  {
    "id": 77,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "顧客在 1/3 於微風南山單筆訂單想一次買「2支 S26 Ultra」來領取 2張金宣虎門票與 2組 BIGBANG 序號，依據活動辦法應如何說明？",
    "options": [
      "兩項活動皆規定「每人每筆訂單限購指定機型 1台」並領取 1份好禮，無法一人單筆重複領取",
      "只要同一張發票買 2台，就可現場直接領 2張門票＋2組序號",
      "金宣虎限購 1台，但 BIGBANG 不限台數",
      "BIGBANG 限購 1台，但金宣虎可領 2張"
    ],
    "answer": 0,
    "explanation": "兩份公告第 3 點皆明定：「每人每筆訂單限購指定機型乙台」，每組 IMEI、S/N 及購買發票僅限兌換乙份本活動好禮。"
  },
  {
    "id": 78,
    "category": "微風南山限定｜金宣虎 & BIGBANG",
    "question": "BIGBANG 購票序號交付消費者時，門市於銷售作業上必須同步完成哪兩項關鍵事項？",
    "options": [
      "親簽「消費者簽收單」，並於交易記錄姓名、電話、性別、生日",
      "口頭確認序號正確後交付即可，無須請顧客簽署紙本文件",
      "須由門市人員當場協助登入寬宏會員並完成線上刷卡購票",
      "須留存消費者身分證正本影本，並拍照上傳至寬宏售票系統"
    ],
    "answer": 0,
    "explanation": "金宣虎與 BIGBANG 兩項活動皆須請消費者現場核對並親筆簽署「消費者簽收單」，且交易須確實記錄消費者資訊（姓名、電話、性別、生日）供核銷稽核。"
  },
  {
    "id": 79,
    "category": "現折・BUNNIT・Care+",
    "question": "2027年1月「指定機型單筆消費最高現折 NT$3,000」活動的完整期間與門市配量發放方式為何？",
    "options": [
      "1/1(五) – 2/18(四)；配量分兩批次發放（月初／1月底），送完為止",
      "1/1(五) – 1/31(日)；全台智慧館不限配量、全月無限供應",
      "1/1(五) – 2/28(日)；僅於 1/1 月初一次性發放全檔期配量",
      "1/17(日) – 2/18(四)；僅限旗艦體驗館配發，一般智慧館不適用"
    ],
    "answer": 0,
    "explanation": "1月現折橫跨農曆年檔期至 2/18(四)，各門市限量且分兩批次配量（第一批月初、第二批預計 1月底）。"
  },
  {
    "id": 80,
    "category": "現折・BUNNIT・Care+",
    "question": "下列哪一組「1月指定機型單筆現折金額」對照完全正確？",
    "options": [
      "Z Fold8 Ultra / Fold8 折 $3,000｜S26 Ultra 折 $2,500｜Tab S12 Ultra 折 $2,000",
      "Z Fold8 Ultra 折 $3,000｜Z Fold8 折 $2,500｜S26 Ultra 折 $2,000",
      "S26 Ultra 折 $3,000｜S26+ 折 $2,000｜S26 折 $1,500",
      "Tab S12 Ultra 折 $2,500｜Tab S12+ 折 $2,000｜Z Flip8 折 $1,500"
    ],
    "answer": 0,
    "explanation": "1月現折完整階梯：Fold8 Ultra / Fold8 ($3,000) ＞ S26 Ultra ($2,500) ＞ Tab S12 Ultra ($2,000) ＞ Flip8 / S26+ / Tab S12+ ($1,500) ＞ S26 ($1,000)。"
  },
  {
    "id": 81,
    "category": "現折・BUNNIT・Care+",
    "question": "下列哪三款機型的「1月單筆現折金額」剛好皆為「NT$1,500」？",
    "options": [
      "Z Flip8、S26+、Tab S12+",
      "S26+、S26、S26 FE",
      "Z Flip8、Tab S12 Ultra、Tab S12+",
      "S26 Ultra、S26+、Z Flip8"
    ],
    "answer": 0,
    "explanation": "Z Flip8、S26+、Tab S12+ 三款在 1月單筆現折皆為 NT$1,500；S26 為 $1,000，S26 FE 無現折！"
  },
  {
    "id": 82,
    "category": "現折・BUNNIT・Care+",
    "question": "購買下列哪一款手機「無法」享有 1月指定機型單筆現折優惠，也「無法」使用 BUNNIT 自助回收機現折？",
    "options": [
      "Galaxy S26 FE",
      "Galaxy S26",
      "Galaxy Z Flip8",
      "Galaxy S26+"
    ],
    "answer": 0,
    "explanation": "S26 FE 同時不在「1月現折」與「BUNNIT 現折」的適用名單內（兩者皆僅含 S26 Ultra / S26+ / S26 與 Z8 旗艦系列）。"
  },
  {
    "id": 83,
    "category": "現折・BUNNIT・Care+",
    "question": "「BUNNIT 舊機自助回收機台活動」於 2027年1月的活動期間、序號使用期限與最高折抵金額為何？",
    "options": [
      "1/1(五) – 2/18(四)，序號效期至 2/18 23:59 止；最高現折 NT$2,000",
      "1/1(五) – 1/31(日)，序號效期至 1/31 23:59 止；最高現折 NT$3,000",
      "1月已正式下架停辦",
      "1/1(五) – 3/31(三)，序號無使用期限；最高現折 NT$2,000"
    ],
    "answer": 0,
    "explanation": "BUNNIT 於 2027年1月正式回歸並延至 2/18(四)，序號效期至 2/18 23:59 止（逾期失效），恕無法兌換現金。"
  },
  {
    "id": 84,
    "category": "現折・BUNNIT・Care+",
    "question": "使用 BUNNIT 優惠券購買「S26（非+、非Ultra）」與「Z Flip8」時，兩者的折抵金額分別為多少？",
    "options": [
      "S26 折 NT$2,000；Z Flip8 折 NT$1,000",
      "S26 折 NT$1,000；Z Flip8 折 NT$2,000",
      "兩者皆折 NT$2,000",
      "兩者皆折 NT$1,000"
    ],
    "answer": 0,
    "explanation": "超易搞混！BUNNIT 折抵：S26 Ultra / S26+ / S26（不含 FE）及 Z Fold8 Ultra / Z Fold8 皆為 NT$2,000；唯有 Z Flip8 為 NT$1,000！"
  },
  {
    "id": 85,
    "category": "現折・BUNNIT・Care+",
    "question": "顧客拿著 BUNNIT 舊機自助回收優惠券想來微風南山買「Tab S12 Ultra」，請問能折抵多少？",
    "options": [
      "$0（不適用！BUNNIT 僅限 Z8 與 S26 旗艦手機，平板皆不適用）",
      "折抵 $2,000",
      "折抵 $1,000",
      "可折抵 $2,000 但不可與 1月現折併用"
    ],
    "answer": 0,
    "explanation": "BUNNIT 僅限手機指定機型（Fold8U / Fold8 / Flip8 / S26U / S26+ / S26），平板與穿戴皆不適用 BUNNIT！"
  },
  {
    "id": 86,
    "category": "現折・BUNNIT・Care+",
    "question": "2027年1月「Samsung Care+ 全星守護行動裝置保險」投保優惠的適用期間為何？",
    "options": [
      "2027/1/1(五) – 2027/2/28(日)",
      "2027/1/1(五) – 2027/1/31(日)",
      "2027/1/1(五) – 2027/2/18(四)",
      "2027/1/1(五) – 2027/3/31(三)"
    ],
    "answer": 0,
    "explanation": "1月公告之 Samsung Care+ 投保優惠期間為 1/1(五) – 2/28(日)（比現折 2/18 多 10天）。"
  },
  {
    "id": 87,
    "category": "現折・BUNNIT・Care+",
    "question": "投保 Samsung Care+「一次交付型」所享回饋形式與最高金額（Z Fold8 Ultra）分別為何？",
    "options": [
      "悠遊卡加值金回饋；Z Fold8 Ultra 最高享 NT$1,500",
      "購機現金現折；Z Fold8 Ultra 最高享 NT$1,000",
      "保費抵用券；Z Fold8 Ultra 最高享 NT$2,000",
      "悠遊卡加值金回饋；Z Fold8 Ultra 最高享 NT$1,000"
    ],
    "answer": 0,
    "explanation": "1月 Care+ 一次交付型全新升級：回饋形式為「悠遊卡加值金」，Z Fold8 Ultra 享最高 NT$1,500（不再是舊版的 $1,000）！"
  },
  {
    "id": 88,
    "category": "現折・BUNNIT・Care+",
    "question": "下列哪一組 Samsung Care+「一次交付型」悠遊卡加值金回饋金額完全正確？",
    "options": [
      "Fold8 Ultra $1,500｜Fold8 $1,000｜S26 Ultra $800｜Tab S12 Ultra $600",
      "Fold8 Ultra $1,000｜Fold8 $1,000｜S26 Ultra $500｜Tab S12 Ultra $300",
      "Fold8 Ultra $1,500｜Fold8 $1,500｜S26 Ultra $1,000｜Tab S12 Ultra $800",
      "Fold8 Ultra $1,500｜Fold8 $800｜S26 Ultra $600｜Tab S12 Ultra $300"
    ],
    "answer": 0,
    "explanation": "四級高階記法：1500（Fold8U）→ 1000（Fold8）→ 800（S26U）→ 600（Tab S12U），其餘指定手機與 Tab S12+ 統一 $300！"
  },
  {
    "id": 89,
    "category": "現折・BUNNIT・Care+",
    "question": "在 1月 Samsung Care+「一次交付型」回饋中，下列哪一組機型統一享「NT$300」悠遊卡加值金回饋？",
    "options": [
      "Z Flip8、S26+、S26、S26 FE、A57、A37 5G、Tab S12+",
      "Z Flip8、Watch Ultra2、Watch9、Buds4 Pro",
      "A57、A37 5G、A27 5G、A17 5G",
      "Tab S12+、Tab S11、Tab S10 FE+、Tab S10 FE"
    ],
    "answer": 0,
    "explanation": "一次交付型 $300 族群共 7款：Z Flip8、S26+、S26、S26 FE、A57、A37 5G、Tab S12+；注意穿戴裝置（手錶/耳機）在「一次交付型」無回饋！"
  },
  {
    "id": 90,
    "category": "現折・BUNNIT・Care+",
    "question": "投保 Samsung Care+「分期交付型」可享「首2個月保費優惠」的機型共有哪 4款？",
    "options": [
      "Z Fold8 Ultra、Z Fold8、S26 Ultra、Tab S12 Ultra",
      "Z Fold8 Ultra、Z Fold8、Z Flip8、S26 Ultra",
      "Z Fold8 Ultra、S26 Ultra、S26+、Tab S12 Ultra",
      "所有 Z8 系列與 S26 旗艦系列共 6款"
    ],
    "answer": 0,
    "explanation": "極好記！和一次交付型 $600～$1,500 的 4款完全一致：Z Fold8 Ultra、Z Fold8、S26 Ultra、Tab S12 Ultra 享分期交付「首2個月」保費優惠！"
  },
  {
    "id": 91,
    "category": "現折・BUNNIT・Care+",
    "question": "顧客買「Watch Ultra2」或「Buds4 Pro」同時投保 Samsung Care+，請問「一次交付型」與「分期交付型」分別享什麼優惠？",
    "options": [
      "一次交付型無回饋；分期交付型享「首月保費優惠」",
      "一次交付型享 $300 悠遊卡加值金；分期交付型享首月保費優惠",
      "一次交付型享 $100 回饋；分期交付型無優惠",
      "Watch Ultra2 享首2個月優惠，Buds4 Pro 無任何優惠"
    ],
    "answer": 0,
    "explanation": "穿戴裝置（Watch Ultra2 / Watch9 / Buds4 Pro / Buds4）僅列於 Care+「分期交付型（首月保費優惠）」，一次交付型清單不含穿戴！"
  },
  {
    "id": 92,
    "category": "現折・BUNNIT・Care+",
    "question": "顧客投保 Samsung Care+ 遇到核保、保單或理賠相關疑問，門市應提供哪一支客服專線與服務時間？",
    "options": [
      "美商安達產物客服：0800-505-966（週一～週五 09:00–17:30）",
      "三星客服專線：0800-329-999（24小時全年無休）",
      "美商安達產物客服：0800-505-966（週一～週日 09:00–21:00）",
      "請顧客直接撥打神行快遞客服電話查詢"
    ],
    "answer": 0,
    "explanation": "裝置保險專屬客服為「美商安達產物 0800-505-966」，服務時間週一～週五 09:00–17:30。"
  },
  {
    "id": 93,
    "category": "現折・BUNNIT・Care+",
    "question": "關於 Samsung Care+ 優惠生效條件，下列敘述何者正確？",
    "options": [
      "購買指定機型同時投保，且「核保通過並完成信用卡授權」始享優惠",
      "顧客購機當下只要口頭表達投保意願，即可於發票現場直接現折",
      "凡於購機後 90天內回門市補辦投保，皆享同等級悠遊卡加值金回饋",
      "僅限以現金一次繳清全額保費，始符合悠遊卡加值金回饋資格"
    ],
    "answer": 0,
    "explanation": "1月公告明載：購買 Galaxy 指定產品同時投保全星守護行動裝置保險（Care+ / Care+ Lite），須經核保審核通過並完成信用卡授權，依交付方式享回饋或保費優惠。"
  },
  {
    "id": 94,
    "category": "現折・BUNNIT・Care+",
    "question": "顧客購買「A37 5G」同時投保 Samsung Care+，可享有哪些投保優惠？",
    "options": [
      "一次交付型享 NT$300 悠遊卡加值金回饋；分期交付型享首月保費優惠",
      "僅 A57 有優惠，A37 5G 無 Care+ 優惠",
      "一次交付型享 NT$100 回饋；分期交付型享首月保費優惠",
      "一次交付型享 NT$300 回饋；分期交付型享首2個月保費優惠"
    ],
    "answer": 0,
    "explanation": "1月 Care+ 名單包含 A57 與 A37 5G（不含 A27 以下），兩者皆享一次交付 $300 悠遊卡加值金或分期交付首月保費優惠！"
  },
  {
    "id": 95,
    "category": "穿戴加購・Members・贈品",
    "question": "2027年1月「穿戴裝置加價購優惠」分成哪兩個階段？折數分別為何？",
    "options": [
      "1/1(五) – 1/16(六) 享 9折；1/17(日) – 1/31(日) 享 85折",
      "全月 1/1 – 1/31 統一享 9折",
      "1/1 – 1/15 享 85折；1/16 – 1/31 享 9折",
      "1/1 – 1/16 享 95折；1/17 – 1/31 享 85折"
    ],
    "answer": 0,
    "explanation": "1月必記切換日：上半月 1/1–1/16 為 9折，下半月 1/17(日)–1/31(日) 升級為 85折！"
  },
  {
    "id": 96,
    "category": "穿戴加購・Members・贈品",
    "question": "顧客單買一支「Galaxy Watch Ultra2」，想順便用「穿戴加價購優惠」幫太太加購一支「Galaxy Watch9」，請問是否符合 1月加購資格？",
    "options": [
      "不符合！買手機/平板才可加購手錶；買手錶僅可加購耳機或 Fit3",
      "符合！購買任一 Galaxy 手機、平板或手錶皆可互相加購手錶",
      "1/1–1/16 9折期間不可互加，1/17 起 85折期間才開放買錶加購錶",
      "符合，但買 Watch Ultra2 僅能加購同款 Watch Ultra2，不可加 Watch9"
    ],
    "answer": 0,
    "explanation": "加購主機資格表：A 買「手機/平板」可加購手錶；A 買「手機/平板/手錶」可加購耳機與 Fit3。買手錶「不可」加購手錶！"
  },
  {
    "id": 97,
    "category": "穿戴加購・Members・贈品",
    "question": "關於加購之 Galaxy Buds 系列與 Galaxy Fit3 的保固與維修說明，若顧客遺失購買證明時應如何認定保固期？客服專線為何？",
    "options": [
      "自購買日起享 1年保固；若購買證明遺失則以「商品出廠日」為準；三星客服專線 0800-329-999",
      "自購買日起享 2年保固；遺失購買證明即喪失所有保固資格",
      "享 1年保固；遺失發票改以系統開通日再加 30天計；客服 0800-505-966",
      "加購穿戴僅享 6個月保固"
    ],
    "answer": 0,
    "explanation": "1月活動公告第 6 頁明載：加購之 Buds 系列與 Fit3 享 1年保固及維修服務，遺失購買證明將以「商品出廠日」為準，客服專線 0800-329-999。"
  },
  {
    "id": 98,
    "category": "穿戴加購・Members・贈品",
    "question": "下列哪一組「1月 Samsung Members 購機折價（平板類）」金額完全正確？",
    "options": [
      "Tab S12 Ultra / S12+ 折 $2,500｜Tab S11 / S10 FE+ / S10 FE 折 $2,000｜Tab S10 Lite 折 $1,000",
      "Tab S12 Ultra 折 $3,000｜Tab S12+ 折 $2,500｜Tab S11 折 $2,000",
      "Tab S12 Ultra / S12+ 折 $2,000｜Tab S10 FE+ / FE 折 $1,500｜Tab S10 Lite 折 $1,000",
      "Tab S12 Ultra / S12+ 折 $2,500｜Tab S11 折 $1,500｜Tab A11+ 折 $1,000"
    ],
    "answer": 0,
    "explanation": "1月 Members 平板折價三階：$2,500（S12U/S12+）→ $2,000（S11/S10 FE+/FE）→ $1,000（S10 Lite）；Tab A11+ 不在 Members 名單內。"
  },
  {
    "id": 99,
    "category": "穿戴加購・Members・贈品",
    "question": "下列哪一組「1月 Samsung Members 購機折價（穿戴類）」金額完全正確？",
    "options": [
      "Watch Ultra2 $4,000｜Watch9 $3,000｜Fit3 & Buds4 Pro $1,000｜Buds4 $800｜Buds3 FE $500",
      "Watch Ultra2 $5,000｜Watch9 $3,500｜Buds4 Pro $1,200｜Buds4 $800｜Buds3 FE $500",
      "Watch Ultra2 $4,000｜Watch9 $2,500｜Fit3 $500｜Buds4 Pro $1,000｜Buds4 $500",
      "Watch Ultra2 $3,000｜Watch9 $2,000｜Buds4 Pro $1,000｜Buds4 $800｜Buds3 FE $500"
    ],
    "answer": 0,
    "explanation": "Watch Ultra2 折 $4,000、Watch9 折 $3,000、Fit3 與 Buds4 Pro 折 $1,000、Buds4 折 $800、Buds3 FE 折 $500。"
  },
  {
    "id": 100,
    "category": "穿戴加購・Members・贈品",
    "question": "關於 Samsung Members 購機折價券的使用提醒，若當月有多台主機「合促案併一券」時，店員推薦銷售應留意什麼？",
    "options": [
      "一券僅可擇一優惠使用，不可同時套用多台主機，領取資格亦依活動限定指定機型用戶",
      "同一張券可無限次重複刷取折抵整筆訂單所有主機",
      "不限品牌手機下載 Members APP 皆可領取所有折價序號",
      "序號有效期限皆統一延長至年底 12/31"
    ],
    "answer": 0,
    "explanation": "1月公告第 8 頁提醒：平板與穿戴活動序號限定三星指定機型用戶領取，且可能因案型不同有多台主機合促案併一券狀況，僅可擇一優惠使用。"
  },
  {
    "id": 101,
    "category": "穿戴加購・Members・贈品",
    "question": "2027年1月起，「買就送 6個月免費 Google AI Pro（含 5TB 雲端儲存空間）」活動至 8/1(日) 止，除了 Z8 折疊全系列外，本月還包含哪一款 S 系列機型？",
    "options": [
      "Galaxy S26 FE",
      "Galaxy S26 Ultra",
      "Galaxy S26+",
      "Galaxy A57 5G"
    ],
    "answer": 0,
    "explanation": "1月活動第 7 項明確列出適用機型：Galaxy Z Fold8 Ultra｜Z Fold8｜Z Flip8｜Galaxy S26 FE（期間 1/1–8/1）！"
  },
  {
    "id": 102,
    "category": "穿戴加購・Members・贈品",
    "question": "1/1–1/31 購買「Tab S12 Ultra｜S12+」享有的專業軟體 APP 優惠體驗共有哪 3項及免費月數？",
    "options": [
      "Photoshop Photo Editor（4個月）、Notability（6個月）、Google AI Pro（6個月）",
      "Photoshop（6個月）、Goodnotes（12個月）、Google AI Pro（3個月）",
      "Lightroom（6個月）、Notability（4個月）、YouTube Premium（4個月）",
      "Photoshop（3個月）、Clip Studio（6個月）、Google AI Pro（12個月）"
    ],
    "answer": 0,
    "explanation": "口訣「P4、N6、G6」：Photoshop Photo Editor 免費 4個月、Notability 免費 6個月、Google AI Pro 免費 6個月！"
  },
  {
    "id": 103,
    "category": "穿戴加購・Members・贈品",
    "question": "購買 Galaxy 平板「送多角度書本式保護套」在 2027 Q1 分為兩段活動期間，下列起迄日與對應機型何者完全正確？",
    "options": [
      "1/1–3/31：Tab S12 Ultra / S12+；1/18–3/31：Tab S11 / S10 FE+ / S10 FE / S10 Lite",
      "1/1–3/31：全系列 Tab S12 / S11 / S10；1/18–3/31：Tab A11+",
      "1/1–1/31：Tab S12 Ultra / S12+；2/1–3/31：Tab S11 / S10 系列",
      "1/1–2/18：Tab S12 Ultra / S12+；2/19–3/31：Tab S10 系列"
    ],
    "answer": 0,
    "explanation": "切記 1/18(一) 這個關鍵日！Tab S12U/S12+ 從 1/1 起就送；Tab S11 / S10 FE+ / S10 FE / S10 Lite 須等到 1/18 起才開送（皆至 3/31，送完為止；不含 Tab A11+）。"
  },
  {
    "id": 104,
    "category": "穿戴加購・Members・贈品",
    "question": "購買「Galaxy Watch Ultra2」或「Watch9」享有運動紀錄 APP「Strava」免費使用幾天？最晚須於何時前開通？",
    "options": [
      "免費 60天；須於 2027/7/31 前開通",
      "免費 90天；須於 2027/3/31 前開通",
      "免費 30天；須於 2027/1/31 前開通",
      "免費 60天；須於 2027/8/1 前開通"
    ],
    "answer": 0,
    "explanation": "1月活動第 10 項：購買 Watch Ultra2 & Watch9，於 2027/7/31(六) 前開通即可享 Strava APP 免費使用 60天。"
  },
  {
    "id": 105,
    "category": "穿戴加購・Members・贈品",
    "question": "顧客於 1/16 買手機並以「9折」加購 Buds4 Pro，隔天 1/17 發現加購改為「85折」，詢問原本 1/1–1/16 期間的規則，下列說明何者正確？",
    "options": [
      "1月加購本分 1/1–1/16（9折）與 1/17–1/31（85折），依結帳日適用",
      "1/1–1/16 期間購買之加購穿戴，1/17 起憑發票自動退差價 5% 現金",
      "1/17 起 85折僅限單購穿戴裝置，搭配主機加價購全月仍維持 9折",
      "1/17 起加購 85折僅限 Watch 系列手錶，Buds 耳機系列維持 9折"
    ],
    "answer": 0,
    "explanation": "1月穿戴加購針對手錶、耳機與 Fit3 同步分兩段：1/1–1/16 享 9折、1/17–1/31 享 85折，依結帳日期對應適用。"
  },
  {
    "id": 106,
    "category": "穿戴加購・Members・贈品",
    "question": "顧客 1/10 在門市買「Tab A11+」，問是否能領取「多角度書本式保護套」或使用「Samsung Members 折價」？",
    "options": [
      "兩者皆不符合！Tab A11+ 僅符合「2027 教育優惠 9折」與「星讚禮」等適用活動",
      "1/18 起可領多角度書本式保護套，但無 Members 折價",
      "可享 Members 折 $1,000，並送保護套",
      "Tab A11+ 連教育優惠 9折也不適用"
    ],
    "answer": 0,
    "explanation": "Tab A11+ 不在多角度保護套名單（僅 S12/S11/S10 FE+/FE/Lite）也不在 Members 名單內；但列在 2027 Q1 教育優惠 9折平板清單中！"
  },
  {
    "id": 107,
    "category": "穿戴加購・Members・贈品",
    "question": "下列哪一款耳機「不在」1月穿戴加價購與 Samsung Members 名單中，但「有列在」2027 Q1 教育優惠 7折名單內？",
    "options": [
      "Galaxy Buds3 Pro 與 Buds3",
      "Galaxy Buds4 Pro 與 Buds4",
      "Galaxy Buds3 FE",
      "Galaxy Fit3"
    ],
    "answer": 0,
    "explanation": "1月加價購與 Members 耳機僅列 Buds4 Pro / Buds4 / Buds3 FE；而 2027 Q1 教育優惠 7折耳機清單仍包含 Buds3 Pro 與 Buds3。"
  },
  {
    "id": 108,
    "category": "穿戴加購・Members・贈品",
    "question": "若顧客在 1/20（85折期間）買「A17 5G」入門手機，是否符合「穿戴加價購 85折」的主機資格？",
    "options": [
      "符合！1月穿戴加購主機為「Galaxy 全系列手機／平板」，不限旗艦機型",
      "不符合，僅限 Z8 與 S26 旗艦系列才可加購",
      "A 系列僅能加購耳機與 Fit3，不可加購手錶",
      "A 系列加購僅享 9折，不適用 85折"
    ],
    "answer": 0,
    "explanation": "1月加價購表載明購買「Galaxy 全系列手機 / 平板」皆可加購手錶、耳機與 Fit3（買手錶則可加購耳機與 Fit3），A 系列同樣適用！"
  },
  {
    "id": 109,
    "category": "教育優惠與星讚禮",
    "question": "「2027 Q1 Galaxy 教育優惠活動」的 10位字元優惠序號，今年起平板、手錶、耳機開頭格式分別改為什麼？",
    "options": [
      "平板 T27、手錶 W27、耳機 E27（三種序號不可交替使用）",
      "平板 T26、手錶 W26、耳機 E26（可互相交替使用）",
      "平板 E27、手錶 T27、耳機 W27",
      "全品項統一為 G27 開頭"
    ],
    "answer": 0,
    "explanation": "跨入 2027 年序號前綴更新為：平板 T27、手錶 W27、耳機 E27（共 10位英數字元），各自對應產品別不可交替使用！"
  },
  {
    "id": 110,
    "category": "教育優惠與星讚禮",
    "question": "關於 2027 Galaxy 教育優惠的適用對象與折數，下列何者完全正確？",
    "options": [
      "台灣公私立國小～大專學生（.edu.tw）與教職員；平板 9折、手錶 8折、手環/耳機 7折",
      "僅限台灣大專院校在學學生（不含國中小與教職員）；平板 9折、手錶 85折、耳機 75折",
      "含補習班與語言學校學員皆適用；平板、手錶、手環與耳機全品項統一享 85折",
      "台灣公私立各級學校學生與教職員；手機與平板皆 9折、手錶 8折、耳機 7折"
    ],
    "answer": 0,
    "explanation": "適用對象涵蓋台灣公私立國小／國中／高中／大專院校學生（須教育部 .edu.tw 信箱）與教職員；折數為平板 9折、手錶 8折、手環與耳機 7折（手機不適用）。"
  },
  {
    "id": 111,
    "category": "教育優惠與星讚禮",
    "question": "2027 Galaxy 教育優惠每人每項商品最多可領取幾筆序號？再購時有何限制？序號效期到何時？",
    "options": [
      "每品項最多 2筆（每筆 1台，再購資料須一致）；效期至當月最後一日 23:59",
      "每品項僅限 1筆（每筆最多可購 2台）；效期自領取日起算滿 30天為止",
      "每品項不限領取次數與購買台數；序號於 2027 全年度 12/31 前皆有效",
      "每品項最多 2筆且可轉贈親友使用；效期延長至領取次月 15日 23:59"
    ],
    "answer": 0,
    "explanation": "每個 .edu.tw 信箱各品項可分次領取、每項商品最多 2筆（再購資料須與首次一致）、每筆限購 1台且不得轉讓，效期至領取當月最後一日 23:59 止。"
  },
  {
    "id": 112,
    "category": "教育優惠與星讚禮",
    "question": "門市銷售 2027 Q1 教育優惠商品後，須於「幾天內」上傳憑證至線上表單？檔名格式與單卷限制為何？",
    "options": [
      "銷售後 7日內上傳；單筆問卷限 1筆序號；檔名「門市名稱_使用序號」",
      "銷售後 14日內上傳；單筆問卷可合併同顧客多筆序號；檔名不限格式",
      "當月月底前統一彙整上傳即可；單筆限 1筆；檔名「日期_顧客姓名」",
      "須於銷售當日 23:59 前完成上傳；檔名須為「發票號碼_序號」"
    ],
    "answer": 0,
    "explanation": "2027 Q1 教育優惠認列鐵則：銷售後「7日內」上傳表單（surveycake.com/s/ZvqqK），單筆問卷僅限傳 1筆序號，檔名須為「門市名稱_使用序號」（例：微風南山_T2701ABC12）。"
  },
  {
    "id": 113,
    "category": "教育優惠與星讚禮",
    "question": "審核教育優惠憑證時，門市人員必須比對證件與領取序號信件的哪三項資訊一致？若該校原先即無實體學生證／教職員證怎麼辦？",
    "options": [
      "須比對姓名/學校/學號一致（信件截圖亦須露出），無實體證件須附正本佐證，禁翻拍影本",
      "僅須比對姓名一致即可（信件可只截序號區），無實體證件可用學生證影本或翻拍代替",
      "須比對身分證字號、手機號碼與生日三者一致，該校若無實體學生證即無法享有教育優惠",
      "只要顧客手機開啟 .edu.tw 序號信件即可結帳，無須核對或上傳任何在校身分證件"
    ],
    "answer": 0,
    "explanation": "2027 Q1 教育優惠憑證規定（附圖兩大常見退件案例：① 學號不一致；② 序號信件截圖未滑到頂端、未露出姓名/學校/學號）！所有憑證僅接受正本，無實體證件須附繳費單、在學/在職證明或學校系統登入畫面，嚴禁合成、翻拍、影本或掃描。"
  },
  {
    "id": 114,
    "category": "教育優惠與星讚禮",
    "question": "2027 Q1 教育優惠公告中，遇哪兩種特殊申請狀況時，必須「提前聯繫 Shop Team 窗口確認同意並同步替代資訊」才可核銷？",
    "options": [
      "（1）申請者姓名總計超過 20個字元致無法申請；（2）因特殊字須以其他字形申請",
      "（1）顧客忘記攜帶實體學生證；（2）序號已過當月月底失效",
      "（1）外校教職員跨區消費；（2）單次購買 2台以上平板",
      "（1）顧客無 .edu.tw 信箱改用 Gmail；（2）欲與 Members 併用"
    ],
    "answer": 0,
    "explanation": "2027 Q1 紅字新增條款：姓名逾 20字元或特殊字須以其他字形申請，務必事前通報 Shop Team 窗口同意並同步替代資訊，未提前申請一律無法認列及補件！"
  },
  {
    "id": 115,
    "category": "教育優惠與星讚禮",
    "question": "關於 2027年「星讚禮」的 4種會級卡別對應折抵面額，下列哪一項配對完全正確？",
    "options": [
      "新星（入會$300/生日$300）、銀星（入會$300/生日$500/升級$500）、金星（入會$300/生日$1,000/升級$1,000）、好友卡（僅期間限定禮遇）",
      "新星（入會$300/生日$500）、銀星（入會$500/生日$800/升級$500）、金星（入會$1,000/生日$1,500/升級$1,000）",
      "好友卡享入會禮 $100、新星享升級禮 $300、銀星享生日禮 $500、金星享生日禮 $1,000",
      "新星與銀星無入會禮，僅金星卡享入會禮 $300 與生日禮 $1,000"
    ],
    "answer": 0,
    "explanation": "新星/銀星/金星三卡入會禮皆為 $300；生日禮依序為 $300 / $500 / $1,000；升級禮為銀星 $500、金星 $1,000；好友卡無入會/生日禮，僅享期間限定禮遇。"
  },
  {
    "id": 116,
    "category": "教育優惠與星讚禮",
    "question": "顧客完成台灣三星 LINE 官方帳號與三星帳號綁定後，什麼情況下會被系統判定為「三星好友卡」？其首次領取「入會禮」的時機為何？",
    "options": [
      "2018年至今無登錄送資料者為好友卡；於「初次升等」領入會禮（限 1次）",
      "近 1年內無智慧館消費紀錄即為好友卡；綁定完成當下即領 $100 入會禮",
      "首次於智慧館購買手機者皆為好友卡；好友卡升等後仍無法領取入會禮",
      "僅購買穿戴裝置者判定為好友卡；每年續綁定皆可重複領取 1次入會禮"
    ],
    "answer": 0,
    "explanation": "星讚禮判定規則：2018年至今無登錄送資料者為「三星好友卡」，無法享入會/生日禮，待初次升等時才領取入會禮（入會禮終身限領 1次）。"
  },
  {
    "id": 117,
    "category": "教育優惠與星讚禮",
    "question": "使用星讚禮折價序號結帳後，若消費者辦理「退貨」或「換貨（含 DAP）」，門市的正確處理原則為何？",
    "options": [
      "退貨僅退實付不補發；換貨（含 DAP）採手動折扣備註序號並回報窗口「依庭」",
      "退貨須退原價現金並補發一張新序號；換貨（含 DAP）無須通知任何窗口",
      "無論退貨或換貨，皆須由顧客重新在 LINE 對話框申請補發全新折價序號",
      "退貨不補發序號；換貨（含 DAP）由系統自動移轉原序號，無須手動折扣或回報"
    ],
    "answer": 0,
    "explanation": "星讚禮售後規範：退貨僅退實付金額、不另補發序號；辦理換貨（含 DAP）須採手動折扣並註記「LINE@序號＋序號」，並務必回報窗口「依庭」，以免影響活動補助！"
  },
  {
    "id": 118,
    "category": "教育優惠與星讚禮",
    "question": "下列哪一組商品類別「全部」在 2027年「星讚禮」的適用範圍內？",
    "options": [
      "手機、平板、穿戴裝置、電腦螢幕及顯示器、The Freestyle、原廠配件",
      "僅限旗艦手機與旗艦平板，不含穿戴與配件",
      "手機、平板、副廠保護貼、第三方行動電源",
      "手機、平板、穿戴裝置，不含 The Freestyle 與原廠配件"
    ],
    "answer": 0,
    "explanation": "星讚禮適用範圍極廣（1/1–12/31）：Galaxy 手機、平板、穿戴裝置、原廠配件、The Freestyle、電腦螢幕及顯示器皆適用！"
  },
  {
    "id": 119,
    "category": "教育優惠與星讚禮",
    "question": "關於星讚禮「升級禮」的發放條件，下列敘述何者正確？",
    "options": [
      "由好友卡/新星卡升至銀星卡，或由好友卡/新星卡/銀星卡升至金星卡，系統自動推播升級禮",
      "須由顧客自行於官網填寫升級申請表單審核 14天後發放",
      "僅限從銀星卡升至金星卡才有升級禮，升銀星卡沒有",
      "升級禮不可與生日禮在同一筆訂單併用"
    ],
    "answer": 0,
    "explanation": "符合升級至銀星卡（$500）或金星卡（$1,000）等級者，系統將自動於 LINE 推播升級禮，且可與入會禮、生日禮併用。"
  },
  {
    "id": 120,
    "category": "教育優惠與星讚禮",
    "question": "顧客在申請 2027 Galaxy 教育優惠序號時遇到系統問題，門市應提供哪一支客服專線與服務時間？",
    "options": [
      "三星客服中心：0800-32-9999（週一至週日 24小時服務）",
      "美商安達產物：0800-505-966（週一至週五 09:00–17:30）",
      "寬宏售票客服專線（週一至週五 10:00–18:00）",
      "教育部資訊服務專線"
    ],
    "answer": 0,
    "explanation": "2027 Q1 教育優惠注意事項第 12 點：領取序號相關問題可聯繫三星客服中心 0800-32-9999，週一至週日 24小時服務。"
  },
  {
    "id": 121,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "2027年1月 SES 星級禮遇「指定舊機換購加碼」強勢回歸！購買下列哪 4類機型且持「N-1~N-4」指定舊機時，可享最高「$2,000」加碼？",
    "options": [
      "Z Fold8 Ultra、Z Fold8、S26 系列（不含 FE）、Tab S12 Ultra",
      "Z Fold8 Ultra、Z Fold8、Z Flip8、S26 全系列（含 FE）",
      "S26 Ultra、Tab S12 Ultra、Tab S12+、Watch Ultra2",
      "Z Fold8 Ultra、S26 Ultra、Watch Ultra2、Watch9"
    ],
    "answer": 0,
    "explanation": "1月舊換新 N-1~N-4 加碼 $2,000 僅 4組：Z Fold8 Ultra、Z Fold8、S26 系列（不含 FE）、Tab S12 Ultra！其餘其他機型加碼為 $1,000。"
  },
  {
    "id": 122,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "在 1月 SES 星級禮遇舊換新加碼表中，購買下列哪一組機型無論持 N-1~N-4 或其他指定舊機，加碼金額皆為「$1,000」？",
    "options": [
      "Z Flip8、Watch Ultra2、Watch9 系列、Tab S12+",
      "Z Flip8、S26 FE、Tab S12+、Tab S11",
      "Watch Ultra2、Watch9 系列、Buds4 Pro",
      "Tab S12+、Tab S11、Tab S10 FE+、Tab S10 FE"
    ],
    "answer": 0,
    "explanation": "1月加碼 $1,000 族群：Z Flip8、Watch Ultra2、Watch9 系列、Tab S12+（無論 N-1~N-4 或其他指定舊機皆 $1,000）。"
  },
  {
    "id": 123,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "在 1月 SES 星級禮遇舊換新加碼表中，購買下列哪一組新機「完全沒有」舊換新加碼優惠（標示 X）？",
    "options": [
      "S26 FE、Tab S11、Tab S10 FE+、Tab S10 FE、Tab S10 Lite",
      "Z Flip8、Tab S12+、Watch9",
      "S26、S26 FE、Tab S12+",
      "Tab S12 Ultra、Tab S11、Tab S10 Lite"
    ],
    "answer": 0,
    "explanation": "星級禮遇表下方 4列全部標示 X 無舊換新加碼：S26 FE、Tab S11、Tab S10 FE+ / FE、Tab S10 Lite（但仍可辦理舊機殘值折抵）。"
  },
  {
    "id": 124,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "2027年1月星級禮遇的可換購舊機清單，紅字公告「新加入」了哪一個手機品牌？",
    "options": [
      "OPPO 手機",
      "小米手機",
      "Sony 手機",
      "Nothing 手機"
    ],
    "answer": 0,
    "explanation": "1月星級禮遇首頁紅字公告：「1月可換購機型清單加入 OPPO 手機」（可回收型號依附件列表為準）。"
  },
  {
    "id": 125,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "1月購買 S26 旗艦系列參加「指定舊機換購」的最低世代門檻為何？",
    "options": [
      "限 S10/N10（S9/Note9前不可）、Ax2、Tab S4、Watch5 之後機種",
      "限 S20/N20、Ax4、Tab S7、Watch6 之後機種才符合換購資格",
      "不限年份與世代，只要可正常開機之三星舊機皆適用換購加碼",
      "限 S8/N8 之後機種，且所有他牌旗艦手機亦一體適用指定加碼"
    ],
    "answer": 0,
    "explanation": "1月星級禮遇紅字明定：S26 指定舊機換購限 S10/N10 以後（即 S9/Note9 之前機型不能換購）、Ax2、Tab S4、Watch5 之後機種。"
  },
  {
    "id": 126,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "關於 1月星級禮遇「指定舊用戶加碼」可接受的舊裝置類別限制，下列敘述何者正確？",
    "options": [
      "手機/平板限三星手機與平板（N-1~N-4 除外）；穿戴限三星手機、平板與手錶",
      "手機/平板可持三星手錶或耳機換購享 $2,000 加碼；非三星手機亦適用",
      "買手機/平板時拿 iPhone 或 1月新增的 OPPO 換購皆可享三星舊用戶加碼",
      "買穿戴裝置僅能持三星舊手錶換購，持三星舊手機或舊平板皆不適用"
    ],
    "answer": 0,
    "explanation": "紅字注意事項必背：① 手機/平板指定舊用戶限持三星手機與平板（穿戴除 N-1~N-4 外或非三星品牌不適用）；② 穿戴指定舊用戶限持三星手機、平板與手錶（非三星品牌不適用）。"
  },
  {
    "id": 127,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "顧客拿了一台「不在當月可回收清單內」的他牌手機來辦舊換新，門市人員正確的做法為何？",
    "options": [
      "皆不回收且禁以相似型號回件；可改引導參加「廢棄裝置回收 $100」",
      "於舊換新系統中挑選外觀最接近的相似型號幫顧客代為送件回收",
      "由門市自行評估殘值給予 $500 現金折抵，無須登錄舊換新系統",
      "收回舊機但不登錄舊換新系統，直接給予當月 $1,000 換購加碼"
    ],
    "answer": 0,
    "explanation": "星級禮遇嚴禁以相似型號回件（非清單內他牌皆不回收亦無回收價）；但 1月起可貼心引導顧客改辦「2027 Q1 廢棄裝置回收（不限品牌）」領 $100 序號！"
  },
  {
    "id": 128,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "參加星級禮遇「老客戶專案回收價」必須同時符合哪三個條件？",
    "options": [
      "（1）指定舊機原於三星智慧館購買；（2）已完成延長保固登錄且審核成功；（3）於延長保固到期日 14天(含)前換購任一新機",
      "（1）任一通路購買之三星手機；（2）持有滿 1年；（3）於保固到期前 30天內換購",
      "（1）三星智慧館購買；（2）曾投保 Care+；（3）僅限換購同系列旗艦機",
      "（1）具金星卡資格；（2）延保到期後 14天內皆可補辦"
    ],
    "answer": 0,
    "explanation": "老客戶專案三要件缺一不可：智慧館購機＋延長保固登錄審核成功＋延保到期日 14天(含)前換購任一新機。"
  },
  {
    "id": 129,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "若門市辦理舊換新遇特殊原因無法於「銷貨當日」完成系統登錄，應如何補救？若未依實際機況折抵或未讓消費者親簽會面臨什麼後果？",
    "options": [
      "須回填「銷貨異常表單」於當月月底提供業務；若經查核與事實不符將「取消整季補助」",
      "隔週再補登即可無須填報異常表單；查核不符僅扣單筆手續費 $100",
      "可請門市人員代簽消費者姓名；異常表單跨月再交即可",
      "可等下個月併單補登錄"
    ],
    "answer": 0,
    "explanation": "星級禮遇操作紅線：須依實際機況折抵並由消費者親自簽名，查核不符將取消「整季補助」；特殊無法當日登錄須回填「銷貨異常表單」於當月月底交業務！"
  },
  {
    "id": 130,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "「2027 Q1 SES 廢棄裝置回收購機優惠」接受哪些品牌與裝置？完成登錄後多久透過何種方式發送 $100 序號？",
    "options": [
      "不限品牌廢棄手機/平板/穿戴；登錄約 5分鐘後 Email 寄送 $100 序號",
      "僅限三星品牌廢棄手機與平板；登錄後 3個工作日以簡訊發送 $100 序號",
      "不限品牌手機、平板與筆電；完成回收當場發放紙本 $100 現金抵用券",
      "僅限可正常開機之廢棄手機；完成登錄約 24小時後透過 LINE 官方帳號發送"
    ],
    "answer": 0,
    "explanation": "2027 Q1 廢棄裝置回收不限品牌（手機/平板/穿戴），完成登錄約 5分鐘即以 Email 寄送 $100 優惠序號，每台舊機限領 1筆，遺失恕不補發。"
  },
  {
    "id": 131,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "辦理「2027 Q1 廢棄裝置回收」時，若顧客帶來的廢棄手機已「無法開機」不能手動清除資料，應依規範如何處理？回收後能否反悔取回？",
    "options": [
      "無法開機之裝置須「破壞傳輸孔」避免資料外洩；且同意回收後「不得要求返還」",
      "無法開機之裝置直接拒收，無法參加活動",
      "可直接收回並保留 7天供顧客隨時反悔取回",
      "須由門市先免費充電維修至能開機再清除"
    ],
    "answer": 0,
    "explanation": "回收須知 4 點：保證合法所有、取回 SIM/記憶卡/配件/保護貼、清除資料還原原廠（無法開機須破壞傳輸孔）、同意回收後不得要求返還！"
  },
  {
    "id": 132,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "顧客一次拿了 3支廢棄舊手機參加「廢棄裝置回收」共取得 3組 $100 序號，若他只買 1支「S26 Ultra」，請問這筆訂單最多能使用幾組 $100 序號？",
    "options": [
      "僅限使用 1組（每筆訂單每台主機限使用一個 $100 優惠序號）",
      "3組皆可疊加共折 $300",
      "最多可使用 2組共折 $200",
      "若同時加購耳機，可主機用 1組、被加購耳機再用 1組"
    ],
    "answer": 0,
    "explanation": "廢棄裝置注意事項：每台舊機可領 1筆序號，但消費時「每筆訂單每台主機限使用 1個」序號，且被加購商品不得使用！"
  },
  {
    "id": 133,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "門市人員在登錄「2027 Q1 廢棄裝置回收」時不慎輸入錯誤資料，應該如何處理？刪除後原序號還能重發嗎？",
    "options": [
      "無刪除取消功能，須 Email 請窗口刪除；刪除後序號即作廢不補發",
      "可直接於門市專區點選「取消重填」，系統將自動補發一組新序號",
      "直接以相同顧客資料再重複登錄一次即可覆蓋舊資料並沿用原序號",
      "無須聯繫窗口，系統將於次日凌晨自動清除未核銷之錯誤登錄紀錄"
    ],
    "answer": 0,
    "explanation": "務必謹慎輸入！廢棄裝置登錄無刪除/取消功能，有誤須 Email 通知窗口（sophiaa.kuo@partner.samsung.com 或 yiting.ye@cheil.com.tw）刪除，且刪除後序號作廢不再補發！"
  },
  {
    "id": 134,
    "category": "星級禮遇｜舊換新與廢棄回收",
    "question": "辦理一般舊換新或廢棄裝置回收前，關於舊機內的資料、SIM 卡、記憶卡、配件與保護貼，下列規定何者正確？",
    "options": [
      "須自行備份清除還原並取回 SIM/記憶卡/配件/保護貼，未取回視同放棄",
      "門市人員須代為拆除並妥善保管顧客舊機 SIM 卡與保護貼滿 30天",
      "主辦單位於舊機回收後，仍負有 14天內免費協助還原舊機資料之責",
      "為保護螢幕避免運送刮傷，保護貼與保護殼須隨舊機一併回收不可撕除"
    ],
    "answer": 0,
    "explanation": "回收前務必提醒顧客確認資料已備份清除還原，並將 SIM 卡、記憶卡、配件及保護貼全部取回，未取回視同放棄所有權。"
  },
  {
    "id": 135,
    "category": "門市體驗與LINE收尾",
    "question": "「跨系統 LINE 資料移轉服務」的申請截止時間與活動網站關閉時間分別為何？",
    "options": [
      "申請截止 2026/12/31(四) 23:59；活動網站於 2027/1/1 00:00 關閉，逾期不再受理",
      "申請截止 2027/1/8 23:59；活動網站於 2027/1/10 關閉",
      "申請截止 2027/1/31 23:59；2/1 關閉",
      "持續受理至 2027/3/31 止"
    ],
    "answer": 0,
    "explanation": "重要公告 202612015：跨系統 LINE 移轉於 2026/12/31 23:59 停止受理申請，2027/1/1 00:00 關閉申請網站！2027年1月購機已無此免費線上轉移申請。"
  },
  {
    "id": 136,
    "category": "門市體驗與LINE收尾",
    "question": "跨系統 LINE 資料移轉停止受理前，原適用機型除了 Z Fold8 Ultra / Fold8 / Flip8 與 S26 旗艦系列（S26 / S26+ / S26 Ultra）外，還包含哪一款機型？",
    "options": [
      "Galaxy S25 Edge",
      "Galaxy S26 FE",
      "Galaxy A57 5G",
      "Galaxy Tab S12 Ultra"
    ],
    "answer": 0,
    "explanation": "原適用機型為 Z Fold8 Ultra｜Fold8｜Flip8、S26｜S26+｜S26 Ultra、以及 S25 Edge（不含 S26 FE 與 A 系列）。"
  },
  {
    "id": 137,
    "category": "門市體驗與LINE收尾",
    "question": "已於 2026/12/31 前取得跨系統 LINE 移轉預約序號的顧客，完成時段預約後，第三方轉機公司會於多久內聯繫？關於服務免責與客服專線何者正確？",
    "options": [
      "24小時內聯繫；由第三方提供、三星不負賠償責任；客服週一～五 09:00–18:00",
      "72小時內聯繫；由台灣三星負全額資料遺失賠償責任；客服 24小時服務",
      "預約後由門市店員現場直接操作轉移，無須第三方轉機公司聯繫",
      "48小時內聯繫；每組預約序號可轉贈親友使用，最多可使用 2次"
    ],
    "answer": 0,
    "explanation": "序號限本人使用 1次、不得販售；預約後第三方公司 24小時內聯繫，台灣三星不就轉移產生之損失負賠償責任。"
  },
  {
    "id": 138,
    "category": "門市體驗與LINE收尾",
    "question": "依據《瑪奇 Mobile》平板體驗桌牌陳列說明，各店何時前會收到桌牌？應擺放於展示區哪一個指定位置？",
    "options": [
      "1/3 前收到桌牌；擺放於「Tab S12+ 展示機左後方」",
      "1/10 前收到桌牌；擺放於「Tab S12 Ultra 展示機右前方」",
      "1/1 前收到桌牌；擺放於「櫃檯結帳區正中央」",
      "1/3 前收到桌牌；擺放於「Tab S11 展示機正前方」"
    ],
    "answer": 0,
    "explanation": "《瑪奇 Mobile》陳列規範：1/3 前收到平板體驗桌牌，指定擺放於「Tab S12+ 展示機左後方」。"
  },
  {
    "id": 139,
    "category": "門市體驗與LINE收尾",
    "question": "引導顧客於店內使用 Tab S12 旗艦系列參加《瑪奇 Mobile》體驗活動（任務一）時，應點選哪一項功能並輸入哪一段指定文字指令？",
    "options": [
      "點側邊面板「創意工作室」，輸入「在夜晚的森林裡野餐，旁邊有一堆營火」並分享",
      "點選「繪圖智慧助理」，輸入「在白天的海邊露營，旁邊有帳篷」並截圖",
      "點選「生成式相片編輯」，輸入「瑪奇 Mobile 變身冒險家」並存檔",
      "點選桌面「瑪奇 Mobile」體驗程式試玩 10分鐘並拍照上傳社群即可"
    ],
    "answer": 0,
    "explanation": "任務一完整流程：相機自拍 → 側邊面板點「創意工作室」→ 挑選藝術風格匯入照片 → 輸入指令「在夜晚的森林裡野餐，旁邊有一堆營火」→ 生成並快速分享照片！"
  },
  {
    "id": 140,
    "category": "門市體驗與LINE收尾",
    "question": "關於《瑪奇 Mobile》體驗活動的虛寶序號領取方式、限領規定與 QR code 紙牌管理，下列何者正確？",
    "options": [
      "掃 QR 問答填手機收 SMS（每人 1組 1次）；QR 紙牌不可陳列，完成任務再拿出",
      "QR code 紙牌須固定張貼於 Tab S12+ 桌牌正面，供所有路過民眾自由掃描",
      "由門市人員現場抄寫虛寶序號於紙條發放，每位體驗玩家最多可領 3組",
      "須購買 Tab S12+ 或 S12 Ultra 並憑當日購買發票，才可掃 QR code 領序號"
    ],
    "answer": 0,
    "explanation": "完成任務一後再拿出未陳列的 QR code 紙牌 → 掃描互動問答填手機由系統發送 SMS 虛寶序號（內含頂級時裝票券×5、頂級寵物票券×5、重生石×1、30萬金幣），每位玩家限領 1組、限用 1次、送完為止！"
  },
  {
    "id": 141,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26 Ultra (16+1TB) 的建議售價為多少？",
    "options": [
      "$67,900",
      "$65,900",
      "$69,900",
      "$63,900"
    ],
    "answer": 0,
    "explanation": "Galaxy S26 Ultra (16+1TB) 建議售價為 $67,900。"
  },
  {
    "id": 142,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26 Ultra (12+512G) 的建議售價為多少？",
    "options": [
      "$55,900",
      "$53,900",
      "$57,900",
      "$49,900"
    ],
    "answer": 0,
    "explanation": "Galaxy S26 Ultra (12+512G) 建議售價為 $55,900。"
  },
  {
    "id": 143,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26 Ultra (12+256G) 的建議售價為多少？",
    "options": [
      "$49,900",
      "$47,900",
      "$51,900",
      "$48,900"
    ],
    "answer": 0,
    "explanation": "Galaxy S26 Ultra (12+256G) 建議售價為 $49,900。"
  },
  {
    "id": 144,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26+ (12+512G) 的建議售價為多少？",
    "options": [
      "$48,900",
      "$46,900",
      "$49,900",
      "$42,900"
    ],
    "answer": 0,
    "explanation": "Galaxy S26+ (12+512G) 建議售價為 $48,900。"
  },
  {
    "id": 145,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26+ (12+256G) 的建議售價為多少？",
    "options": [
      "$42,900",
      "$40,900",
      "$44,900",
      "$39,900"
    ],
    "answer": 0,
    "explanation": "Galaxy S26+ (12+256G) 建議售價為 $42,900。"
  },
  {
    "id": 146,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26 (12+512G) 的建議售價為多少？",
    "options": [
      "$39,900",
      "$37,900",
      "$42,900",
      "$33,900"
    ],
    "answer": 0,
    "explanation": "Galaxy S26 (12+512G) 建議售價為 $39,900。"
  },
  {
    "id": 147,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26 (12+256G) 的建議售價為多少？",
    "options": [
      "$33,900",
      "$31,900",
      "$35,900",
      "$29,900"
    ],
    "answer": 0,
    "explanation": "Galaxy S26 (12+256G) 建議售價為 $33,900。"
  },
  {
    "id": 148,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy S26 FE (8+256G) 的建議售價為多少？",
    "options": [
      "$25,900",
      "$23,900",
      "$27,900",
      "$24,990"
    ],
    "answer": 0,
    "explanation": "Galaxy S26 FE (8+256G) 建議售價為 $25,900。"
  },
  {
    "id": 149,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy Z Fold8 Ultra (16+1TB) 的建議售價為多少？",
    "options": [
      "$83,900",
      "$79,900",
      "$85,900",
      "$71,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Z Fold8 Ultra (16+1TB) 建議售價為 $83,900。"
  },
  {
    "id": 150,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy Z Fold8 Ultra (12+512G) 的建議售價為多少？",
    "options": [
      "$71,900",
      "$69,900",
      "$73,900",
      "$65,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Z Fold8 Ultra (12+512G) 建議售價為 $71,900。"
  },
  {
    "id": 151,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy Z Fold8 Ultra (12+256G) 的建議售價為多少？",
    "options": [
      "$65,900",
      "$63,900",
      "$67,900",
      "$59,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Z Fold8 Ultra (12+256G) 建議售價為 $65,900。"
  },
  {
    "id": 152,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy Z Fold8 (12+512G) 的建議售價為多少？",
    "options": [
      "$65,900",
      "$63,900",
      "$67,900",
      "$59,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Z Fold8 (12+512G) 建議售價為 $65,900。"
  },
  {
    "id": 153,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy Z Fold8 (12+256G) 的建議售價為多少？",
    "options": [
      "$59,900",
      "$57,900",
      "$61,900",
      "$65,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Z Fold8 (12+256G) 建議售價為 $59,900。"
  },
  {
    "id": 154,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy Z Flip8 (12+512G) 的建議售價為多少？",
    "options": [
      "$44,900",
      "$42,900",
      "$46,900",
      "$38,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Z Flip8 (12+512G) 建議售價為 $44,900。"
  },
  {
    "id": 155,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy Z Flip8 (12+256G) 的建議售價為多少？",
    "options": [
      "$38,900",
      "$36,900",
      "$40,900",
      "$44,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Z Flip8 (12+256G) 建議售價為 $38,900。"
  },
  {
    "id": 156,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A57 5G (12+512G) 的建議售價為多少？",
    "options": [
      "$26,990",
      "$24,990",
      "$22,490",
      "$28,990"
    ],
    "answer": 0,
    "explanation": "Galaxy A57 5G (12+512G) 建議售價為 $26,990。"
  },
  {
    "id": 157,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A57 5G (12+256G) 的建議售價為多少？",
    "options": [
      "$22,490",
      "$20,990",
      "$19,990",
      "$24,490"
    ],
    "answer": 0,
    "explanation": "Galaxy A57 5G (12+256G) 建議售價為 $22,490。"
  },
  {
    "id": 158,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A57 5G (8+256G) 的建議售價為多少？",
    "options": [
      "$19,990",
      "$18,490",
      "$21,990",
      "$22,490"
    ],
    "answer": 0,
    "explanation": "Galaxy A57 5G (8+256G) 建議售價為 $19,990。"
  },
  {
    "id": 159,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A37 5G (8+256G) 的建議售價為多少？",
    "options": [
      "$18,490",
      "$16,990",
      "$19,990",
      "$17,490"
    ],
    "answer": 0,
    "explanation": "Galaxy A37 5G (8+256G) 建議售價為 $18,490。"
  },
  {
    "id": 160,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A37 5G (8+128G) 的建議售價為多少？",
    "options": [
      "$16,990",
      "$15,490",
      "$18,490",
      "$14,990"
    ],
    "answer": 0,
    "explanation": "Galaxy A37 5G (8+128G) 建議售價為 $16,990。"
  },
  {
    "id": 161,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A27 5G (8+256G) 的建議售價為多少？",
    "options": [
      "$14,990",
      "$13,490",
      "$16,990",
      "$15,990"
    ],
    "answer": 0,
    "explanation": "Galaxy A27 5G (8+256G) 建議售價為 $14,990。"
  },
  {
    "id": 162,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A27 5G (8+128G) 的建議售價為多少？",
    "options": [
      "$13,490",
      "$11,990",
      "$14,990",
      "$12,490"
    ],
    "answer": 0,
    "explanation": "Galaxy A27 5G (8+128G) 建議售價為 $13,490。"
  },
  {
    "id": 163,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A17 5G (8+128G) 的建議售價為多少？",
    "options": [
      "$11,490",
      "$10,490",
      "$12,490",
      "$13,490"
    ],
    "answer": 0,
    "explanation": "Galaxy A17 5G (8+128G) 建議售價為 $11,490。"
  },
  {
    "id": 164,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A17 5G (6+128G) 的建議售價為多少？",
    "options": [
      "$10,490",
      "$9,490",
      "$11,490",
      "$8,990"
    ],
    "answer": 0,
    "explanation": "Galaxy A17 5G (6+128G) 建議售價為 $10,490。"
  },
  {
    "id": 165,
    "category": "RRP｜手機",
    "question": "【RRP 1月】Galaxy A07 5G (4+128G) 的建議售價為多少？",
    "options": [
      "$8,090",
      "$7,490",
      "$8,990",
      "$9,090"
    ],
    "answer": 0,
    "explanation": "Galaxy A07 5G (4+128G) 建議售價為 $8,090。"
  },
  {
    "id": 166,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Watch Ultra2 的建議售價為多少？",
    "options": [
      "$22,900",
      "$21,900",
      "$23,900",
      "$18,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Watch Ultra2 建議售價為 $22,900。"
  },
  {
    "id": 167,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Watch9 LTE 44mm 的建議售價為多少？",
    "options": [
      "$15,900",
      "$14,900",
      "$13,900",
      "$16,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Watch9 LTE 44mm 建議售價為 $15,900。"
  },
  {
    "id": 168,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Watch9 BT 44mm 的建議售價為多少？",
    "options": [
      "$13,900",
      "$12,900",
      "$14,900",
      "$15,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Watch9 BT 44mm 建議售價為 $13,900。"
  },
  {
    "id": 169,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Watch9 LTE 40mm 的建議售價為多少？",
    "options": [
      "$14,900",
      "$13,900",
      "$15,900",
      "$12,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Watch9 LTE 40mm 建議售價為 $14,900。"
  },
  {
    "id": 170,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Watch9 BT 40mm 的建議售價為多少？",
    "options": [
      "$12,900",
      "$11,900",
      "$13,900",
      "$14,900"
    ],
    "answer": 0,
    "explanation": "Galaxy Watch9 BT 40mm 建議售價為 $12,900。"
  },
  {
    "id": 171,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Buds4 Pro 的建議售價為多少？",
    "options": [
      "$7,490",
      "$6,990",
      "$7,990",
      "$5,190"
    ],
    "answer": 0,
    "explanation": "Galaxy Buds4 Pro 建議售價為 $7,490。"
  },
  {
    "id": 172,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Buds4 的建議售價為多少？",
    "options": [
      "$5,190",
      "$4,990",
      "$5,490",
      "$3,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Buds4 建議售價為 $5,190。"
  },
  {
    "id": 173,
    "category": "RRP｜穿戴",
    "question": "【RRP 1月】Galaxy Buds3 FE 的建議售價為多少？",
    "options": [
      "$3,990",
      "$3,490",
      "$4,490",
      "$2,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Buds3 FE 建議售價為 $3,990。"
  },
  {
    "id": 174,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12 Ultra 5G (512G) 的建議售價為多少？",
    "options": [
      "$56,990",
      "$54,990",
      "$50,990",
      "$52,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12 Ultra 5G (512G) 建議售價為 $56,990。"
  },
  {
    "id": 175,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12 Ultra 5G (256G) 的建議售價為多少？",
    "options": [
      "$50,990",
      "$49,990",
      "$52,490",
      "$46,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12 Ultra 5G (256G) 建議售價為 $50,990。"
  },
  {
    "id": 176,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12 Ultra Wi-Fi 鍵盤組 (1TB+KBD) 的建議售價為多少？",
    "options": [
      "$67,590",
      "$65,590",
      "$69,590",
      "$55,590"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12 Ultra Wi-Fi (1TB+KBD) 建議售價為 $67,590。"
  },
  {
    "id": 177,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12 Ultra Wi-Fi 鍵盤組 (512G+KBD) 的建議售價為多少？",
    "options": [
      "$55,590",
      "$52,490",
      "$56,990",
      "$49,590"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12 Ultra Wi-Fi (512G+KBD) 建議售價為 $55,590。"
  },
  {
    "id": 178,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12 Ultra Wi-Fi 單機 (512G) 的建議售價為多少？",
    "options": [
      "$52,490",
      "$55,590",
      "$49,590",
      "$46,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12 Ultra Wi-Fi 單機 (512G) 建議售價為 $52,490。"
  },
  {
    "id": 179,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12 Ultra Wi-Fi 鍵盤組 (256G+KBD) 的建議售價為多少？",
    "options": [
      "$49,590",
      "$46,490",
      "$50,990",
      "$52,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12 Ultra Wi-Fi (256G+KBD) 建議售價為 $49,590。"
  },
  {
    "id": 180,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12 Ultra Wi-Fi 單機 (256G) 的建議售價為多少？",
    "options": [
      "$46,490",
      "$49,590",
      "$43,990",
      "$45,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12 Ultra Wi-Fi 單機 (256G) 建議售價為 $46,490。"
  },
  {
    "id": 181,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12+ 5G (512G) 的建議售價為多少？",
    "options": [
      "$49,990",
      "$45,490",
      "$50,990",
      "$43,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12+ 5G (512G) 建議售價為 $49,990。"
  },
  {
    "id": 182,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12+ 5G (256G) 的建議售價為多少？",
    "options": [
      "$43,990",
      "$45,490",
      "$39,490",
      "$49,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12+ 5G (256G) 建議售價為 $43,990。"
  },
  {
    "id": 183,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12+ Wi-Fi (512G) 的建議售價為多少？",
    "options": [
      "$45,490",
      "$43,990",
      "$49,990",
      "$39,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12+ Wi-Fi (512G) 建議售價為 $45,490。"
  },
  {
    "id": 184,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S12+ Wi-Fi (256G) 的建議售價為多少？",
    "options": [
      "$39,490",
      "$43,990",
      "$34,990",
      "$41,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S12+ Wi-Fi (256G) 建議售價為 $39,490。"
  },
  {
    "id": 185,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S11 5G (256G) 的建議售價為多少？",
    "options": [
      "$39,990",
      "$36,990",
      "$34,990",
      "$41,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S11 5G (256G) 建議售價為 $39,990。"
  },
  {
    "id": 186,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S11 5G (128G) 的建議售價為多少？",
    "options": [
      "$36,990",
      "$39,990",
      "$34,990",
      "$31,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S11 5G (128G) 建議售價為 $36,990。"
  },
  {
    "id": 187,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S11 Wi-Fi (256G) 的建議售價為多少？",
    "options": [
      "$34,990",
      "$31,990",
      "$36,990",
      "$39,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S11 Wi-Fi (256G) 建議售價為 $34,990。"
  },
  {
    "id": 188,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S11 Wi-Fi (128G) 的建議售價為多少？",
    "options": [
      "$31,990",
      "$34,990",
      "$29,990",
      "$36,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S11 Wi-Fi (128G) 建議售價為 $31,990。"
  },
  {
    "id": 189,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 FE+ 5G (8+128G) 的建議售價為多少？",
    "options": [
      "$26,490",
      "$27,490",
      "$23,490",
      "$24,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 FE+ 5G (8+128G) 建議售價為 $26,490。"
  },
  {
    "id": 190,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 FE+ Wi-Fi (12+256G) 的建議售價為多少？",
    "options": [
      "$27,490",
      "$26,490",
      "$23,490",
      "$28,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 FE+ Wi-Fi (12+256G) 建議售價為 $27,490。"
  },
  {
    "id": 191,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 FE+ Wi-Fi (8+128G) 的建議售價為多少？",
    "options": [
      "$23,490",
      "$26,490",
      "$21,490",
      "$20,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 FE+ Wi-Fi (8+128G) 建議售價為 $23,490。"
  },
  {
    "id": 192,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 FE 5G (8+128G) 的建議售價為多少？",
    "options": [
      "$20,490",
      "$21,490",
      "$17,490",
      "$23,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 FE 5G (8+128G) 建議售價為 $20,490。"
  },
  {
    "id": 193,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 FE Wi-Fi (12+256G) 的建議售價為多少？",
    "options": [
      "$21,490",
      "$20,490",
      "$17,490",
      "$23,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 FE Wi-Fi (12+256G) 建議售價為 $21,490。"
  },
  {
    "id": 194,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 FE Wi-Fi (8+128G) 的建議售價為多少？",
    "options": [
      "$17,490",
      "$16,490",
      "$20,490",
      "$15,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 FE Wi-Fi (8+128G) 建議售價為 $17,490。"
  },
  {
    "id": 195,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 Lite 5G (6+128G) 的建議售價為多少？",
    "options": [
      "$15,490",
      "$16,490",
      "$13,490",
      "$17,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 Lite 5G (6+128G) 建議售價為 $15,490。"
  },
  {
    "id": 196,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 Lite Wi-Fi (8+256G) 的建議售價為多少？",
    "options": [
      "$16,490",
      "$15,490",
      "$13,490",
      "$17,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 Lite Wi-Fi (8+256G) 建議售價為 $16,490。"
  },
  {
    "id": 197,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab S10 Lite Wi-Fi (6+128G) 的建議售價為多少？",
    "options": [
      "$13,490",
      "$15,490",
      "$12,990",
      "$11,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab S10 Lite Wi-Fi (6+128G) 建議售價為 $13,490。"
  },
  {
    "id": 198,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab A11+ Wi-Fi (8+256G) 的建議售價為多少？",
    "options": [
      "$12,990",
      "$11,990",
      "$9,990",
      "$13,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab A11+ Wi-Fi (8+256G) 建議售價為 $12,990。"
  },
  {
    "id": 199,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab A11+ Wi-Fi (6+128G) 的建議售價為多少？",
    "options": [
      "$9,990",
      "$11,990",
      "$12,990",
      "$8,990"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab A11+ Wi-Fi (6+128G) 建議售價為 $9,990。"
  },
  {
    "id": 200,
    "category": "RRP｜平板",
    "question": "【RRP 1月】Galaxy Tab A11+ 5G (6+128G) 的建議售價為多少？",
    "options": [
      "$11,990",
      "$9,990",
      "$12,990",
      "$13,490"
    ],
    "answer": 0,
    "explanation": "Galaxy Tab A11+ 5G (6+128G) 建議售價為 $11,990。"
  },
  {
    "id": 201,
    "category": "情境實務試算",
    "question": "【櫃檯實戰】1/15 顧客在微風南山體驗 Z Fold8 後，註冊 Readmoo 讀墨新會員並取得門市獨家「不限金額折 $30 優惠碼」，結帳時把「一本電子書＋一台閱讀器」放進同一個購物車，還想疊加站上首購禮，店員應如何正確說明？",
    "options": [
      "僅限書籍/雜誌/有聲書，不可與閱讀器併單，且不可併用首購禮及站上優惠",
      "只要購物車內含任一本電子書，即可連同閱讀器整單折 $30 並疊加首購禮",
      "優惠碼不限品項皆可用於折抵閱讀器 $30，但不可用於有聲書與雜誌",
      "優惠碼須單筆消費滿 $300 以上始可使用，且可與新會員首購禮併用"
    ],
    "answer": 0,
    "explanation": "公告 202612005 規定：Readmoo 新會員折 $30 優惠碼不限消費金額，但「僅限書籍、雜誌、有聲書，不得與閱讀器併單結帳」，單筆限用 1組且不能與首購禮及站上優惠併用！"
  },
  {
    "id": 202,
    "category": "門市體驗與LINE收尾",
    "question": "「三星門市 × Readmoo 新會員體驗活動（2026/12/15–2027/1/31）」的 Readmoo 看書 APP，門市應安裝於哪幾台展示機？安裝前後的 Retail Mode 操作規範為何？",
    "options": [
      "主桌第一台「Z Fold8」與「Tab S12 Ultra」；半解 Retail Mode 裝完恢復展演，勿登他機",
      "全店所有手機與平板展示機皆須安裝，安裝登入展示帳密後維持解除 Retail Mode",
      "僅安裝於第一台「Tab S12+」展示機，請體驗顧客現場登入個人 Readmoo 帳號",
      "主桌第一台「Z Fold8 Ultra」與「Tab S11」；登入完成後無須恢復 Retail Mode"
    ],
    "answer": 0,
    "explanation": "公告 202612005 規範：於展示主桌第一台「Z Fold8」與「Tab S12 Ultra」半解 Retail Mode → 安裝 Readmoo 看書 APP 並登入門市專用展示帳密（切勿登入其他機型）→ 完成後務必恢復 Retail Mode 展演模式。"
  },
  {
    "id": 203,
    "category": "門市體驗與LINE收尾",
    "question": "關於「三星門市限定 Readmoo 新會員不限金額折 $30 優惠碼」的使用對象、次數、使用期限與輸入規定，下列何者完全正確？",
    "options": [
      "限讀墨新會員每帳號 1次、不限金額折 $30、至 2028/12/31、大小寫須完全相符",
      "新舊讀墨會員皆可用、每帳號限用 3次、至 2027/1/31、輸入不分英文字母大小寫",
      "限讀墨新會員每帳號 1次、單筆滿 $199 折 $30、至 2027/12/31、可折現或轉售",
      "限購買 Z Fold8 或 Tab S12 系列後憑發票兌換使用、至 2028/12/31 有效"
    ],
    "answer": 0,
    "explanation": "Readmoo 新會員優惠碼：限讀墨新會員每帳號限用 1次、不限金額折 $30、使用期限至「2028/12/31」、結帳於購物車優惠碼框輸入且「英文字母大小寫須完全相符」，無法兌換現金亦不得轉售。"
  },
  {
    "id": 204,
    "category": "門市體驗與LINE收尾",
    "question": "關於三星門市獨家「Readmoo 新會員折 $30 優惠碼」的發放對象與保密規範，下列何者正確？",
    "options": [
      "體驗「Z Fold8 & Tab S12 旗艦系列」即可引導註冊發放，勿轉發給非消費者",
      "可直接印成大海報張貼店外或發於公開社群，讓所有路過民眾自由取用",
      "不須體驗任何產品即可隨意轉發予親友、同業或其他非消費人員使用",
      "僅限微風南山門市獨家發放，其餘全台三星智慧館門市皆無此體驗活動"
    ],
    "answer": 0,
    "explanation": "公告 202612005 紅字提醒：此優惠碼為三星門市獨家優惠碼，體驗 Z Fold8 & Tab S12 旗艦系列即可引導消費者註冊新會員後發放，請勿隨意轉發或透露給非消費者的人員！"
  }
];

const PRODUCT_FEATURES = [
  {
    "id": "z-fold8-ultra",
    "tags": [
      "支援 eSIM",
      "2億畫素"
    ],
    "media": [
      {
        "type": "youtube",
        "source": "SamsungTaiwan",
        "title": "並排多重視窗 × Galaxy AI 即時協助",
        "duration": "0:21",
        "url": "https://www.youtube.com/watch?v=WRifZazxHW0"
      },
      {
        "type": "youtube",
        "source": "星技能官方教學",
        "title": "三種開啟多工視窗的方法",
        "duration": "0:54",
        "url": "https://www.youtube.com/watch?v=S6kBYkkvdAU"
      },
      {
        "type": "youtube",
        "source": "SamsungTaiwan",
        "title": "超薄摺疊機身與耐用結構展示",
        "duration": "0:06",
        "url": "https://www.youtube.com/shorts/1mGDu5J_ewM"
      }
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/f2607/gallery/tw-galaxy-z-fold8-ultra-f976-sm-f9760zvobri-thumb-553863122?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "Z 系列",
    "name": "Galaxy Z Fold8 Ultra",
    "compareWith": "Z Fold7",
    "rrpFrom": "$65,900 起",
    "rrpNote": "12+256G",
    "rrpTiers": [
      {
        "spec": "12+256G",
        "price": "$65,900"
      },
      {
        "spec": "12+512G",
        "price": "$71,900"
      },
      {
        "spec": "16+1TB",
        "price": "$83,900"
      }
    ],
    "tagline": "想要最薄大螢幕、2億畫素旗艦相機與 5,000mAh 大電量的頂規生產力代表。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon 8 Elite Gen 5 for Galaxy"
      },
      {
        "label": "螢幕",
        "value": "內頁 8.0\" Dynamic AMOLED 2X (1–120Hz, 3,000 nits, AR 抗反光) / 封面 6.5\""
      },
      {
        "label": "電池 / 快充",
        "value": "5,000mAh (45W 有線 / 20W 無線)"
      },
      {
        "label": "相機",
        "value": "2億主鏡 + 5,000萬超廣角 + 1,000萬 3倍長焦"
      },
      {
        "label": "厚度 / 重量",
        "value": "展開 4.1mm / 摺疊 8.9mm / 215g"
      },
      {
        "label": "防護",
        "value": "IP48 防塵防水、雙層 Flex Titanium 鈦金屬鉸鏈"
      }
    ],
    "highlights": [
      "超薄機身與最高 3,000 nits 大螢幕：展開僅 4.1mm、重 215g，8.0吋內頁支援 AR 抗反光與並排多重視窗 Galaxy AI。",
      "摺疊機頂級三鏡頭：2億畫素主鏡頭搭配 5,000萬畫素超廣角與 3倍光學長焦，影像直逼 S 系列 Ultra。",
      "續航與快充雙升級：內建 5,000mAh 雙電池與 45W 超快速充電，重度辦公一天更安心。"
    ],
    "vsPrev": [
      "電池由 4,400mAh → 5,000mAh、有線快充 25W → 45W。",
      "超廣角鏡頭 1,200萬 → 5,000萬畫素。",
      "展開厚度 4.2mm → 4.1mm（同為 215g），處理器升級 Snapdragon 8 Elite Gen 5 for Galaxy。"
    ],
    "faq": {
      "q": "Z Fold8 Ultra 跟 Z Fold8 怎麼選？",
      "a": "要 2億主鏡 + 3倍長焦 + 8.0吋最大螢幕 + 5,000mAh 選 Ultra；要更輕巧（201g）、更寬的 4:3 黃金比例好單手握選 Z Fold8。"
    }
  },
  {
    "id": "z-fold8",
    "tags": [
      "支援 eSIM"
    ],
    "media": [
      {
        "type": "youtube",
        "source": "SamsungTaiwan",
        "title": "並排多重視窗靈活排列與旋轉切換",
        "duration": "0:16",
        "url": "https://www.youtube.com/shorts/ZKBR1qN_w-M"
      },
      {
        "type": "youtube",
        "source": "SamsungTaiwan",
        "title": "4:3 寬螢幕多元玩法：社群、追劇、閱讀",
        "duration": "0:36",
        "url": "https://www.youtube.com/watch?v=ALJRoM49yA4"
      },
      {
        "type": "youtube",
        "source": "SamsungTaiwan",
        "title": "像口袋裡的書本：輕巧翻頁體驗",
        "duration": "0:07",
        "url": "https://www.youtube.com/shorts/FJwpXEgy5kc"
      }
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/f2607/gallery/tw-galaxy-z-fold8-f971-sm-f9710lvobri-thumb-553863218?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "Z 系列",
    "name": "Galaxy Z Fold8",
    "compareWith": "Z Fold7",
    "rrpFrom": "$59,900 起",
    "rrpNote": "12+256G",
    "rrpTiers": [
      {
        "spec": "12+256G",
        "price": "$59,900"
      },
      {
        "spec": "12+512G",
        "price": "$65,900"
      }
    ],
    "tagline": "三星歷來最輕的大摺疊，全新 4:3 寬螢幕展開像平板、合上好握不窄長。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon 8 Elite Gen 5 for Galaxy"
      },
      {
        "label": "螢幕",
        "value": "內頁 7.6\" QXGA+ (4:3, 1–120Hz) / 封面 5.5\" (10:16)"
      },
      {
        "label": "電池 / 快充",
        "value": "4,800mAh (45W 有線)"
      },
      {
        "label": "相機",
        "value": "5,000萬主鏡 (OIS) + 5,000萬超廣角"
      },
      {
        "label": "厚度 / 重量",
        "value": "展開 4.5mm / 摺疊 9.7mm / 201g"
      },
      {
        "label": "防護",
        "value": "IP48 防塵防水"
      }
    ],
    "highlights": [
      "歷來最輕大摺疊（201g）：重量比 Ultra 再輕 14g，口袋與單手負擔明顯更低。",
      "全新寬摺疊 4:3 比例：封面 5.5吋（10:16）更好打字、內頁 7.6吋（4:3）閱讀文件與追劇視野更接近書本／平板。",
      "效能與快充同步旗艦：同樣搭載 Snapdragon 8 Elite Gen 5 for Galaxy 與 45W 快充、IP48 防護。"
    ],
    "vsPrev": [
      "螢幕改採全新 4:3 寬摺疊比例，重量 215g → 201g。",
      "電池 4,400mAh → 4,800mAh、快充 25W → 45W。",
      "相機調整為 5,000萬雙鏡頭（主鏡 + 5,000萬超廣角），與 2億三鏡頭的 Ultra 拉開價格與定位區隔。"
    ],
    "faq": {
      "q": "沒長焦鏡頭夠用嗎？",
      "a": "日常生活、人像與風景主力使用主鏡頭＋超廣角已非常清晰，若常拍遠景或演唱會建議直上 Z Fold8 Ultra。"
    }
  },
  {
    "id": "z-flip8",
    "tags": [
      "支援 eSIM"
    ],
    "media": [
      {
        "type": "youtube",
        "source": "SamsungTaiwan",
        "title": "FlexWindow 封面螢幕 × Galaxy AI 操作",
        "duration": "0:25",
        "url": "https://www.youtube.com/shorts/nAhP52vOktc"
      },
      {
        "type": "youtube",
        "source": "SamsungTaiwan",
        "title": "FlexCam 免手持雙向錄影拍法",
        "duration": "0:26",
        "url": "https://www.youtube.com/shorts/XUUitYX4eKY"
      },
      {
        "type": "youtube",
        "source": "星技能官方教學",
        "title": "如何在封面螢幕直接啟動水平鎖定",
        "duration": "0:31",
        "url": "https://www.youtube.com/watch?v=IPjlnIHk8Ew"
      }
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/f2607/gallery/tw-galaxy-zflip8-f776-sm-f7760lipbri-thumb-553862853?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "Z 系列",
    "name": "Galaxy Z Flip8",
    "compareWith": "Z Flip7",
    "rrpFrom": "$38,900 起",
    "rrpNote": "12+256G",
    "rrpTiers": [
      {
        "spec": "12+256G",
        "price": "$38,900"
      },
      {
        "spec": "12+512G",
        "price": "$44,900"
      }
    ],
    "tagline": "歷來最輕巧口袋小摺疊，合起來 4.1吋大封面直接回訊息、打開是 6.9吋大螢幕。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon 8 Elite Gen 5 for Galaxy / Exynos 2600（依市場版本）"
      },
      {
        "label": "螢幕",
        "value": "內頁 6.9\" Dynamic AMOLED 2X (1–120Hz) / 封面 4.1\" (120Hz, 2,600 nits)"
      },
      {
        "label": "電池 / 快充",
        "value": "4,300mAh (25W 有線 / 15W 無線)"
      },
      {
        "label": "相機",
        "value": "5,000萬主鏡 (OIS) + 1,200萬超廣角 / 前鏡 1,000萬"
      },
      {
        "label": "厚度 / 重量",
        "value": "展開 6.1mm / 摺疊 13.1mm / 180g"
      },
      {
        "label": "防護",
        "value": "IP48 防塵防水、Android 17 / One UI 9"
      }
    ],
    "highlights": [
      "最輕薄 Flip 機身：重量僅 180g、展開薄至 6.1mm，摺疊後 13.1mm 放小廢包零負擔。",
      "4.1吋大封面螢幕體驗升級：搭配 Android 17 / One UI 9，封面小工具編排與應用支援更完整。",
      "旗艦級晶片與實用續航：4,300mAh 雙電池搭配新一代旗艦晶片，兼顧效能、AI 與日常電力。"
    ],
    "vsPrev": [
      "更輕薄：重量 188g → 180g、展開厚度 6.5mm → 6.1mm。",
      "處理器升級至新一代旗艦晶片（Z Flip7 為 Exynos 2500），Galaxy AI 反應更流暢。",
      "出廠系統升級為 Android 17 / One UI 9，內側邊框手感微調更易單手開合。"
    ],
    "faq": {
      "q": "小摺疊防水夠嗎？",
      "a": "具備 IP48（防生活潑水與浸水），日常安心，但仍建議避免細沙與強烈水柱沖洗。"
    }
  },
  {
    "id": "s26-ultra",
    "tags": [
      "附 S Pen",
      "IP68+ 防水",
      "支援 eSIM",
      "2億畫素"
    ],
    "media": [
      {
        "type": "threads",
        "source": "Threads 實拍",
        "title": "S26 Ultra 演唱會實拍畫面（門市社群實測）",
        "duration": "實拍分享",
        "url": "https://www.threads.com/share/G2bycBoCO"
      }
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/s2602/gallery/tw-galaxy-s26-ultra-s948-sm-s9480zvobri-thumb-550761911?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "S 系列",
    "name": "Galaxy S26 Ultra",
    "compareWith": "S25 Ultra",
    "rrpFrom": "$49,900 起",
    "rrpNote": "12+256G",
    "rrpTiers": [
      {
        "spec": "12+256G",
        "price": "$49,900"
      },
      {
        "spec": "12+512G",
        "price": "$55,900"
      },
      {
        "spec": "16+1TB",
        "price": "$67,900"
      }
    ],
    "tagline": "唯一內建 S Pen、2億畫素四鏡頭、硬體防窺螢幕加上 60W 快充的 Android 頂規旗艦。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon 8 Elite Gen 5 for Galaxy"
      },
      {
        "label": "螢幕",
        "value": "6.9\" QHD+ Dynamic AMOLED 2X (Gorilla Glass Armor 2)"
      },
      {
        "label": "電池 / 快充",
        "value": "5,000mAh (60W 有線快充)"
      },
      {
        "label": "相機",
        "value": "2億主鏡 + 雙望遠（支援 100x 變焦）"
      },
      {
        "label": "厚度 / 重量",
        "value": "約 7.9mm / 214g"
      },
      {
        "label": "特色",
        "value": "內建 S Pen、硬體智慧防窺螢幕 (Privacy Display)"
      }
    ],
    "highlights": [
      "獨家硬體級智慧防窺螢幕（Privacy Display）：可透過設定限制側面視角，通勤與商務場合不必再貼防窺保護貼。",
      "首次突破 60W 有線快充：5,000mAh 電池搭配 60W 快充，充電速度為 S26 系列最快。",
      "2億畫素全能影像＋內建 S Pen：Gorilla Glass Armor 2 抗反射螢幕搭配雙望遠鏡頭與 AI 錄影／編輯功能，兼顧商務與創作。"
    ],
    "vsPrev": [
      "處理器升級 Snapdragon 8 Elite Gen 5 for Galaxy。",
      "獨家新增硬體智慧防窺螢幕，充電功率由前代 45W → 60W。",
      "機身更圓潤輕薄（約 7.9mm / 214g），長時間單手握持更舒適。"
    ],
    "faq": {
      "q": "S26 Ultra 跟 S26+ 差 NT$7,000 值得嗎？",
      "a": "多出 S Pen、硬體防窺螢幕、2億主鏡＋雙望遠、Gorilla Glass Armor 2 抗反射與 60W 快充，非常超值。"
    }
  },
  {
    "id": "s26-plus",
    "tags": [
      "IP68+ 防水",
      "支援 eSIM"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/s2602/gallery/tw-galaxy-s26-s947-sm-s9470zvobri-thumb-550879618?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "S 系列",
    "name": "Galaxy S26+",
    "compareWith": "S25+",
    "rrpFrom": "$42,900 起",
    "rrpNote": "12+256G",
    "rrpTiers": [
      {
        "spec": "12+256G",
        "price": "$42,900"
      },
      {
        "spec": "12+512G",
        "price": "$48,900"
      }
    ],
    "tagline": "不常用 S Pen，但想要大螢幕、大電量與完整旗艦效能的平衡首選。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon 8 Elite Gen 5 for Galaxy"
      },
      {
        "label": "螢幕",
        "value": "6.7\" QHD+ Dynamic AMOLED 2X (Victus 2)"
      },
      {
        "label": "電池 / 快充",
        "value": "4,900mAh (45W 有線快充)"
      },
      {
        "label": "相機",
        "value": "5,000萬主鏡 + 超廣角 + 望遠"
      },
      {
        "label": "容量",
        "value": "12GB + 256GB / 512GB"
      }
    ],
    "highlights": [
      "6.7吋 QHD+ 高畫質大螢幕：追劇、瀏覽文件與多工分割皆清楚細膩。",
      "4,900mAh 續航＋45W 快充：電力逼近 Ultra，但機身更輕巧好拿。",
      "同級旗艦晶片＋Galaxy AI：與 Ultra 同樣搭載 Snapdragon 8 Elite Gen 5 for Galaxy，效能不打折。"
    ],
    "vsPrev": [
      "處理器升級 Snapdragon 8 Elite Gen 5 for Galaxy，CPU/GPU 與 NPU AI 運算同步提升。",
      "強化低光源夜拍與 AI 影像後製，加入新一代專業級錄影與水平鎖定功能。",
      "系統與 AI 助理互動更主動流暢。"
    ],
    "faq": {
      "q": "S26+ 512G ($48,900) 和 S26 Ultra 256G ($49,900) 只差 $1,000 怎麼推？",
      "a": "容量要求不高就推直上 S26 Ultra（多防窺、S Pen、長焦與 60W 快充）；一定要 512G 大容量又偏好輕巧手感則推 S26+。"
    }
  },
  {
    "id": "s26",
    "tags": [
      "IP68+ 防水",
      "支援 eSIM"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/s2602/gallery/tw-galaxy-s26-s942-sm-s9420zvpbri-thumb-550880382?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "S 系列",
    "name": "Galaxy S26",
    "compareWith": "S25",
    "rrpFrom": "$33,900 起",
    "rrpNote": "12+256G",
    "rrpTiers": [
      {
        "spec": "12+256G",
        "price": "$33,900"
      },
      {
        "spec": "12+512G",
        "price": "$39,900"
      }
    ],
    "tagline": "單手就能輕鬆掌握的輕巧小旗艦，螢幕微幅放大到 6.3吋一樣好握。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon 8 Elite Gen 5 for Galaxy"
      },
      {
        "label": "螢幕",
        "value": "6.3\" FHD+ Dynamic AMOLED 2X (Victus 2)"
      },
      {
        "label": "電池 / 快充",
        "value": "4,300mAh (25W 有線快充)"
      },
      {
        "label": "相機",
        "value": "5,000萬主鏡 + 超廣角 + 望遠"
      },
      {
        "label": "容量",
        "value": "12GB + 256GB / 512GB"
      }
    ],
    "highlights": [
      "單手小旗艦黃金手感：6.3吋機身輕巧好放口袋，同時享有完整 12GB RAM 與旗艦晶片。",
      "完整三鏡頭不縮水：具備主鏡頭、超廣角與望遠鏡頭，日常與旅遊拍攝都好用。",
      "新一代 Galaxy AI 全功能支援：通話翻譯、筆記整理與生成式修圖皆與高階款同步。"
    ],
    "vsPrev": [
      "螢幕由 6.2吋 → 6.3吋（微幅放大但機身仍維持俐落）。",
      "處理器升級 Snapdragon 8 Elite Gen 5 for Galaxy，電池提升至 4,300mAh。",
      "強化低光源夜拍與 AI 錄影穩定性。"
    ],
    "faq": {
      "q": "S26 跟 S26 FE 差 $8,000 怎麼選？",
      "a": "偏好單手輕巧、頂級高通旗艦效能與 12GB RAM 選 S26；偏好 6.7吋大螢幕、4,900mAh 大電量＋45W 快充與高 CP 值選 S26 FE。"
    }
  },
  {
    "id": "s26-fe",
    "tags": [
      "IP68+ 防水",
      "支援 eSIM"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-s741blgcbri/gallery/tw-galaxy-s26-fe-sm-s741-sm-s741blgcbri-thumb-554201560?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "S 系列",
    "name": "Galaxy S26 FE",
    "compareWith": "S25 FE",
    "rrpFrom": "$25,900 起",
    "rrpNote": "8+256G",
    "rrpTiers": [
      {
        "spec": "8+256G",
        "price": "$25,900"
      }
    ],
    "tagline": "不到兩萬六就能買到 6.7吋 AMOLED 大螢幕、45W 快充與 7代更新的超值輕旗艦。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Exynos 2500 (10核心)"
      },
      {
        "label": "螢幕",
        "value": "6.7\" FHD+ Dynamic AMOLED 2X (120Hz)"
      },
      {
        "label": "電池 / 快充",
        "value": "4,900mAh (45W 有線 / 15W 無線)"
      },
      {
        "label": "相機",
        "value": "5,000萬三鏡頭（超廣角 + 望遠）"
      },
      {
        "label": "容量 / 防護",
        "value": "8GB + 256GB / IP68 / Android 17"
      }
    ],
    "highlights": [
      "旗艦級螢幕與續航下放：6.7吋 120Hz AMOLED、4,900mAh 大電池、45W 快充＋15W 無線充電與 IP68 防水。",
      "AI 錄影功能再進化：新增「超穩定動態攝影－水平鎖定」與影片「專屬聚焦」功能。",
      "7代 OS ＋ 7年安全更新：使用週期與正統旗艦 S26 看齊，長期使用更划算。"
    ],
    "vsPrev": [
      "處理器由 Exynos 2400 → Exynos 2500，運算效能與 AI 反應更有感。",
      "出廠搭載 Android 17 / One UI 9（S25 FE 為 Android 16），軟體支援週期更長。",
      "新增水平鎖定／專屬聚焦錄影與新色；上市價 NT$25,900（S25 FE 為 NT$22,990）。"
    ],
    "faq": {
      "q": "S26 FE 有參加 1月現折、BUNNIT 或舊換新加碼嗎？",
      "a": "沒有，1月現折、BUNNIT、舊換新加碼及微風南山演唱會票券皆不含 S26 FE；但 1月買就送「Google AI Pro 6個月（含 5TB）」，投保 Care+ 一次交付享 $300 回饋／分期交付享首月優惠。"
    }
  },
  {
    "id": "a57-5g",
    "tags": [
      "IP68+ 防水",
      "支援 eSIM"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-a576bdbubri/gallery/tw-galaxy-a57-5g-sm-a576-sm-a576bdbubri-thumb-551696449?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "A 系列",
    "name": "Galaxy A57 5G",
    "compareWith": "A56 5G",
    "rrpFrom": "$19,990 起",
    "rrpNote": "8+256G",
    "rrpTiers": [
      {
        "spec": "8+256G",
        "price": "$19,990"
      },
      {
        "spec": "12+256G",
        "price": "$22,490"
      },
      {
        "spec": "12+512G",
        "price": "$26,990"
      }
    ],
    "tagline": "質感、效能與防護最接近旗艦的中階主力機，升級 IP68 防水與超薄 6.9mm 機身。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Exynos 1680 (Xclipse 550 GPU)"
      },
      {
        "label": "螢幕",
        "value": "6.7\" FHD+ Super AMOLED (120Hz, Victus+)"
      },
      {
        "label": "電池 / 快充",
        "value": "5,000mAh (45W 快充)"
      },
      {
        "label": "相機",
        "value": "5,000萬 OIS 主鏡 + 1,200萬超廣角 + 微距 / 前 1,200萬"
      },
      {
        "label": "厚度 / 防護",
        "value": "約 6.9mm / IP68 防塵防水"
      }
    ],
    "highlights": [
      "IP68 防塵防水＋Victus+ 玻璃：防護等級向 S 系列旗艦看齊，耐用度在同價位段極突出。",
      "纖薄機身＋旗艦級快充：厚度僅約 6.9mm，內建 5,000mAh 電池與 45W 快充。",
      "1,200萬超廣角與前鏡 10-bit HDR：拍照細節與錄影動態範圍比入門 A 系列更強。"
    ],
    "vsPrev": [
      "處理器由 Exynos 1580 → Exynos 1680（圖形與 AI 運算提升）。",
      "防護等級由 IP67 → IP68。",
      "機身更纖薄（約 6.9mm），邊框進一步收窄，質感更精緻。"
    ],
    "faq": {
      "q": "A57 跟 S26 FE 差 $5,910 怎麼推薦？",
      "a": "一般日常、在意省預算與質感選 A57；需要長焦鏡頭、無線充電、更高階效能與 7代更新建議加預算上 S26 FE。"
    }
  },
  {
    "id": "a37-5g",
    "tags": [
      "IP68+ 防水",
      "支援 eSIM"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-a376blvtbri/gallery/tw-galaxy-a37-5g-sm-a376-sm-a376blvtbri-thumb-551696229?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "A 系列",
    "name": "Galaxy A37 5G",
    "compareWith": "A36 5G",
    "rrpFrom": "$16,990 起",
    "rrpNote": "8+128G",
    "rrpTiers": [
      {
        "spec": "8+128G",
        "price": "$16,990"
      },
      {
        "spec": "8+256G",
        "price": "$18,490"
      }
    ],
    "tagline": "主流高 CP 值中階首選，升級 IP68 防水、內建散熱板且首度支援 eSIM。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Exynos 1480"
      },
      {
        "label": "螢幕",
        "value": "6.7\" FHD+ Super AMOLED (120Hz, Vision Booster)"
      },
      {
        "label": "電池 / 快充",
        "value": "5,000mAh (45W 超快速充電 2.0)"
      },
      {
        "label": "相機",
        "value": "5,000萬 OIS 主鏡 + 800萬超廣角 + 500萬微距 / 前 1,200萬"
      },
      {
        "label": "防護 / 連線",
        "value": "IP68 防塵防水 / 首度支援 eSIM"
      }
    ],
    "highlights": [
      "首度支援 eSIM＋IP68 防水：出國旅遊免換實體 SIM 卡，日常遇到大雨或潑水也安心。",
      "45W 超快速充電 2.0＋散熱板：同價位少見的快充規格，追劇與輕度遊戲溫度更穩。",
      "6代作業系統升級與安全性更新：長輩或學生族群買一台可以安心用很久。"
    ],
    "vsPrev": [
      "防護升級至 IP68、導入 Exynos 1480 處理器與散熱板。",
      "首度支援 eSIM（實體雙卡或 eSIM 組合），出國商旅更便利。",
      "維持 6.7吋 120Hz AMOLED 與 45W 快充，並收窄螢幕邊框。"
    ],
    "faq": {
      "q": "A37 和 A57 主要差在哪？",
      "a": "差在處理器（Exynos 1480 vs 1680）、超廣角（800萬 vs 1,200萬）與機身材質／厚度。"
    }
  },
  {
    "id": "a27-5g",
    "tags": [],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-a2760lghbri/gallery/tw-galaxy-a27-5g-sm-a276-sm-a2760lghbri-thumb-553431945?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "A 系列",
    "name": "Galaxy A27 5G",
    "compareWith": "A26 5G",
    "rrpFrom": "$13,490 起",
    "rrpNote": "8+128G",
    "rrpTiers": [
      {
        "spec": "8+128G",
        "price": "$13,490"
      },
      {
        "spec": "8+256G",
        "price": "$14,990"
      }
    ],
    "tagline": "預算一萬三左右就能買到高通晶片、120Hz AMOLED 螢幕＋OIS 防手震的實用好機。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon 6 Gen 3"
      },
      {
        "label": "螢幕",
        "value": "6.7\" FHD+ Super AMOLED (120Hz)"
      },
      {
        "label": "電池 / 快充",
        "value": "5,000mAh (25W 快充)"
      },
      {
        "label": "相機",
        "value": "5,000萬 OIS 主鏡 + 500萬超廣角 + 200萬微距 / 前 1,200萬"
      },
      {
        "label": "防護 / 擴充",
        "value": "IP64 / microSD 最高 2TB（無 eSIM）"
      }
    ],
    "highlights": [
      "高通 Snapdragon 6 Gen 3＋120Hz AMOLED：滑社群與看影片順暢度與色彩表現勝過同級 LCD 機型。",
      "5,000萬 OIS 主鏡＋最高 2TB 記憶卡擴充：照片不模糊，三選二卡槽方便存大量照片影片。",
      "6代 OS 升級＋IP64 防護：實用耐用度高，適合當主力平價機或公務機。"
    ],
    "vsPrev": [
      "處理器升級至高通 Snapdragon 6 Gen 3，省電與穩定度更均衡。",
      "延續 6.7吋 120Hz AMOLED、5,000萬 OIS 與 microSD 2TB 擴充。",
      "與 A37 明確區隔（A27 為 IP64 / 25W / 無 eSIM，A37 為 IP68 / 45W / 有 eSIM）。"
    ],
    "faq": {
      "q": "這台有支援 eSIM 或無線充電嗎？",
      "a": "皆無；需要 eSIM 與 IP68 防水建議往上選 A37 5G。"
    }
  },
  {
    "id": "a17-5g",
    "tags": [],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-a1760zkcbri/gallery/tw-galaxy-a17-5g-sm-a176-sm-a1760zkcbri-thumb-548521651?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "A 系列",
    "name": "Galaxy A17 5G",
    "compareWith": "A16 5G",
    "rrpFrom": "$10,490 起",
    "rrpNote": "6+128G",
    "rrpTiers": [
      {
        "spec": "6+128G",
        "price": "$10,490"
      },
      {
        "spec": "8+128G",
        "price": "$11,490"
      }
    ],
    "tagline": "萬元出頭就有 6.7吋 Super AMOLED 螢幕與 OIS 防手震相機，孝親與學生入門首選。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Exynos 1330"
      },
      {
        "label": "螢幕",
        "value": "6.7\" FHD+ Super AMOLED (90Hz)"
      },
      {
        "label": "電池 / 快充",
        "value": "5,000mAh (25W 快充)"
      },
      {
        "label": "相機",
        "value": "5,000萬 OIS 主鏡 + 超廣角 + 微距"
      },
      {
        "label": "防護",
        "value": "IP54 防塵防水"
      }
    ],
    "highlights": [
      "萬元級少見 AMOLED＋OIS 防手震：螢幕顯色漂亮，拍文件或孫子比較不易手震模糊。",
      "5,000mAh 大電量＋25W 快充：日常通話、LINE 與看影片續航穩定。",
      "IP54 日常防潑水＋長期安全更新：簡單耐用、維修據點方便。"
    ],
    "vsPrev": [
      "同為 Exynos 1330 與 6.7吋 90Hz Super AMOLED，主要在於 OIS 主鏡頭導入與外觀細節微調。",
      "延續 5,000mAh / 25W 快充與 IP54 防護。"
    ],
    "faq": {
      "q": "6+128G ($10,490) 還是 8+128G ($11,490) 比較好？",
      "a": "只差 $1,000 多 2GB RAM，LINE 與多 App 切換會更順，建議優先推 8+128G。"
    }
  },
  {
    "id": "a07-5g",
    "tags": [],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-a076blvbbri/gallery/tw-galaxy-a07-5g-sm-a076-sm-a076blvbbri-thumb-550535274?$Q90_330_330_F_PNG$",
    "category": "手機",
    "series": "A 系列",
    "name": "Galaxy A07 5G",
    "compareWith": "A06",
    "rrpFrom": "$8,090 起",
    "rrpNote": "4+128G",
    "rrpTiers": [
      {
        "spec": "4+128G",
        "price": "$8,090"
      }
    ],
    "tagline": "八千出頭就有 5G、120Hz 大螢幕與 6,000mAh 超大電池，超強續航入門機。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "MediaTek Dimensity 6300"
      },
      {
        "label": "螢幕",
        "value": "6.7\" HD+ LCD (120Hz, Gorilla Glass 5)"
      },
      {
        "label": "電池 / 快充",
        "value": "6,000mAh (25W 快充)"
      },
      {
        "label": "相機",
        "value": "5,000萬主鏡 + 200萬景深 / 前 800萬"
      },
      {
        "label": "防護",
        "value": "IP54 防塵防水"
      }
    ],
    "highlights": [
      "6,000mAh 超大電量：全手機產品線中電池容量最大，外送、長輩、備用機超耐用。",
      "120Hz 螢幕＋搜尋圈 AI 下放：入門價位也能享受高流暢滑動與圈選搜尋便利。",
      "IP54 防塵防水＋Gorilla Glass 5：比同級塑膠感入門機更耐刮耐潑水。"
    ],
    "vsPrev": [
      "網路升級為 5G（搭載天璣 6300；A06 為 4G Helio G85）。",
      "電池由 5,000mAh → 6,000mAh、螢幕更新率由 60Hz → 120Hz。",
      "新增 IP54 防護與搜尋圈等基礎 AI 功能。"
    ],
    "faq": {
      "q": "預算一萬內要選 A07 還是加 $2,400 上 A17？",
      "a": "重視超大電池、最省錢選 A07；重視螢幕細緻度（FHD+ AMOLED）與相機防手震（OIS）建議上 A17。"
    }
  },
  {
    "id": "tab-s12-ultra",
    "tags": [
      "附 S Pen",
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-x940nzaebri/gallery/tw-galaxy-tab-s12-ultra-sm-x940-sm-x940nzaebri-thumb-554547853?$Q90_330_330_F_PNG$",
    "category": "平板",
    "series": "旗艦平板",
    "name": "Galaxy Tab S12 Ultra",
    "compareWith": "Tab S11 Ultra",
    "rrpFrom": "$46,490 起",
    "rrpNote": "Wi-Fi 12+256G",
    "rrpTiers": [
      {
        "spec": "Wi-Fi 12+256G",
        "price": "$46,490"
      },
      {
        "spec": "Wi-Fi 12+256G+KBD",
        "price": "$49,590"
      },
      {
        "spec": "5G 12+256G",
        "price": "$50,990"
      },
      {
        "spec": "Wi-Fi 12+512G",
        "price": "$52,490"
      },
      {
        "spec": "Wi-Fi 12+512G+KBD",
        "price": "$55,590"
      },
      {
        "spec": "5G 12+512G",
        "price": "$56,990"
      },
      {
        "spec": "Wi-Fi 16+1TB+KBD",
        "price": "$67,590"
      }
    ],
    "tagline": "14.6吋超大螢幕＋天璣 9500 旗艦晶片，直接取代筆電的頂規創作與商務平板。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "MediaTek Dimensity 9500"
      },
      {
        "label": "螢幕",
        "value": "14.6\" Dynamic AMOLED 2X (120Hz)"
      },
      {
        "label": "電池",
        "value": "11,600mAh（續航最長 23小時）"
      },
      {
        "label": "配件 / 防護",
        "value": "隨附 S Pen / IP68 防塵防水"
      }
    ],
    "highlights": [
      "天璣 9500＋NPU 速度提升 61%：高負載繪圖、剪輯與 Galaxy AI 筆記／寫作助理明顯更快。",
      "14.6吋大螢幕使用體驗：修圖、多視窗分割與簡報展示視野開闊，搭配鍵盤套就是行動工作站。",
      "11,600mAh 長效續航（最長 23小時）＋IP68：大螢幕依然兼顧全天電力與防塵防水。"
    ],
    "vsPrev": [
      "處理器由天璣 9400+ → 天璣 9500，NPU 運算速度提升高達 61%。",
      "搭配升級版 3D 均熱板，長時間高負載運算與影片輸出散熱更穩定。",
      "維持 14.6吋大螢幕、11,600mAh 電池、IP68 防護與隨附 S Pen。"
    ],
    "faq": {
      "q": "鍵盤組跟單機差多少？1月非學生怎麼買最省？",
      "a": "1月 RRP 同容量 +KBD 鍵盤組統一加 $3,100（例：Wi-Fi 256G 單機 $46,490 / 鍵盤組 $49,590）；非學生用 Members 折 $2,500 比 1月現折 $2,000 再省 $500，且可併用舊換新加碼與星讚禮。"
    }
  },
  {
    "id": "tab-s12-plus",
    "tags": [
      "附 S Pen",
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-x840nzsebri/gallery/tw-galaxy-tab-s12-plus-sm-x840-sm-x840nzsebri-thumb-554547590?$Q90_330_330_F_PNG$",
    "category": "平板",
    "series": "旗艦平板",
    "name": "Galaxy Tab S12+",
    "compareWith": "Tab S10+",
    "rrpFrom": "$39,490 起",
    "rrpNote": "Wi-Fi 12+256G",
    "rrpTiers": [
      {
        "spec": "Wi-Fi 12+256G",
        "price": "$39,490"
      },
      {
        "spec": "5G 12+256G",
        "price": "$43,990"
      },
      {
        "spec": "Wi-Fi 12+512G",
        "price": "$45,490"
      },
      {
        "spec": "5G 12+512G",
        "price": "$49,990"
      }
    ],
    "tagline": "12.6吋黃金比例大螢幕，比 Ultra 更輕巧好帶，一樣搭最新天璣 9500。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "MediaTek Dimensity 9500"
      },
      {
        "label": "螢幕",
        "value": "12.6\" Dynamic AMOLED 2X (120Hz)"
      },
      {
        "label": "電池",
        "value": "10,600mAh（續航最長 21小時）"
      },
      {
        "label": "厚度 / 防護",
        "value": "約 5.3mm / 隨附 S Pen / IP68"
      }
    ],
    "highlights": [
      "12.6吋攜帶與視野最佳平衡：塞進公事包或背包剛剛好，比 14.6吋更適合通勤帶出門。",
      "最新天璣 9500＋升級散熱：效能與 AI 助理速度與 Tab S12 Ultra 完全同級。",
      "10,600mAh 電池（最長 21小時）＋IP68：全天筆記與會議不斷電。"
    ],
    "vsPrev": [
      "處理器由天璣 9300+ → 天璣 9500，效能與 NPU 大幅躍升。",
      "機身更薄（約 5.6mm → 5.3mm），電池由 10,090mAh → 10,600mAh。",
      "螢幕峰值亮度與抗反射升級，磁吸接點與周邊配件調整（舊款鍵盤套不共用）。"
    ],
    "faq": {
      "q": "Tab S12+ 跟 S12 Ultra 差 $7,000 怎麼選？",
      "a": "主要放在定點辦公、繪圖或追求最大螢幕選 S12 Ultra；常背出門咖啡廳／上課選 S12+。"
    }
  },
  {
    "id": "tab-s11-ultra",
    "tags": [
      "附 S Pen",
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-x930nzaebri/gallery/tw-galaxy-tab-s11-ultra-sm-x930-562467-sm-x930nzaebri-thumb-548741926?$Q90_330_330_F_PNG$",
    "category": "平板",
    "series": "旗艦平板",
    "name": "Galaxy Tab S11 Ultra",
    "compareWith": "Tab S10 Ultra",
    "rrpFrom": "依門市公告為主",
    "rrpNote": "1月 RRP 未列",
    "rrpTiers": [],
    "tagline": "14.6吋、5.1mm 超薄機身搭配 1,600 nits 高亮度大螢幕，預算友善的前代大尺寸旗艦。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "MediaTek Dimensity 9400+"
      },
      {
        "label": "螢幕",
        "value": "14.6\" Dynamic AMOLED 2X (120Hz, 1,600 nits)"
      },
      {
        "label": "電池 / 快充",
        "value": "11,600mAh (45W 快充)"
      },
      {
        "label": "厚度 / 重量",
        "value": "5.1mm / 約 692g"
      },
      {
        "label": "配件 / 防護",
        "value": "隨附 IP68 S Pen / IP68 防塵防水"
      }
    ],
    "highlights": [
      "5.1mm 超薄＋692g 輕巧大尺寸：14.6吋大平板依然纖薄好拿，邊框僅 5.2mm。",
      "1,600 nits 峰值亮度＋抗反射：戶外強光或窗邊閱讀、追 HDR 影片依然清晰通透。",
      "天璣 9400+ ＋完整 Galaxy AI & DeX：支援 microSD 最高 2TB 擴充，多工依然強悍。"
    ],
    "vsPrev": [
      "處理器由天璣 9300+ → 天璣 9400+。",
      "機身更薄更輕（5.4mm → 5.1mm、718g → 692g）。",
      "峰值亮度大幅提升（930 nits → 1,600 nits）。"
    ],
    "faq": {
      "q": "跟新款 Tab S12 Ultra 怎麼比？",
      "a": "兩者螢幕尺寸與電池相同，主要差在處理器（天璣 9400+ vs 9500）與 1月購機活動／贈品資格。"
    }
  },
  {
    "id": "tab-s11",
    "tags": [
      "附 S Pen",
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-x730nzaebri/gallery/tw-galaxy-tab-s11-sm-x730-sm-x730nzaebri-thumb-548669749?$Q90_330_330_F_PNG$",
    "category": "平板",
    "series": "旗艦平板",
    "name": "Galaxy Tab S11",
    "compareWith": "Tab S9（前代標準旗艦）",
    "rrpFrom": "$31,990 起",
    "rrpNote": "Wi-Fi 12+128G",
    "rrpTiers": [
      {
        "spec": "Wi-Fi 12+128G",
        "price": "$31,990"
      },
      {
        "spec": "Wi-Fi 12+256G",
        "price": "$34,990"
      },
      {
        "spec": "5G 12+128G",
        "price": "$36,990"
      },
      {
        "spec": "5G 12+256G",
        "price": "$39,990"
      }
    ],
    "tagline": "唯一 11吋輕巧 AMOLED 旗艦平板，單手追劇、做筆記毫無負擔。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "MediaTek Dimensity 9400+"
      },
      {
        "label": "螢幕",
        "value": "11.0\" Dynamic AMOLED 2X (2560×1600, 120Hz, 1,600 nits)"
      },
      {
        "label": "電池 / 快充",
        "value": "8,400mAh (45W 快充)"
      },
      {
        "label": "容量 / 擴充",
        "value": "12GB + 128/256GB（microSD 最高 2TB）"
      },
      {
        "label": "配件 / 防護",
        "value": "隨附 IP68 S Pen / IP68 防塵防水"
      }
    ],
    "highlights": [
      "11吋小巧旗艦 AMOLED：色彩與黑位比 FE/Lite 的 LCD 面板明顯更細緻通透。",
      "同級旗艦天璣 9400+ ＋12GB RAM：小尺寸依然保有頂級遊戲、繪圖與 Galaxy AI 體驗。",
      "全機＋S Pen 皆 IP68 防塵防水：泡澡追劇或戶外寫筆記更安心。"
    ],
    "vsPrev": [
      "（註：Tab S10 系列未推出標準 11吋款）處理器跨級升級為天璣 9400+。",
      "峰值亮度達 1,600 nits，且 microSD 擴充最高支援至 2TB。"
    ],
    "faq": {
      "q": "Tab S11 還是 Tab S10 FE？",
      "a": "兩者都是約 11吋，但 S11 是 AMOLED + 天璣 9400+ 旗艦晶片 + 12GB RAM，適合重度繪圖與追劇；重視預算的顧客選 Tab S10 FE。"
    }
  },
  {
    "id": "tab-s10-fe-plus",
    "tags": [
      "附 S Pen",
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-x620nzaebri/gallery/tw-galaxy-tab-s10-fe-plus-sm-x626-sm-x620nzaebri-thumb-545655272?$Q90_330_330_F_PNG$",
    "category": "平板",
    "series": "FE / Lite 平板",
    "name": "Galaxy Tab S10 FE+",
    "compareWith": "Tab S9 FE+",
    "rrpFrom": "$23,490 起",
    "rrpNote": "Wi-Fi 8+128G",
    "rrpTiers": [
      {
        "spec": "Wi-Fi 8+128G",
        "price": "$23,490"
      },
      {
        "spec": "5G 8+128G",
        "price": "$26,490"
      },
      {
        "spec": "Wi-Fi 12+256G",
        "price": "$27,490"
      }
    ],
    "tagline": "FE 系列歷來最大 13.1吋螢幕＋IP68 防水＋盒裝直接送 S Pen，學生與辦公高 CP 值。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Exynos 1580"
      },
      {
        "label": "螢幕",
        "value": "13.1\" WQXGA+ TFT LCD (90Hz)"
      },
      {
        "label": "電池 / 快充",
        "value": "10,900mAh (45W 快充)"
      },
      {
        "label": "容量 / 擴充",
        "value": "8/12GB + 128/256GB（microSD 2TB）"
      },
      {
        "label": "相機 / 防護",
        "value": "前 1,200萬 / 後 1,300萬 / IP68 / 隨附 S Pen"
      }
    ],
    "highlights": [
      "13.1吋超大螢幕（FE 歷來最大）：同時看講義＋寫筆記分割視窗空間超寬敞。",
      "10,900mAh 超大電池＋45W 快充：上課一整天不帶行動電源也撐得住。",
      "IP68 防水＋隨附 S Pen＋Samsung DeX：實用功能一次給齊，價格只需旗艦約一半。"
    ],
    "vsPrev": [
      "螢幕由 12.4吋 → 13.1吋，邊框更窄。",
      "處理器由 Exynos 1380 → Exynos 1580，效能與多工明顯提升。",
      "電池由 10,090mAh → 10,900mAh，並導入搜尋圈、物件橡皮擦等 Galaxy AI 功能。"
    ],
    "faq": {
      "q": "FE+ 的 S Pen 需要充電嗎？",
      "a": "不用（磁吸收納、無藍牙遙控功能），隨時拿起來就能寫。"
    }
  },
  {
    "id": "tab-s10-fe",
    "tags": [
      "附 S Pen",
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-x520nlbabri/gallery/tw-galaxy-tab-s10-fe-sm-x526-sm-x520nlbabri-thumb-545654759?$Q90_330_330_F_PNG$",
    "category": "平板",
    "series": "FE / Lite 平板",
    "name": "Galaxy Tab S10 FE",
    "compareWith": "Tab S9 FE",
    "rrpFrom": "$17,490 起",
    "rrpNote": "Wi-Fi 8+128G",
    "rrpTiers": [
      {
        "spec": "Wi-Fi 8+128G",
        "price": "$17,490"
      },
      {
        "spec": "5G 8+128G",
        "price": "$20,490"
      },
      {
        "spec": "Wi-Fi 12+256G",
        "price": "$21,490"
      }
    ],
    "tagline": "不到一萬八就享有 IP68 防水、45W 快充與隨附 S Pen 的全能國民平板。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Exynos 1580"
      },
      {
        "label": "螢幕",
        "value": "10.9\" WUXGA+ LCD (90Hz/120Hz 依市場版本標示)"
      },
      {
        "label": "電池 / 快充",
        "value": "8,000mAh (45W 快充)"
      },
      {
        "label": "容量 / 擴充",
        "value": "8/12GB + 128/256GB（microSD 2TB）"
      },
      {
        "label": "配件 / 防護",
        "value": "隨附 S Pen / IP68 防塵防水"
      }
    ],
    "highlights": [
      "全能中階價位：日常筆記、追劇、視訊會議與輕度剪輯都順暢。",
      "IP68 防塵防水＋45W 快充：同價位平板少見的高防護與快充規格。",
      "盒裝附贈 S Pen＋支援 Samsung DeX：開箱即用，不必再額外花錢買筆。"
    ],
    "vsPrev": [
      "處理器由 Exynos 1380 → Exynos 1580，反應速度更有感。",
      "新增 Galaxy AI 功能（搜尋圈、物件橡皮擦等），並支援 microSD 最高 2TB 擴充。"
    ],
    "faq": {
      "q": "Tab S10 FE 跟 S10 FE+ 差 $6,000 怎麼挑？",
      "a": "差在螢幕（10.9\" vs 13.1\"）與電池（8,000 vs 10,900mAh），常手持或放小包包選 FE，放桌面做筆記／分割視窗選 FE+。"
    }
  },
  {
    "id": "tab-s10-lite",
    "tags": [
      "附 S Pen"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/sm-x400nzaebri/gallery/tw-galaxy-tab-s10-lite-sm-x406-sm-x400nzaebri-thumb-548546538?$Q90_330_330_F_PNG$",
    "category": "平板",
    "series": "FE / Lite 平板",
    "name": "Galaxy Tab S10 Lite",
    "compareWith": "Tab S6 Lite (2024)",
    "rrpFrom": "$13,490 起",
    "rrpNote": "Wi-Fi 6+128G",
    "rrpTiers": [
      {
        "spec": "Wi-Fi 6+128G",
        "price": "$13,490"
      },
      {
        "spec": "5G 6+128G",
        "price": "$15,490"
      },
      {
        "spec": "Wi-Fi 8+256G",
        "price": "$16,490"
      }
    ],
    "tagline": "預算一萬三就能入手，盒裝直接附 S Pen 的超值學生入門平板。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Exynos 1380"
      },
      {
        "label": "螢幕",
        "value": "10.9\" WUXGA+ TFT LCD (90Hz, 600 nits)"
      },
      {
        "label": "電池 / 快充",
        "value": "8,000mAh (25W 快充)"
      },
      {
        "label": "容量 / 擴充",
        "value": "6/8GB + 128/256GB（microSD 2TB）"
      },
      {
        "label": "配件",
        "value": "隨附 S Pen"
      }
    ],
    "highlights": [
      "價格親民卻隨附 S Pen：學生上課抄筆記、圈重點 CP 值極高。",
      "90Hz 螢幕＋Vision Booster (600 nits)：滑動順暢且明亮，適合閱讀電子書與看線上課程。",
      "8,000mAh 大電池＋microSD 2TB：續航夠用、儲存擴充彈性大。"
    ],
    "vsPrev": [
      "螢幕由 10.4吋 (60Hz) → 10.9吋 (90Hz)，視野更大更流暢。",
      "處理器升級 Exynos 1380、電池由 7,040mAh → 8,000mAh、充電 15W → 25W。"
    ],
    "faq": {
      "q": "Tab S10 Lite 跟 Tab S10 FE 差 $4,000 怎麼比？",
      "a": "差在處理器（Exynos 1380 vs 1580）、快充（25W vs 45W）與防水（無 IP68 vs 有 IP68）。"
    }
  },
  {
    "id": "watch-ultra-2",
    "tags": [
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/f2607/gallery/tw-galaxy-watch-ultra2-l710-sm-l715fzsabri-thumb-553863404?$Q90_330_330_F_PNG$",
    "category": "穿戴",
    "series": "智慧手錶",
    "name": "Galaxy Watch Ultra 2",
    "compareWith": "Watch Ultra (2025)",
    "rrpFrom": "$22,900",
    "rrpNote": "單一規格",
    "rrpTiers": [
      {
        "spec": "單一規格",
        "price": "$22,900"
      }
    ],
    "tagline": "全球最亮 5,000 nits 螢幕＋專業深潛認證＋60小時續航的極限戶外旗艦手錶。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon Wear Elite"
      },
      {
        "label": "螢幕",
        "value": "1.52\" 螢幕（5,000 nits 峰值亮度）"
      },
      {
        "label": "電池 / 續航",
        "value": "800mAh（最長 60小時、約 30分鐘充至 40%）"
      },
      {
        "label": "材質 / 防護",
        "value": "鈦金屬錶殼 / IP69K / 10ATM / EN13319 潛水認證"
      }
    ],
    "highlights": [
      "最高 5,000 nits 亮度螢幕：強烈陽光、雪地或戶外越野跑依然清晰易讀。",
      "800mAh 最大電池＋60小時續航：支援快充（約 30分鐘充至 40%），多日行程免帶充電器。",
      "專業級防護與越野運動功能：EN13319 專業潛水認證（支援約 40公尺水下）、IP69K / 10ATM、GPX 路線載入與補水提醒。"
    ],
    "vsPrev": [
      "處理器升級 Snapdragon Wear Elite，機身更輕薄服貼。",
      "電池由 590mAh → 800mAh，螢幕亮度由 3,000 nits → 5,000 nits。",
      "防護再升級，新增 EN13319 專業潛水認證與 IP69K。"
    ],
    "faq": {
      "q": "一般人需要買到 Ultra 2 嗎？",
      "a": "有越野跑、潛水、長距離登山或極度討厭天天充電的客群推 Ultra 2；純日常通勤與睡覺配戴推輕薄的 Watch9。"
    }
  },
  {
    "id": "watch-9",
    "tags": [
      "IP68+ 防水"
    ],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/f2607/gallery/tw-galaxy-watch9-l340-sm-l340nzkabri-thumb-553863628?$Q90_330_330_F_PNG$",
    "category": "穿戴",
    "series": "智慧手錶",
    "name": "Galaxy Watch9",
    "compareWith": "Watch8",
    "rrpFrom": "$12,900 起",
    "rrpNote": "BT 40mm",
    "rrpTiers": [
      {
        "spec": "BT 40mm",
        "price": "$12,900"
      },
      {
        "spec": "BT 44mm",
        "price": "$13,900"
      },
      {
        "spec": "LTE 40mm",
        "price": "$14,900"
      },
      {
        "spec": "LTE 44mm",
        "price": "$15,900"
      }
    ],
    "tagline": "更貼手、更好戴的日常健康管家，40mm 小錶電量提升 20%。",
    "keySpecs": [
      {
        "label": "處理器",
        "value": "Snapdragon Wear Elite"
      },
      {
        "label": "螢幕",
        "value": "1.5\" / 1.3\" 螢幕（最高 3,000 nits）"
      },
      {
        "label": "電池",
        "value": "40mm 390mAh / 44mm 約 449mAh"
      },
      {
        "label": "系統 / 防護",
        "value": "Wear OS 7 / One UI Watch 9 (整合 Gemini) / IP68 / 5ATM"
      }
    ],
    "highlights": [
      "全新 Vitals（生命徵象）與心肺負荷追蹤：睡眠持續追蹤心率、血氧、體溫、呼吸頻率與 HRV，並提供每日心血管負荷評估。",
      "Snapdragon Wear Elite＋瞬扣錶帶：效能與省電表現更佳，錶帶貼合度提升讓健康感測更精準。",
      "40mm 電量有感升級：小錶款電池由 325mAh 提升至 390mAh，改善一日一充焦慮。"
    ],
    "vsPrev": [
      "處理器由 Exynos W1000 → Snapdragon Wear Elite。",
      "40mm 電池提升約 20%（325mAh → 390mAh）；44mm 微升至約 449mAh。",
      "系統升級 Wear OS 7 / One UI Watch 9（整合 Gemini），新增 Vitals、Heart Health Score 與瞬扣錶帶。"
    ],
    "faq": {
      "q": "Watch9 BT 跟 LTE 怎麼選？",
      "a": "LTE 版（+$2,000）可獨立通話與接收訊息，外出跑步不用帶手機；平常手機都在身邊選 BT 版即可。"
    }
  },
  {
    "id": "buds-4-pro",
    "tags": [],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/s2602/gallery/tw-galaxy-buds4-r640-sm-r640nzwabri-thumb-551069059?$Q90_330_330_F_PNG$",
    "category": "穿戴",
    "series": "無線耳機",
    "name": "Galaxy Buds4 Pro",
    "compareWith": "Buds3 Pro",
    "rrpFrom": "$7,490",
    "rrpNote": "單一規格",
    "rrpTiers": [
      {
        "spec": "單一規格",
        "price": "$7,490"
      }
    ],
    "tagline": "全新金屬切割耳機柄＋上掀透明盒，音質、降噪與 IP57 防水規格齊全的入耳旗艦。",
    "keySpecs": [
      {
        "label": "配戴 / 防護",
        "value": "入耳式（S/M/L 耳塞）/ IP57"
      },
      {
        "label": "單體 / 音訊",
        "value": "雙路揚聲器（低音擴大 19.8%＋獨立高音＋雙擴大機）/ 24-bit Hi-Fi"
      },
      {
        "label": "降噪",
        "value": "ANC 2.0（語音偵測 / 警笛偵測）"
      },
      {
        "label": "續航",
        "value": "開 ANC 6h / 總 26h（關 ANC 7h / 30h）"
      }
    ],
    "highlights": [
      "雙路揚聲器＋24-bit Hi-Fi 無失真音質：低音單體振膜面積較前代擴大 19.8%，細節層次更豐富。",
      "ANC 2.0 智慧降噪＋安全偵測：支援語音偵測與警笛偵測，聽到呼喚或救護車會自動切換環境音。",
      "IP57 高防護＋16kHz 超寬頻通話：嘈雜街頭通話更清晰，雨天或流汗運動更放心。"
    ],
    "vsPrev": [
      "外觀全面改版：金屬切割耳機柄＋內凹式捏合觸控區＋上掀式透明充電盒。",
      "低音單體面積擴大 19.8%，升級 ANC 2.0 與 16kHz 超寬頻通話麥克風。",
      "深度整合 Galaxy AI 即時翻譯與 360度頭部追蹤。"
    ],
    "faq": {
      "q": "Buds4 Pro 跟 Buds4 怎麼推薦？",
      "a": "追求最強降噪、入耳式隔音、Hi-Fi 音質與 IP57 選 Pro；不喜歡塞耳道、重視輕盈配戴與預算選 Buds4。"
    }
  },
  {
    "id": "buds-4",
    "tags": [],
    "image": "https://images.samsung.com/is/image/samsung/p6pim/tw/s2602/gallery/tw-galaxy-buds4-r540-sm-r540nzwabri-thumb-551069218?$Q90_330_330_F_PNG$",
    "category": "穿戴",
    "series": "無線耳機",
    "name": "Galaxy Buds4",
    "compareWith": "Buds3",
    "rrpFrom": "$5,190",
    "rrpNote": "單一規格",
    "rrpTiers": [
      {
        "spec": "單一規格",
        "price": "$5,190"
      }
    ],
    "tagline": "不喜歡塞入耳道的開放式配戴，這次也下放環境音與智慧主動式降噪。",
    "keySpecs": [
      {
        "label": "配戴 / 防護",
        "value": "開放式（無耳塞套）/ IP54"
      },
      {
        "label": "單體",
        "value": "11mm 單動圈動態驅動單體"
      },
      {
        "label": "降噪",
        "value": "智慧主動式降噪 (Adaptive ANC)＋環境音模式"
      },
      {
        "label": "續航",
        "value": "開 ANC 5h / 總 24h（關 ANC 6h / 30h）"
      }
    ],
    "highlights": [
      "開放式舒適久戴：無耳塞壓迫感，適合長時間辦公、視訊與日常通勤。",
      "首度下放環境音模式＋智慧主動式降噪 (Adaptive ANC)：開放式設計也能兼顧基本消噪與聽取周遭人聲。",
      "全新透明盒外觀＋Galaxy AI 生態：支援即時翻譯、語音助理與 360度環繞音訊。"
    ],
    "vsPrev": [
      "外觀改為金屬切割耳機柄＋內凹觸控區＋上掀式透明充電盒。",
      "低音單體放大（比前代大約 19.8%）、首度下放環境音模式。",
      "通話升級 16kHz 超寬頻規格，嘈雜環境收音更清楚。"
    ],
    "faq": {
      "q": "Buds4 電池可以用一整天嗎？",
      "a": "關 ANC 單次 6小時、搭充電盒最長 30小時；開 ANC 單次 5小時、搭充電盒 24小時，日常通勤絕對夠用。"
    }
  }
];
