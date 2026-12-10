function doGet() {

  var projectConfig = PROJECT_CONFIG;
  var userConfig = USER_CONFIG;
  var categoryConfig = CATEGORY_CONFIG;

  var template = HtmlService.createTemplateFromFile('main');
  template.projectConfig = projectConfig;
  template.userConfig = userConfig;
  template.categoryConfig = categoryConfig;
  template.isIndividual = getAppMode() === 'individual';
  template.categoryConfigJson = toScriptJson(categoryConfig);
  template.suggestionsJson = toScriptJson(getExpenseSuggestions());
  template.paymentMethodsJson = toScriptJson(PAYMENT_METHOD_CONFIG);
  template.cardsJson = toScriptJson(CARD_CONFIG);
  template.appConfigJson = toScriptJson({
    userA: userConfig.userA,
    userB: userConfig.userB,
    sheetUrl: projectConfig.sheetUrl,
    mode: getAppMode(),
    owner: userConfig.owner || ''
  });

  // Apps Script serves the page inside an iframe and ignores <meta name="viewport">
  // in the HTML, so it must be set here for the page to fit phone screens.
  return template.evaluate()
    .setTitle(projectConfig.projectName)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

// Inserts another HTML file (styles.html, scripts.html) into main.html
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// "shared" (default) or "individual"; set APP_MODE in the config
function getAppMode() {
  return typeof APP_MODE !== 'undefined' && APP_MODE === 'individual' ? 'individual' : 'shared';
}

// Sheet tab names; SHEET_CONFIG in the config overrides the defaults
function getSheetNames() {
  var config = typeof SHEET_CONFIG !== 'undefined' ? SHEET_CONFIG : {};
  return {
    expenses: config.expenses || 'Lista de Despesas',
    history: config.history || 'Historico de Adição'
  };
}
var SUGGESTION_SCAN_ROWS = 1000;

// Column layout (1-based) of the expense sheet
var COL_ID = 13;          // M: entry id, used to edit/delete
var COL_UPDATED_BY = 14;  // N
var COL_UPDATED_AT = 15;  // O
var COL_PAYMENT_METHOD = 16; // P (Q = card)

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
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(getSheetNames().expenses);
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

// Columns A:J, shared by add and edit
function buildExpenseValues(payload) {
  return [payload.expenseDate, payload.expense, payload.category, payload.subcategory, payload.cost, payload.paidBy, payload.percentUserA, payload.percentUserB, payload.userAPaid, payload.userBPaid];
}

function withScriptLock(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

// Row number of the entry with this id in the expense sheet
function findRowById(sheet, id) {
  if (!id) throw new Error('Lançamento sem identificador.');
  var lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    var cell = sheet.getRange(2, COL_ID, lastRow - 1, 1)
      .createTextFinder(String(id))
      .matchEntireCell(true)
      .findNext();
    if (cell) return cell.getRow();
  }
  throw new Error('Lançamento não encontrado na planilha (pode ter sido apagado ou movido).');
}

function addRow(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var expenseSheet = getSheetOrThrow(ss, getSheetNames().expenses);
  var historySheet = getSheetOrThrow(ss, getSheetNames().history);

  var id = Utilities.getUuid();
  var row = buildExpenseValues(payload).concat([
    getCurrentUserEmail(), new Date(), id,   // K:M
    '', '',                                  // N:O updated by/at
    payload.paymentMethod, payload.card      // P:Q
  ]);

  // Prevent two simultaneous submissions from interleaving rows
  withScriptLock(function() {
    expenseSheet.appendRow(row);
    historySheet.appendRow(row);
  });
  return id;
}

// Edits an entry in the expense sheet. The history sheet keeps the original.
function updateRow(id, payload) {
  var sheet = getSheetOrThrow(SpreadsheetApp.getActiveSpreadsheet(), getSheetNames().expenses);
  withScriptLock(function() {
    var rowNumber = findRowById(sheet, id);
    var values = buildExpenseValues(payload);
    sheet.getRange(rowNumber, 1, 1, values.length).setValues([values]);
    sheet.getRange(rowNumber, COL_UPDATED_BY, 1, 2).setValues([[getCurrentUserEmail(), new Date()]]);
    sheet.getRange(rowNumber, COL_PAYMENT_METHOD, 1, 2).setValues([[payload.paymentMethod, payload.card]]);
  });
}

// Removes an entry from the expense sheet. The history sheet keeps the original.
function deleteRow(id) {
  var sheet = getSheetOrThrow(SpreadsheetApp.getActiveSpreadsheet(), getSheetNames().expenses);
  withScriptLock(function() {
    sheet.deleteRow(findRowById(sheet, id));
  });
}
