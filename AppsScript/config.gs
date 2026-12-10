/**
 * Configuration file (generic example).
 *
 * Your real configuration goes in config.local.gs, with the same structure;
 * it is not committed (*.local.gs in .gitignore). In Apps Script, use its
 * content as config.gs.
 */

var PROJECT_CONFIG = {
  projectName: "Sheets Expense Tracker",
  version: "1.0.0",
  imageUrl: "",
  sheetUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl()
};
 
var USER_CONFIG = {
  userA: "Usuário A",
  userB: "Usuário B"
};

var CATEGORY_CONFIG = [
  {
    name: "Mercado",
    subcategories: ["Compras do mês", "Compras da semana", "Outros"]
  },
  {
    name: "Alimentação",
    subcategories: ["Restaurante", "Delivery", "Lanche", "Outros"]
  },
  {
    name: "Transporte",
    subcategories: ["Combustível", "Transporte público", "Aplicativo", "Estacionamento", "Outros"]
  },
  {
    name: "Casa",
    subcategories: ["Aluguel", "Contas", "Manutenção", "Outros"]
  },
  {
    name: "Lazer",
    subcategories: ["Streaming", "Passeios", "Outros"]
  },
  {
    name: "Saúde",
    subcategories: ["Farmácia", "Consulta", "Outros"]
  },
  {
    name: "Outros",
    subcategories: ["Outros"]
  }
];


var PAYMENT_METHOD_CONFIG = [
  { name: "Pix" },
  { name: "Dinheiro" },
  { name: "Cartão de Débito", usesCard: true },
  { name: "Cartão de Crédito", usesCard: true }
];

// Shown when the payment method has usesCard: true
var CARD_CONFIG = ["Banco A", "Banco B"];

/**
 * App mode
 *   "shared":     expenses split between userA and userB (default)
 *   "individual": personal expenses of USER_CONFIG.owner; the split section
 *                 is hidden and the whole cost is assigned to the owner
 */
var APP_MODE = "shared";

// Sheet tabs the app writes to (both use the same column layout)
var SHEET_CONFIG = {
  expenses: "Lista de Despesas",
  history: "Historico de Adição"
};

/*
 * Individual mode example:
 *
 * var APP_MODE = "individual";
 * var USER_CONFIG = { userA: "Usuário A", userB: "Usuário B", owner: "Usuário B" };
 * var SHEET_CONFIG = { expenses: "Gastos Usuário B", history: "Historico Gastos Usuário B" };
 *
 * Categories may have an empty subcategories list; the subcategory field is
 * then hidden and not required.
 */
