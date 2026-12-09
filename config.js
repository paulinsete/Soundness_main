/*
 * ============================================================
 *  CONFIGURAÇÃO DA CALCULADORA — edite só este arquivo
 * ============================================================
 *  Modelo: consultor independente da ELLO (ellobr.com).
 *  Tudo o que muda de pessoa para pessoa fica aqui.
 */
window.CONFIG = {

  // ---------- Seus dados ----------
  consultor: {
    nome: 'Paulo Ricardo',                     // aparece no topo e na mensagem do WhatsApp
    titulo: 'Consultor ELLO',             // ex.: "Consultor ELLO e contador"
    whatsapp: '5521973915101',            // DDI + DDD + número, só dígitos
    instagram: '',            // sem @ (deixe '' para esconder)
    codigoEllo: 'ELLO-001244',            // seu código de consultor (aparece no painel da ELLO)
  },

  // Nome da SUA empresa (o nome do seu CNPJ). Aparece na autorização de uso
  // dos dados que o cliente marca antes de enviar os documentos (LGPD).
  empresa: 'Conta de Luz Barata',

  // Nome da empresa usado nos textos ("Com ELLO", "Usina ELLO 1"...)
  marca: 'ELLO',

  // Endereço do site depois de publicado (usado no botão "Enviar para alguém")
  site: '',   // vazio = usa o próprio endereço onde o site está (Netlify ou Vercel)

  // Links da ELLO com o seu código:
  //  linkCliente:   cadastro do cliente direto na área do cliente ELLO
  //  linkConsultor: cadastro de novos consultores com você como patrocinador
  linkCliente: 'https://ellobr.com/cliente/ELLO-001244',
  linkConsultor: 'https://ellobr.com/auth?mode=signup&ref=ELLO-001244',

  // Tabela abaixo = painel de cobertura da ELLO. Confira no seu painel
  // (menu Cobertura) e atualize sempre que mudar. Se puser false, a página
  // mostra um aviso de "percentuais provisórios".
  tabelaConfirmada: true,
  dataTabela: 'dez/2026',

  // Seções opcionais
  mostrarValoresAReceber: true,   // cartão "você pode ter valores a receber" (RCI-E) para contas a partir de R$ 500
  minimoValoresAReceber: 500,     // fatura mínima do RCI-E na ELLO
  mostrarSejaConsultor: true,     // seção "Seja Consultor"
  mostrarMercadoLivre: true,      // aviso para empresas com conta a partir de R$ 10 mil

  // ---------- Portal de documentos (/enviar) e seu painel (/painel) ----------
  // Enquanto estes dois campos estiverem vazios, o portal funciona em MODO TESTE
  // (tudo fica salvo só no navegador). Para usar de verdade, crie um projeto
  // grátis em supabase.com e siga o README (seção "Portal de documentos").
  portal: {
    ativo: true,           // true: "Quero aderir" leva o cliente para /enviar (anexar documentos no site)
    supabaseUrl: 'https://biphvspgyrnwcvnmmwur.supabase.co',       // ex.: 'https://abcdefgh.supabase.co'  (Project Settings → API)
    supabaseAnonKey: 'sb_publishable_s_x_WP7nW5JvWZ-QMoeciQ_a-PT2W58',   // chave "anon public" ou "publishable" (essa pode ficar no site; nunca use a service_role)
  },

  // Estimativa de comissão no painel (o valor real aparece no painel da ELLO)
  // Regra da ELLO: consumo em kWh × R$ 0,75 × percentual da usina (20%, 30% ou 40%).
  // Ex.: 250 kWh × 0,75 = R$ 187,50 × 20% = R$ 37,50.
  //  percentual: o painel usa o menor (20%) para não prometer a mais; mostra também o máximo
  //  tarifaMedia: R$ por kWh, para estimar o consumo quando só há o valor da conta (R$ 300 ≈ 250 kWh)
  comissao: { valorKwh: 0.75, percentual: 20, percentualMax: 40, tarifaMedia: 1.20 },

  // ---------- Fornecedor ----------
  fornecedores: {
    ello: { nome: 'ELLO', link: '' },  // deixe link vazio: o botão de cadastro usa a página /cadastro (igual ao modelo original)
  },
  fornecedorPadrao: 'ello',

  // ---------- Tabela de descontos por estado e distribuidora ----------
  // tipo: 'fixo'       desconto único
  //       'faixa'      desconto pela faixa de consumo: faixas [[kWh mínimo, %], ...]
  //       'fidelidade' o cliente escolhe o prazo: planos [[%, 'texto'], ...]
  //       'embreve'    distribuidora ainda sem desconto (mostra "em breve")
  //       'consulta'   sem número; a pessoa pede análise no WhatsApp
  // usina: número da usina (aparece como "Usina ELLO 1")
  // minKwh / minConta / fidelidade / condicoes: opcionais
  estados: {
    AL: { nome: "Alagoas", opcoes: [
      { dist: "Equatorial", usina: 1, tipo: "fixo", desconto: 18, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Equatorial", usina: 6, tipo: "fixo", desconto: 20, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    BA: { nome: "Bahia", opcoes: [
      { dist: "Coelba", usina: 1, tipo: "fixo", desconto: 18, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Coelba", usina: 2, tipo: "faixa", desconto: 16, faixas: [[120, 16], [220, 18], [500, 20], [1000, 22]], fidelidade: "12 meses", condicoes: "Fatura única." },
    ]},
    CE: { nome: "Ceará", opcoes: [
      { dist: "Enel", usina: 1, tipo: "fixo", desconto: 18, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Enel", usina: 2, tipo: "faixa", desconto: 16, faixas: [[120, 16], [220, 18], [500, 20], [1000, 22]], fidelidade: "12 meses", condicoes: "Fatura única." },
    ]},
    ES: { nome: "Espírito Santo", opcoes: [
      { dist: "EDP", usina: 1, tipo: "fixo", desconto: 12, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
    ]},
    GO: { nome: "Goiás", opcoes: [
      { dist: "Equatorial", usina: 1, tipo: "fixo", desconto: 20, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Equatorial", usina: 2, tipo: "faixa", desconto: 15, faixas: [[120, 11], [220, 15], [500, 17], [1000, 18]], fidelidade: "12 meses", condicoes: "Fatura única." },
      { dist: "Equatorial", usina: 3, tipo: "fixo", desconto: 20, condicoes: "Sujeito à análise financeira do cliente · duas faturas." },
      { dist: "Equatorial", usina: 6, tipo: "fixo", desconto: 22, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    MA: { nome: "Maranhão", opcoes: [
      { dist: "Equatorial", usina: 6, tipo: "fixo", desconto: 20, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    MT: { nome: "Mato Grosso", opcoes: [
      { dist: "Energisa", usina: 1, tipo: "fixo", desconto: 25, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Energisa", usina: 2, tipo: "faixa", desconto: 18, faixas: [[120, 18], [220, 20], [500, 22], [1000, 23]], fidelidade: "12 meses", condicoes: "Fatura única." },
      { dist: "Energisa", usina: 6, tipo: "fixo", desconto: 25, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    MS: { nome: "Mato Grosso do Sul", opcoes: [
      { dist: "Elektro", usina: 1, tipo: "fixo", desconto: 12, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Energisa", usina: 1, tipo: "fixo", desconto: 20 },
      { dist: "Energisa", usina: 6, tipo: "fixo", desconto: 25, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    MG: { nome: "Minas Gerais", opcoes: [
      { dist: "Cemig", usina: 1, tipo: "fixo", desconto: 20, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Energisa", usina: 1, tipo: "fixo", desconto: 20, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Energisa SS", usina: 1, tipo: "fixo", desconto: 10, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Cemig", usina: 2, tipo: "faixa", desconto: 18, faixas: [[120, 16], [220, 18], [500, 20], [1000, 22]], fidelidade: "12 meses", condicoes: "Fatura única." },
      { dist: "Cemig", usina: 6, tipo: "fixo", desconto: 30, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    PA: { nome: "Pará", opcoes: [
      { dist: "Equatorial", usina: 5, tipo: "fidelidade", planos: [[12, "Sem fidelidade"], [14, "1 ano"], [16, "5 anos"]], minKwh: 250, condicoes: "Mediante análise de crédito. Quanto maior a fidelidade, maior o desconto." },
    ]},
    PB: { nome: "Paraíba", opcoes: [
      { dist: "Energisa", usina: 6, tipo: "fixo", desconto: 18, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    PR: { nome: "Paraná", opcoes: [
      { dist: "Copel", usina: 1, tipo: "fixo", desconto: 12, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Copel", usina: 6, tipo: "fixo", desconto: 22, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    PE: { nome: "Pernambuco", opcoes: [
      { dist: "Celpe", usina: 1, tipo: "fixo", desconto: 18, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Celpe", usina: 2, tipo: "faixa", desconto: 16, faixas: [[120, 16], [220, 18], [500, 20], [1000, 22]], fidelidade: "12 meses", condicoes: "Fatura única." },
      { dist: "Celpe", usina: 6, tipo: "fixo", desconto: 22, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    PI: { nome: "Piauí", opcoes: [
      { dist: "Equatorial", usina: 1, tipo: "fixo", desconto: 20, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Equatorial", usina: 2, tipo: "faixa", desconto: 16, faixas: [[120, 16], [220, 18], [500, 20], [1000, 22]], fidelidade: "12 meses", condicoes: "Fatura única." },
      { dist: "Equatorial", usina: 6, tipo: "fixo", desconto: 20, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    RJ: { nome: "Rio de Janeiro", aviso: "Cliente Light? O desconto mensal ainda não está disponível no Rio de Janeiro, mas chega em breve.", opcoes: [
      { dist: "Enel", usina: 1, tipo: "fixo", desconto: 12, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Energisa Rio", usina: 1, tipo: "fixo", desconto: 20, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Light", tipo: "embreve", condicoes: "Para clientes Light, o desconto mensal ainda não está disponível no Rio de Janeiro, mas chega em breve. Me chame no WhatsApp para ser avisado." },
    ]},
    RN: { nome: "Rio Grande do Norte", opcoes: [
      { dist: "Cosern", usina: 1, tipo: "fixo", desconto: 12, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Cosern", usina: 2, tipo: "faixa", desconto: 16, faixas: [[120, 16], [220, 18], [500, 20], [1000, 22]], fidelidade: "12 meses", condicoes: "Fatura única." },
      { dist: "Cosern", usina: 6, tipo: "fixo", desconto: 25, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    RS: { nome: "Rio Grande do Sul", opcoes: [
      { dist: "RGE", usina: 1, tipo: "fixo", desconto: 10, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
    ]},
    SP: { nome: "São Paulo", opcoes: [
      { dist: "Elektro", usina: 1, tipo: "fixo", desconto: 12, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "CPFL Paulista", usina: 1, tipo: "fixo", desconto: 12, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "CPFL Piratininga", usina: 1, tipo: "fixo", desconto: 10, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Energisa SS", usina: 1, tipo: "fixo", desconto: 10, condicoes: "Sem análise de crédito · fatura única. Não atende baixa renda, tarifa social, quem já tem placas solares ou conta parcelada." },
      { dist: "Elektro", usina: 3, tipo: "fixo", desconto: 15, fidelidade: "12 meses", condicoes: "Sujeito à análise financeira do cliente · duas faturas." },
      { dist: "CPFL Paulista", usina: 3, tipo: "fixo", desconto: 15, fidelidade: "12 meses", condicoes: "Sujeito à análise financeira do cliente · duas faturas." },
      { dist: "CPFL Piratininga", usina: 3, tipo: "fixo", desconto: 15, condicoes: "Sujeito à análise financeira do cliente · duas faturas." },
      { dist: "CPFL Paulista", usina: 6, tipo: "fixo", desconto: 18, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
      { dist: "Energisa SS", usina: 6, tipo: "fixo", desconto: 20, minConta: 300, fidelidade: "12 meses", condicoes: "Com análise de crédito." },
    ]},
    TO: { nome: "Tocantins", opcoes: [
      { dist: "Energisa", usina: 1, tipo: "fixo", desconto: 18, condicoes: "Fatura única." },
    ]},
  },
};
