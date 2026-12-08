/*
 * ============================================================
 *  CONFIGURAÇÃO DA CALCULADORA — edite só este arquivo
 * ============================================================
 *  Tudo o que muda de pessoa para pessoa ou de fornecedor para
 *  fornecedor fica aqui. As páginas leem estes dados.
 */
window.CONFIG = {

  // ---------- Seus dados ----------
  consultor: {
    nome: 'Seu Nome',                    // aparece no topo e na mensagem do WhatsApp
    titulo: 'Consultor de energia',      // ex.: "Consultor de energia e contador"
    whatsapp: '5521900000000',           // DDI + DDD + número, só dígitos
    instagram: 'seuinstagram',           // sem @ (deixe '' para esconder)
  },

  // Endereço do site depois de publicado (usado no botão "Enviar para alguém")
  site: 'https://sua-calculadora.vercel.app',

  // Enquanto for false, a página mostra um aviso de que os percentuais
  // são provisórios. Troque para true SÓ depois de colocar a tabela
  // oficial do(s) fornecedor(es) abaixo.
  tabelaConfirmada: false,

  // Data da tabela de descontos (aparece no rodapé)
  dataTabela: 'dez/2026',

  // Seções opcionais
  mostrarSejaConsultor: false,     // seção "Seja consultor" (só se você tiver equipe/indicação de consultores)
  mostrarMercadoLivre: true,       // aviso para empresas com conta a partir de R$ 10 mil

  // ---------- Fornecedores (empresas de geração compartilhada) ----------
  // link: seu LINK DE INDICAÇÃO do portal de parceiro. É ele que garante
  //       que o cliente fique registrado no seu nome e gere comissão.
  //       Enquanto estiver vazio, o botão de cadastro manda para o seu WhatsApp.
  fornecedores: {
    origo:    { nome: 'Órigo Energia',    link: '' },
    desperta: { nome: 'Desperta Energia', link: '' },
  },

  // ---------- Tabela de descontos por estado e distribuidora ----------
  // Cada opção:
  //   dist:     nome da distribuidora
  //   forn:     chave do fornecedor (acima)
  //   tipo:     'fixo'     -> desconto único
  //             'faixa'    -> desconto pela faixa de consumo (faixas abaixo)
  //             'consulta' -> sem número; a pessoa pede análise no WhatsApp
  //   desconto: % (para 'fixo'; em 'faixa' é o valor usado sem o kWh)
  //   faixas:   [[kWh mínimo, %], ...] em ordem crescente (só para 'faixa')
  //   minKwh:   consumo mínimo aceito (opcional)
  //   minConta: valor mínimo da conta em R$ (opcional)
  //   fidelidade: texto (opcional), ex.: '12 meses' ou 'Sem fidelidade'
  //   condicoes: texto livre que aparece embaixo das opções
  //
  // ATENÇÃO: os percentuais abaixo são PROVISÓRIOS. Substitua pela tabela
  // que o fornecedor entregar no portal de parceiro antes de divulgar.
  estados: {
    RJ: {
      nome: 'Rio de Janeiro',
      opcoes: [
        { dist: 'Light', forn: 'origo', tipo: 'fixo', desconto: 10,
          condicoes: 'Percentual a confirmar com a Órigo. Créditos na conta em até 90 dias após a adesão.' },
        { dist: 'Light', forn: 'desperta', tipo: 'fixo', desconto: 10,
          condicoes: 'Percentual a confirmar com a Desperta. Duas faturas (Desperta + distribuidora) e cancelamento com 120 dias de aviso.' },
        { dist: 'Enel Rio', forn: null, tipo: 'consulta',
          condicoes: 'Ainda sem fornecedor cadastrado. Me chame no WhatsApp que eu verifico a melhor opção.' },
        { dist: 'Energisa Minas-Rio', forn: null, tipo: 'consulta',
          condicoes: 'Ainda sem fornecedor cadastrado. Me chame no WhatsApp que eu verifico a melhor opção.' },
      ],
    },
    // Para atender outro estado, copie o bloco acima. Exemplo:
    // MG: { nome: 'Minas Gerais', opcoes: [
    //   { dist: 'Cemig', forn: 'origo', tipo: 'faixa', desconto: 15,
    //     faixas: [[120, 15], [220, 17], [500, 19], [1000, 21]], fidelidade: '12 meses' },
    // ]},
  },
};
