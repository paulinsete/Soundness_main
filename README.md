# Calculadora de economia na conta de luz

Simulador para consultores da ELLO (energia por assinatura / geração compartilhada), no mesmo modelo usado pelos consultores da ELLO. A pessoa escolhe estado e distribuidora, informa o valor médio da conta e vê a economia por mês, no ano e em 5 anos. Depois manda a simulação pronta para o seu WhatsApp ou vai direto para o seu link de indicação.

São só arquivos estáticos (HTML + JS): não há servidor, banco de dados nem custo de hospedagem.

| Arquivo | Para que serve |
|---|---|
| `config.js` | **O único arquivo que você edita**: seus dados, fornecedores, links de indicação e tabela de descontos |
| `index.html` | O simulador |
| `cadastro.html` | Cadastro do desconto + análise de valores a receber (abre em `/cadastro` e `/valores`); envia tudo para o seu WhatsApp |
| `vercel.json` | Faz os links curtos (`/rj/gp`, `/rj/light/450/ind`) funcionarem na Vercel |
| `GUIA.md` | **Plano completo:** comissões da ELLO, datas de pagamento, custos, comparação e passo a passo |

## 1. Configurar

Abra `config.js` e troque:

1. `consultor`: seu nome, título (ex.: "Consultor ELLO"), WhatsApp (só números, com 55 e DDD), Instagram e **código ELLO**.
2. `site`: o endereço que a Vercel der ao seu site.
3. `linkCliente` e `linkConsultor`: troque `ELLO-000000` pelo seu código. O link de cliente aparece no fim do cadastro como opção de cadastro direto na ELLO.
4. `estados`: tabela do painel de Cobertura da ELLO (dez/2026), com 19 estados e 50 opções. **Confira no seu painel** e atualize `dataTabela` sempre que mudar.
5. Seções opcionais: `mostrarValoresAReceber` (cartão para contas a partir de R$ 500), `mostrarSejaConsultor` e `mostrarMercadoLivre`.

## 2. Publicar na Vercel (grátis)

1. Crie uma conta em vercel.com usando o seu GitHub.
2. Clique em **Add New → Project** e escolha este repositório.
3. Não precisa mudar nada: clique em **Deploy**.
4. Copie o endereço gerado (ex.: `https://seu-nome-energia.vercel.app`) e cole no campo `site` do `config.js`.

Cada alteração enviada ao GitHub publica uma versão nova sozinha.

## 3. Links para divulgar

O final do link diz de onde o cliente veio. Esse canal aparece na mensagem que chega no seu WhatsApp ("Cheguei pelo grupo do WhatsApp…").

| Link | Uso |
|---|---|
| `/rj/gp` | Grupos de WhatsApp |
| `/rj/st` | Status do WhatsApp |
| `/rj/ig` | Bio e stories do Instagram |
| `/rj/qr` | QR Code impresso (panfleto, adesivo) |
| `/rj/cv` | Cartão de visita |
| `/rj/fb`, `/rj/tk`, `/rj/yt`, `/rj/gg` | Facebook, TikTok, YouTube, Google |
| `/rj/enel/450` | Já abre com Enel e conta de R$ 450 preenchidos |
| `/mg/cemig2/2000/emp` | Cemig, usina 2, conta de R$ 2.000, perfil empresa |
| `/valores` | Vai direto para o cadastro de valores a receber |

O botão "Enviar para alguém" gera um link `.../ind` (indicação) com a simulação da pessoa.

## 4. Como o cálculo é feito

```
economia por mês   = valor médio da conta × % de desconto
economia no ano    = economia por mês × 12
economia em 5 anos = soma dos 5 anos (com reajuste anual opcional da tarifa)
contas "grátis"    = economia no ano ÷ valor médio da conta
```

É o mesmo método das calculadoras do mercado. Ele **superestima um pouco** a economia, porque na prática o desconto vale só sobre a energia compensada: a taxa mínima, a iluminação pública e parte dos impostos não têm desconto. A página avisa isso no rodapé e no FAQ.
