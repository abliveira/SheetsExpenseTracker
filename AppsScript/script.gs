function doGet() {

  var projectConfig = PROJECT_CONFIG;
  var userConfig = USER_CONFIG;
  var categoryConfig = CATEGORY_CONFIG;
  
  var template = HtmlService.createTemplateFromFile('main');
  template.projectConfig = projectConfig;
  template.userConfig = userConfig;
  template.categoryConfig = categoryConfig;
  template.categoryConfigJson = JSON.stringify(categoryConfig);
  
  return template.evaluate();
}

function addRow(payload) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var sheet1 = ss.getSheetByName('Lista de Despesas');
  sheet1.appendRow([payload.expenseDate, payload.expense, payload.category, payload.subcategory, payload.cost, payload.paidBy, payload.percentUserA, payload.percentUserB, payload.userAPaid, payload.userBPaid]);
  
  var sheet2 = ss.getSheetByName('Historico de Adição');
  sheet2.appendRow([payload.expenseDate, payload.expense, payload.category, payload.subcategory, payload.cost, payload.paidBy, payload.percentUserA, payload.percentUserB, payload.userAPaid, payload.userBPaid]);
}
