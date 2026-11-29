/**
 * ============================================================================
 * 三星門市公告稽核練習系統 - Google 試算表後端 (v2 升級版)
 * ============================================================================
 * 更新說明：
 * 1. 新增「作答耗時」欄位紀錄（例如：1分28秒）
 * 2. 新增「全店高頻錯題 TOP 5」自動統計（不公開姓名，供網頁顯示與早會帶讀）
 *
 * 更新步驟（若您之前已部署過，想啟用耗時與全店 TOP 5 統計）：
 * 1. 打開原本的 Google 試算表 >「擴充功能」>「Apps Script」
 * 2. 全選取代為以下程式碼並存檔
 * 3. 點右上角「部署」>「管理部署作業」> 點編輯鉛筆圖示 > 版本選「建立新版本」> 按「部署」
 *    （網址會維持完全相同，不需要改 data.js！）
 */

const SHEET_NAME = "成績紀錄";
const PASS_SCORE = 80;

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

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();
    const now = Utilities.formatDate(new Date(), "Asia/Taipei", "yyyy-MM-dd HH:mm:ss");
    const score = Number(data.score) || 0;
    const passed = score >= PASS_SCORE ? "已達標" : "未達標";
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
    const sheet = getOrCreateSheet();
    const rows = sheet.getDataRange().getValues();
    const summary = {};
    const wrongCounts = {};

    for (let i = 1; i < rows.length; i++) {
      const rowMonth = String(rows[i][1] || "");
      const name = String(rows[i][2] || "").trim();
      const score = Number(rows[i][3]) || 0;
      const wrongStr = String(rows[i][6] || "");

      if (!name) continue;
      if (targetMonth && rowMonth !== targetMonth) continue;

      if (!summary[name]) {
        summary[name] = { name: name, attempts: 0, passed: false };
      }
      summary[name].attempts += 1;
      if (score >= PASS_SCORE) {
        summary[name].passed = true;
      }

      // 統計全店錯題次數（不紀錄姓名）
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
        month: targetMonth,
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
