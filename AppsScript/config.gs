/**
 * Configuration file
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
    subcategories: ["Mercado Semanal", "Mercado do Mes", "Mercado de Visitas", "Outros"]
  },
  {
    name: "Refeição",
    subcategories: ["Padaria/Lanchonete", "Restaurante", "Bar", "Delivery", "Outros"]
  },
  {
    name: "Lazer",
    subcategories: ["Streaming", "Parque", "Cinema/Teatro", "Show", "Presentes", "Outros"]
  },
  {
    name: "Transporte",
    subcategories: ["Combustível", "Pedágio", "Fretado", "Estacionamento", "Uber", "Manutenção", "Imposto/Multa", "Seguro", "Outros"]
  },
  {
    name: "Aquisição",
    subcategories: ["Beleza/Cosméticos", "Roupas/Calçados", "Eletrônico", "Livro", "Jogo", "Presentes de casal", "Outros"]
  },
  {
    name: "Aquisição para Casa",
    subcategories: ["Decoração", "Eletrodoméstico", "Móvel", "Utensílio", "Ferramenta/Peças", "Outros"]
  },
  {
    name: "Contas da Casa",
    subcategories: ["Aluguel + Condominio", "Luz", "Internet", "Manutenção", "Gás", "Outros"]
  },
  {
    name: "Viagem",
    subcategories: ["Estadia", "Passagem", "Combustível", "Pedágio", "Estacionamento", "Ingressos", "Alimentação", "Presentes", "Outros"]
  },
  {
    name: "Saúde",
  subcategories: ["Farmácia", "Outros"]
  }
];
