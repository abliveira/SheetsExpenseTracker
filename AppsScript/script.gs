function doGet() {

  var projectConfig = PROJECT_CONFIG;
  var userConfig = USER_CONFIG;
  var categoryConfig = CATEGORY_CONFIG;

  var template = HtmlService.createTemplateFromFile('main');
  template.projectConfig = projectConfig;
  template.userConfig = userConfig;
  template.categoryConfig = categoryConfig;
  // Escape "<" so the JSON can be safely embedded inside a <script> tag
  template.categoryConfigJson = JSON.stringify(categoryConfig).replace(/</g, '\\u003c');

  return template.evaluate();
}

var EXPENSE_SHEET_NAME = 'Lista de Despesas';
var HISTORY_SHEET_NAME = 'Historico de Adição';

function getSheetOrThrow(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    throw new Error('A aba "' + name + '" não foi encontrada.');
  }
  return sheet;
}

function addRow(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var expenseSheet = getSheetOrThrow(ss, EXPENSE_SHEET_NAME);
  var historySheet = getSheetOrThrow(ss, HISTORY_SHEET_NAME);

  var row = [payload.expenseDate, payload.expense, payload.category, payload.subcategory, payload.cost, payload.paidBy, payload.percentUserA, payload.percentUserB, payload.userAPaid, payload.userBPaid];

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
