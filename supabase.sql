-- ============================================================
--  Portal de documentos: banco de dados no Supabase (grátis)
--  Cole tudo no Supabase → SQL Editor → New query → Run.
--  Antes de rodar, troque SEU-EMAIL@exemplo.com (última parte)
--  pelo e-mail com que você vai entrar no painel.
-- ============================================================

-- 1) Tabela de clientes
create table if not exists public.clientes (
  id               uuid primary key default gen_random_uuid(),
  criado_em        timestamptz not null default now(),
  atualizado_em    timestamptz not null default now(),
  origem           text not null default 'site' check (origem in ('site','whatsapp')),
  canal            text check (char_length(canal) <= 20),
  tipo             text not null default 'casa' check (tipo in ('casa','empresa')),
  nome             text not null check (char_length(nome) between 2 and 150),
  celular          text check (char_length(celular) <= 20),
  email            text check (char_length(email) <= 150),
  uf               text check (char_length(uf) <= 2),
  distribuidora    text check (char_length(distribuidora) <= 60),
  valor_conta      numeric check (valor_conta >= 0 and valor_conta < 10000000),
  kwh              numeric check (kwh >= 0),
  rci              boolean not null default false,
  consentimento    boolean not null,
  docs             jsonb not null default '[]'::jsonb check (jsonb_typeof(docs) = 'array' and jsonb_array_length(docs) <= 20),
  docs_apagados_em timestamptz,
  status           text not null default 'novo'
                   check (status in ('novo','enviado','analise','pendencia','assinatura','aprovado','pago','reprovado','cancelado')),
  historico        jsonb not null default '[]'::jsonb,
  comissao         numeric,
  obs              text
);
-- (se você já tinha rodado uma versão antiga deste script, isto atualiza a lista de status)
alter table public.clientes drop constraint if exists clientes_status_check;
alter table public.clientes add constraint clientes_status_check
  check (status in ('novo','enviado','analise','pendencia','assinatura','aprovado','pago','reprovado','cancelado'));
create index if not exists clientes_criado_em on public.clientes (criado_em desc);

-- 2) Quem é consultor (só esses e-mails veem os clientes)
create table if not exists public.consultores (email text primary key);

create or replace function public.eh_consultor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.consultores where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- 3) Regras de acesso (RLS)
alter table public.clientes enable row level security;
alter table public.consultores enable row level security;

drop policy if exists "cliente envia cadastro" on public.clientes;
create policy "cliente envia cadastro" on public.clientes
  for insert to anon
  with check (origem = 'site' and status = 'novo' and consentimento and comissao is null and obs is null and docs_apagados_em is null);

drop policy if exists "consultor faz tudo" on public.clientes;
create policy "consultor faz tudo" on public.clientes
  for all to authenticated
  using (public.eh_consultor()) with check (public.eh_consultor());

-- Visitantes só podem inserir: não leem, não alteram, não apagam
revoke all on public.clientes from anon;
grant insert on public.clientes to anon;
grant select, insert, update, delete on public.clientes to authenticated;
revoke all on public.consultores from anon, authenticated;

-- 4) Pasta privada de documentos (até 10 MB, só PDF e imagem)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documentos', 'documentos', false, 10485760,
        array['application/pdf','image/jpeg','image/png','image/webp','image/heic','image/heif'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "cliente envia documento" on storage.objects;
create policy "cliente envia documento" on storage.objects
  for insert to anon, authenticated
  with check (bucket_id = 'documentos');

drop policy if exists "consultor abre documento" on storage.objects;
create policy "consultor abre documento" on storage.objects
  for select to authenticated
  using (bucket_id = 'documentos' and public.eh_consultor());

drop policy if exists "consultor apaga documento" on storage.objects;
create policy "consultor apaga documento" on storage.objects
  for delete to authenticated
  using (bucket_id = 'documentos' and public.eh_consultor());

-- 5) SEU e-mail de consultor (o mesmo do usuário criado em Authentication → Users)
insert into public.consultores (email) values ('SEU-EMAIL@exemplo.com')
on conflict do nothing;
