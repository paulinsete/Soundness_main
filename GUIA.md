# Guia do consultor: afiliação, adesão do cliente e cuidados

*Pesquisa feita em dezembro de 2026. Confirme as condições direto com cada empresa antes de começar.*

## 1. Com quem se afiliar (foco no Rio de Janeiro)

No Rio, o detalhe que decide tudo é a **Light**, que atende a capital e a maior parte da Baixada. Várias empresas não atendem a Light hoje. A ELLO, usada pela calculadora que você mostrou, deixa a Light como "em breve", e a iGreen diz que a Light está "em stand by".

| Empresa | Atende Light? | Como você ganha | Exigências | Observações |
|---|---|---|---|---|
| **Órigo Energia** (EBES Sistemas de Energia S.A., CNPJ 12.194.903/0001-30) | **Sim** (aparece no mapa de atuação) | Comissão "por contrato assinado e ativo", acompanhada no Portal do Parceiro | Pessoa física **ou** jurídica, sem custo de adesão e sem experiência | Mais de 98 mil clientes e 6.500 parceiros, mais de 280 fazendas solares. Dois modelos: **Clube Órigo Pro** (você só indica e a Órigo fecha) e **Clube Órigo Master** (empresa com equipe, comissão maior e recorrente). Cadastro em `origoenergia.com.br/parcerias` |
| **Desperta Energia** (CNPJ 44.579.996/0001-07, BH/MG) | **Sim** (Light · RJ no mapa) | **Até 3,5% do valor pago pelo cliente, todo mês**, enquanto ele pagar | Formulário aceita "Não tenho empresa" | Link de indicação pronto na Área do Parceiro. Cliente recebe 2 faturas, cancela com 120 dias de aviso e tem o 1º crédito em até 90 dias. Cadastro em `despertaenergia.com/parceiros` |

**Recomendação:** faça o cadastro nas **duas**. A calculadora já está montada com as duas e mostra as duas opções para quem é cliente Light. Assim o cliente escolhe e você não perde venda.

**Para Enel Rio e Energisa Minas-Rio** (Niterói, São Gonçalo, Região dos Lagos, interior): a Órigo e a Desperta não mostram atendimento nessas distribuidoras no RJ. Quem atende são a ELLO (Enel 12%, Energisa Rio 20%) e a iGreen (Enel Rio 8% a 14%, com consumo mínimo de 300 kWh). Ambas trabalham com rede de consultores/licenciados. Por isso a calculadora mostra essas duas como "sob consulta" até você ter um fornecedor para elas.

### Passo a passo da sua afiliação

1. Preencha o formulário de parceiro da Órigo e da Desperta. **Só você pode fazer isso**, porque são os seus dados.
2. No contato do time comercial, pergunte e **peça por escrito**:
   - qual é a comissão (valor fixo ou %), se é única ou mensal, e por quanto tempo;
   - se a comissão para quando o cliente cancela ou atrasa;
   - se precisa de CNPJ/MEI para receber, e quando o pagamento cai;
   - a **tabela de descontos por distribuidora no RJ**: percentual, consumo mínimo, fidelidade e multa;
   - se você pode usar o nome e a logo da empresa no seu site.
3. Pegue o **link de indicação** no portal e coloque em `config.js`.
4. Troque os percentuais provisórios pela tabela oficial e mude `tabelaConfirmada` para `true`.

Se for receber comissões com frequência, abrir um **MEI** costuma ser o caminho mais simples para emitir nota. Confirme com a empresa se ela exige.

## 2. Como funciona a entrada do cliente (o "requerimento")

**Quem faz o pedido junto à distribuidora é o fornecedor (Órigo/Desperta), não você e nem o cliente.**

1. **Você** capta o cliente: ele simula, manda a simulação pelo WhatsApp e clica no seu link de indicação ou faz o pré-cadastro.
2. **O cliente (titular da conta)** assina o termo de adesão com o fornecedor, por assinatura digital. Com isso ele entra no consórcio/cooperativa dona da usina. Em geral precisa de:
   - conta de luz recente (PDF);
   - documento com foto e CPF (ou CNPJ, se for empresa);
   - conta sem débitos em aberto.
   - Algumas empresas pedem o login do site da distribuidora para ler o histórico de consumo.
3. **O fornecedor** inclui a conta do cliente na lista de beneficiários da usina e informa à distribuidora (Light, Enel…) quanto dos créditos vai para cada participante. É esse cadastro que faz o crédito aparecer na conta.
4. **A distribuidora** passa a abater os créditos na fatura. O 1º crédito aparece em **até 90 dias**, conforme o ciclo de leitura.
5. **Todo mês** o cliente paga a conta da distribuidora (menor) e a fatura do fornecedor pelos créditos, ou uma fatura única, dependendo da empresa. **Você** recebe a comissão pelo portal.

O cliente não troca de distribuidora, não instala nada e normalmente não troca a titularidade da conta.

**Quem costuma ficar de fora:** tarifa social/baixa renda, quem já tem placa solar, conta com débito, conta parcelada e consumo abaixo do mínimo do fornecedor.

## 3. Os "valores a receber" (restituição) da calculadora original

A calculadora que você mostrou também capta pessoas para uma **ação de restituição dos últimos 5 anos**. Ela pede procuração e contrato pelo Gov.br, e para titulares acima de 80 anos exige uma testemunha. **Deixei isso fora da sua versão**, por três motivos:

- **Só advogado inscrito na OAB pode entrar com o pedido.** O cliente assina um contrato de honorários e uma procuração, e o escritório fica com uma parte do que recuperar. O consultor não pode requerer nada.
- **O Código de Ética da OAB proíbe advogados de pagar por captação de clientes.** Receber comissão por indicar casos pode trazer problema para você e para o escritório.
- **O assunto é incerto.** Parte do valor (PIS/Cofins calculado sobre o ICMS) já está sendo devolvida pela ANEEL como desconto nos reajustes, sem ação. Também há decisões dizendo que o consumidor não tem legitimidade para cobrar isso na Justiça.

Se você quiser oferecer isso mesmo assim, faça parceria formal com um escritório e peça a ele, por escrito, como você pode participar sem ferir as regras da OAB.

## 4. Cuidados para não ter dor de cabeça

- **Não use o nome nem a logo de uma empresa** no site sem autorização escrita dela.
- **Não prometa número exato.** A simulação é estimativa, e a página já deixa isso claro.
- **LGPD:** peça só os dados necessários, não guarde documentos de clientes no celular depois da adesão e não repasse dados para terceiros.
- **Atualize a tabela** sempre que o fornecedor mudar os percentuais (campo `dataTabela`).
