function doGet() {

  var projectConfig = PROJECT_CONFIG;
  var userConfig = USER_CONFIG;
  var categoryConfig = CATEGORY_CONFIG;

  var template = HtmlService.createTemplateFromFile('main');
  template.projectConfig = projectConfig;
  template.userConfig = userConfig;
  template.categoryConfig = categoryConfig;
  template.categoryConfigJson = toScriptJson(categoryConfig);
  template.suggestionsJson = toScriptJson(getExpenseSuggestions());

  return template.evaluate();
}

var EXPENSE_SHEET_NAME = 'Lista de Despesas';
var HISTORY_SHEET_NAME = 'Historico de Adição';
var SUGGESTION_SCAN_ROWS = 1000;

// JSON that can be safely embedded inside a <script> tag
function toScriptJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function getSheetOrThrow(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    throw new Error('A aba "' + name + '" não foi encontrada.');
  }
  return sheet;
}

/**
 * Most recent category/subcategory used for each expense name,
 * newest first. Used to autocomplete the expense field.
 */
function getExpenseSuggestions() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(EXPENSE_SHEET_NAME);
  if (!sheet) return [];
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  var firstRow = Math.max(2, lastRow - SUGGESTION_SCAN_ROWS + 1);
  // Columns B:D = expense, category, subcategory
  var values = sheet.getRange(firstRow, 2, lastRow - firstRow + 1, 3).getValues();

  var seen = {};
  var suggestions = [];
  for (var i = values.length - 1; i >= 0; i--) {
    var name = String(values[i][0]).trim();
    var key = name.toLowerCase();
    if (!name || seen[key]) continue;
    seen[key] = true;
    suggestions.push({ name: name, category: String(values[i][1]), subcategory: String(values[i][2]) });
  }
  return suggestions;
}

/**
 * E-mail of the person using the app. Only available when the web app is
 * deployed to run as "User accessing the web app" (or within the same
 * Google Workspace domain); otherwise Google returns an empty string.
 */
function getCurrentUserEmail() {
  try {
    return Session.getActiveUser().getEmail() || 'desconhecido';
  } catch (e) {
    return 'desconhecido';
  }
}

function addRow(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var expenseSheet = getSheetOrThrow(ss, EXPENSE_SHEET_NAME);
  var historySheet = getSheetOrThrow(ss, HISTORY_SHEET_NAME);

  var row = [payload.expenseDate, payload.expense, payload.category, payload.subcategory, payload.cost, payload.paidBy, payload.percentUserA, payload.percentUserB, payload.userAPaid, payload.userBPaid,
    getCurrentUserEmail(), new Date()];

  // Prevent two simultaneous submissions from interleaving rows
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    expenseSheet.appendRow(row);
    historySheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
}
