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
