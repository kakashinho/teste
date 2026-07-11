
/**
 * @file Main.gs
 * @description Ponto de entrada da aplicação, controla a interface e a comunicação entre frontend e backend.
 */

/**
 * Função acionada automaticamente quando a planilha é aberta.
 * Cria um menu personalizado na interface do Google Sheets.
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Análise de Balança Comercial')
      .addItem('Abrir Ferramenta de Análise', 'showSidebar')
      .addToUi();
  Logger.log('Menu customizado "Análise de Balança Comercial" criado.');
}

/**
 * Exibe a barra lateral com a interface HTML da aplicação.
 */
function showSidebar() {
  const htmlOutput = HtmlService.createHtmlOutputFromFile('Interface')
      .setTitle('Análise de Balança Comercial')
      .setWidth(300); // Largura padrão da barra lateral, pode ser ajustada.
  SpreadsheetApp.getUi().showSidebar(htmlOutput);
  Logger.log('Barra lateral "Análise de Balança Comercial" aberta.');
}

/**
 * Retorna os dados de referência das regiões (microrregiões e seus municípios).
 * Este JSON é definido em Dados.gs.
 * @returns {string} Um JSON string com a estrutura de regiões e municípios.
 */
function getRegionsData() {
  // Acessa a constante REGIOES_MUNICIPIOS definida em Dados.gs
  return JSON.stringify(Dados.REGIOES_MUNICIPIOS);
}

/**
 * Retorna os dados de referência dos municípios (código IBGE, nome, nome abreviado).
 * Este JSON é definido em Dados.gs.
 * @returns {string} Um JSON string com a lista de municípios.
 */
function getMunicipiosData() {
  // Acessa a constante MUNICIPIOS_REFERENCIA definida em Dados.gs
  return JSON.stringify(Dados.MUNICIPIOS_REFERENCIA.map(function(m) {
    return { CO_MUN_GEO: m.CO_MUN_GEO, NO_MUN: m.NO_MUN, NO_MUN_MIN: m.NO_MUN_MIN };
  }));
}

/**
 * Processa a seleção do usuário vinda da interface e delega a lógica de negócios
 * para o arquivo Dados.gs.
 * @param {Object} selection Um objeto contendo todas as seleções do usuário na interface.
 * @returns {Object} Um objeto contendo os dados processados para o gráfico ou uma mensagem de erro.
 */
function processSelection(selection) {
  try {
    Logger.log('Seleção recebida para processamento: ' + JSON.stringify(selection));

    // A lógica principal de processamento está em Dados.gs
    // Verifica se a operação é 'Importação' e, se for, retorna mensagem de não disponível
    if (selection.operationType === 'Importação') {
      return { success: false, message: "Dados de Importação ainda não disponíveis. Selecione Exportação." };
    }

    const result = Dados.processSelection(selection);
    return result; // result já é um objeto com success/message/data

  } catch (e) {
    Logger.log('Erro ao processar seleção: ' + e.message + ' Stack: ' + e.stack);
    return { success: false, message: `Erro ao gerar análise: ${e.message}. Consulte o log para detalhes.` };
  }
}