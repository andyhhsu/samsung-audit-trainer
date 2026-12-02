/**
 * ============================================================================
 * 三星門市公告稽核練習系統 - Google 試算表後端 (v3 升級版)
 * ============================================================================
 * 更新說明：
 * 1. 達標標準調整為 100 分（滿分達標）
 * 2. 獨立計算「達標次數 (passCount)」與「總練習次數 (attempts)」，未達標不再計入達標次數
 * 3. 新增「今日是否已作答正式模擬考 (testedToday / todayAttempts / todayPassed)」判斷（Asia/Taipei 時區）
 * 4. 維持「全店高頻錯題 TOP 5（本月累計）」匿名統計
 *
 * 更新步驟：
 * 1. 打開原本的 Google 試算表 >「擴充功能」>「Apps Script」
 * 2. 全選取代為以下程式碼並按 Ctrl+S 存檔
 * 3. 點右上角「部署」>「管理部署作業」> 點編輯鉛筆圖示 > 版本選「建立新版本」> 按「部署」
 *    （部署網址會維持完全相同，不需要修改網頁或 data.js！）
 */

const SHEET_NAME = "成績紀錄";
const PASS_SCORE = 100;
const TIMEZONE = "Asia/Taipei";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["作答時間", "公告月份", "夥伴姓名", "得分", "答對題數", "是否達標", "答錯題號", "作答耗時"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function toTaipeiDateStr(val) {
  if (!val) return "";
  if (val instanceof Date && !isNaN(val.getTime())) {
    return Utilities.formatDate(val, TIMEZONE, "yyyy-MM-dd");
  }
  const str = String(val).trim();
  const m = str.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/);
  if (m) {
    const y = m[1];
    const mo = ("0" + m[2]).slice(-2);
    const d = ("0" + m[3]).slice(-2);
    return `${y}-${mo}-${d}`;
  }
  const parsed = new Date(str);
  if (!isNaN(parsed.getTime())) {
    return Utilities.formatDate(parsed, TIMEZONE, "yyyy-MM-dd");
  }
  return "";
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();
    const now = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd HH:mm:ss");
    const score = Number(data.score) || 0;
    const passThreshold = Number(data.passScore) || PASS_SCORE;
    const passed = score >= passThreshold ? "已達標" : "未達標";
    const wrongIds = Array.isArray(data.wrongIds) && data.wrongIds.length > 0
      ? data.wrongIds.map(id => "#" + id).join(", ")
      : "全對";
    const duration = data.duration || "";

    sheet.appendRow([
      now,
      data.month || "",
      data.name || "未具名",
      score,
      `${data.correct || 0}/${data.total || 10}`,
      passed,
      wrongIds,
      duration
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const targetMonth = (e && e.parameter && e.parameter.month) ? e.parameter.month : "";
    const passThreshold = (e && e.parameter && Number(e.parameter.passScore))
      ? Number(e.parameter.passScore)
      : PASS_SCORE;
    const todayStr = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd");

    const sheet = getOrCreateSheet();
    const rows = sheet.getDataRange().getValues();
    const summary = {};
    const wrongCounts = {};

    for (let i = 1; i < rows.length; i++) {
      const rowDateStr = toTaipeiDateStr(rows[i][0]);
      const rowMonth = String(rows[i][1] || "");
      const name = String(rows[i][2] || "").trim();
      const score = Number(rows[i][3]) || 0;
      const wrongStr = String(rows[i][6] || "");

      if (!name) continue;
      if (targetMonth && rowMonth !== targetMonth) continue;

      if (!summary[name]) {
        summary[name] = {
          name: name,
          attempts: 0,
          passCount: 0,
          passed: false,
          testedToday: false,
          todayAttempts: 0,
          todayPassed: false,
          lastExamDate: ""
        };
      }

      summary[name].attempts += 1;

      if (score >= passThreshold) {
        summary[name].passCount += 1;
        summary[name].passed = true;
      }

      if (rowDateStr === todayStr) {
        summary[name].testedToday = true;
        summary[name].todayAttempts += 1;
        if (score >= passThreshold) {
          summary[name].todayPassed = true;
        }
      }

      if (rowDateStr && rowDateStr > summary[name].lastExamDate) {
        summary[name].lastExamDate = rowDateStr;
      }

      // 統計全店錯題次數（本月累計、不紀錄姓名）
      const matches = wrongStr.match(/#(\d+)/g);
      if (matches) {
        matches.forEach(token => {
          const qid = Number(token.replace("#", ""));
          if (qid > 0) wrongCounts[qid] = (wrongCounts[qid] || 0) + 1;
        });
      }
    }

    const topWrong = Object.keys(wrongCounts)
      .map(id => ({ id: Number(id), count: wrongCounts[id] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return ContentService
      .createTextOutput(JSON.stringify({
        status: "ok",
        version: 3,
        month: targetMonth,
        today: todayStr,
        passScore: passThreshold,
        records: Object.values(summary),
        topWrong: topWrong
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
