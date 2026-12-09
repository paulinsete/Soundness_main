# Calculadora de economia na conta de luz

Simulador para consultores da ELLO (energia por assinatura / geração compartilhada), no mesmo modelo usado pelos consultores da ELLO. A pessoa escolhe estado e distribuidora, informa o valor médio da conta e vê a economia por mês, no ano e em 5 anos. Depois manda a simulação pronta para o seu WhatsApp ou vai direto para o seu link de indicação.

São arquivos estáticos (HTML + JS), sem custo de hospedagem. O portal de documentos usa um banco de dados gratuito (Supabase), opcional.

| Arquivo | Para que serve |
|---|---|
| `config.js` | **O único arquivo que você edita**: seus dados, fornecedores, links de indicação e tabela de descontos |
| `index.html` | O simulador |
| `cadastro.html` | Cadastro do desconto + análise de valores a receber (abre em `/cadastro` e `/valores`); envia tudo para o seu WhatsApp |
| `enviar.html` | **Portal do cliente** (`/enviar`): o cliente tira 2 fotos (conta de luz e documento) ou envia o PDF. As fotos viram PDF sozinhas |
| `assinar.html` | **Passo a passo da assinatura Gov.br** (`/assinar`), para mandar ao cliente quando o link da ELLO chegar para ele |
| `painel.html` | **Seu painel** (`/painel`): clientes, status na ELLO, comissão a receber e recebida, planilha |
| `portal.js` | Guarda clientes e arquivos (modo teste ou Supabase); não precisa editar |
| `supabase.sql` | Cria o banco de dados e a pasta privada de documentos no Supabase |
| `vercel.json` / `netlify.toml` | Fazem os links curtos (`/rj/gp`, `/enviar`, `/painel`) funcionarem na Vercel ou na Netlify |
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

**Prefere a Netlify?** Funciona igual: o arquivo `netlify.toml` já tem as regras dos links curtos.
1. Crie uma conta em netlify.com usando o seu GitHub.
2. Clique em **Add new site → Import an existing project → GitHub** e escolha este repositório.
3. Deixe **Build command** vazio e **Publish directory** como `.` (ou em branco). Clique em **Deploy**.
4. Copie o endereço gerado (ex.: `https://seu-nome.netlify.app`) e cole no campo `site` do `config.js`.

## 3. Links para divulgar

O final do link diz de onde o cliente veio. Esse canal aparece na mensagem que chega no seu WhatsApp ("Cheguei pelo grupo do WhatsApp…").

| Link | Uso |
|---|---|
| `/rj/ad` | **Anúncio pago** (Instagram/Facebook): no painel o cliente aparece como "Anúncio pago". Textos e artes em `CRIATIVOS.md` e `criativos/` |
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

## 4. Portal de documentos e painel

**Como funciona**
1. O cliente simula e clica em "Quero aderir". Isso abre `/enviar` com os dados da simulação já preenchidos.
2. Ele toca em **Tirar foto** (ou **Já tenho PDF**) para a conta de luz e para o documento. Se for empresa, também envia os documentos do CNPJ. As fotos viram um PDF no próprio celular, antes do envio. Depois ele preenche nome, WhatsApp e e-mail e confirma a autorização de uso dos dados (LGPD).
3. O cliente aparece no seu `/painel` como **Documentos recebidos**.
4. Você cadastra o cliente no painel da ELLO: o botão **Copiar dados** e os links dos arquivos ajudam. Depois muda o status para **Enviado à ELLO** e **Em análise**.
5. Quando o painel da ELLO mostrar **Assinatura do contrato pendente**, o link de assinatura já foi direto para o cliente. Mude o status aqui para **Assinatura pendente** e toque em **Cobrar assinatura**. Abre o WhatsApp do cliente com a mensagem pronta e o link do passo a passo `/assinar`.
6. Quando a ELLO aprovar, mude o status para **Aprovado** e toque em **Avisar aprovação**. A comissão está reconhecida e é paga entre os dias 25 e 30 do mês seguinte.
7. Depois de cadastrar na ELLO, clique em **Apagar documentos**. Os dados do cliente continuam no painel.

O status no painel é atualizado à mão. A ELLO não tem API para consultores, e o contrato (cláusula 8.3, V) proíbe a extração automatizada de dados do painel dela.

Cliente que mandou tudo pelo WhatsApp: no painel, clique em **+ Cliente do WhatsApp** e anexe os arquivos.

**Modo teste:** enquanto o Supabase não estiver configurado, tudo fica salvo só no navegador. Serve para testar, não para divulgar, porque você não veria os documentos dos clientes.

**Ativar de verdade (grátis, cerca de 15 minutos)**
1. Crie uma conta em supabase.com e clique em **New project**. Escolha a região São Paulo e guarde a senha do banco.
2. Abra **SQL Editor → New query**. Cole o conteúdo de `supabase.sql`, troque `SEU-EMAIL@exemplo.com` pelo seu e-mail e clique em **Run**.
3. Abra **Authentication → Users → Add user → Create new user**. Use o mesmo e-mail e uma senha forte, com **Auto Confirm User** marcado.
4. Abra **Authentication → Sign In / Providers** e desligue **Allow new users to sign up**. Assim só você entra no painel.
5. Abra **Project Settings → API**. Copie a **Project URL** e a chave **anon public** (ou **publishable**) para `portal.supabaseUrl` e `portal.supabaseAnonKey` no `config.js`.
6. Publique. Entre em `seusite.vercel.app/painel` com o e-mail e a senha do passo 3.

Segurança:
- A chave anon pode ficar no site. As regras do banco deixam o visitante apenas **enviar**: ele não lê, não altera e não apaga nada.
- Só o e-mail cadastrado em `consultores` vê os clientes e abre os arquivos.
- Os arquivos ficam numa pasta privada e abrem por links que expiram em 10 minutos.
- Nunca coloque a chave `service_role` no site.

## 5. Como o cálculo é feito

```
economia por mês   = valor médio da conta × % de desconto
economia no ano    = economia por mês × 12
economia em 5 anos = soma dos 5 anos (com reajuste anual opcional da tarifa)
contas "grátis"    = economia no ano ÷ valor médio da conta
```

É o mesmo método das calculadoras do mercado. Ele **superestima um pouco** a economia, porque na prática o desconto vale só sobre a energia compensada: a taxa mínima, a iluminação pública e parte dos impostos não têm desconto. A página avisa isso no rodapé e no FAQ.
