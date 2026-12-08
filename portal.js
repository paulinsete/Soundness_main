/*
 * Portal de documentos: guarda clientes e arquivos.
 *  - Modo TESTE (sem Supabase configurado): tudo fica salvo só neste navegador.
 *  - Modo SUPABASE: banco de dados e arquivos privados na sua conta Supabase.
 * Não precisa editar este arquivo: a configuração fica em config.js (portal).
 */
(function () {
  const C = window.CONFIG || {}, P = C.portal || {};
  const BASE = (P.supabaseUrl || '').trim().replace(/\/+$/, '');
  const KEY = (P.supabaseAnonKey || '').trim();
  const modo = BASE && KEY ? 'supabase' : 'teste';
  const BUCKET = 'documentos';

  // Etapas do cliente (as mesmas fases que aparecem no painel da ELLO)
  const STATUS = [
    ['novo', 'Documentos recebidos', 'Cadastre no painel da ELLO'],
    ['enviado', 'Enviado à ELLO', 'Aguardando triagem da ELLO'],
    ['analise', 'Em análise', 'ELLO e usina analisando'],
    ['pendencia', 'Pendência', 'Falta documento ou correção'],
    ['assinatura', 'Assinatura pendente', 'O link foi para o cliente: cobre a assinatura'],
    ['aprovado', 'Aprovado', 'Comissão reconhecida'],
    ['pago', 'Comissão paga', ''],
    ['reprovado', 'Reprovado', ''],
    ['cancelado', 'Cancelado', ''],
  ];

  const MIME = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', heic: 'image/heic', heif: 'image/heif' };
  const tipoDe = f => f.type || MIME[(f.name.split('.').pop() || '').toLowerCase()] || 'application/octet-stream';
  const limpaNome = n => (n.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w.-]+/g, '_').replace(/_+/g, '_').slice(-60)) || 'arquivo';
  const uuid = () => crypto.randomUUID ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16) });
  const agora = () => new Date().toISOString();
  const caminho = p => p.split('/').map(encodeURIComponent).join('/');

  // ---------- modo teste: localStorage + IndexedDB ----------
  const LK = 'portal-teste-clientes';
  const tLista = () => { try { return JSON.parse(localStorage.getItem(LK)) || [] } catch (e) { return [] } };
  const tGrava = l => localStorage.setItem(LK, JSON.stringify(l));
  let dbP;
  const idb = () => dbP || (dbP = new Promise((ok, err) => {
    const r = indexedDB.open('portal-teste', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('arq');
    r.onsuccess = () => ok(r.result); r.onerror = () => err(r.error);
  }));
  const idbOp = (m, fn) => idb().then(db => new Promise((ok, err) => {
    const t = db.transaction('arq', m), q = fn(t.objectStore('arq'));
    t.oncomplete = () => ok(q && q.result); t.onerror = () => err(t.error);
  }));

  // ---------- modo supabase: chamadas HTTP diretas ----------
  async function resposta(r) {
    const t = await r.text(); let j = null;
    try { j = t ? JSON.parse(t) : null } catch (e) { }
    if (r.status === 401 || (j && /jwt|token/i.test(j.message || j.msg || '') && r.status >= 400)) throw new Error('LOGIN');
    if (!r.ok) throw new Error((j && (j.message || j.msg || j.error_description || j.error)) || ('Erro ' + r.status));
    return j;
  }
  const cab = (tok, extra) => Object.assign({ apikey: KEY, Authorization: 'Bearer ' + (tok || KEY) }, extra || {});
  const rest = (method, q, body, tok, extra) => fetch(`${BASE}/rest/v1/${q}`, {
    method, headers: cab(tok, Object.assign({ 'Content-Type': 'application/json' }, extra)),
    body: body === undefined ? undefined : JSON.stringify(body),
  }).then(resposta);

  const SK = 'portal-sessao';
  const sessao = () => { try { return JSON.parse(localStorage.getItem(SK)) } catch (e) { return null } };
  async function auth(grant, body) {
    const r = await fetch(`${BASE}/auth/v1/token?grant_type=${grant}`, {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(/invalid/i.test(j.error_description || j.msg || '') ? 'E-mail ou senha incorretos.' : (j.error_description || j.msg || 'Não foi possível entrar.'));
    const s = { at: j.access_token, rt: j.refresh_token, exp: j.expires_at || Math.floor(Date.now() / 1000) + (j.expires_in || 3600), email: j.user && j.user.email };
    localStorage.setItem(SK, JSON.stringify(s));
    return s;
  }
  async function token() {
    if (modo === 'teste') return null;
    let s = sessao();
    if (!s) throw new Error('LOGIN');
    if (s.exp - 60 < Date.now() / 1000) {
      try { s = await auth('refresh_token', { refresh_token: s.rt }) }
      catch (e) { localStorage.removeItem(SK); throw new Error('LOGIN') }
    }
    return s.at;
  }

  async function subir(path, file, tok) {
    if (modo === 'teste') return idbOp('readwrite', s => s.put(file, path));
    const r = await fetch(`${BASE}/storage/v1/object/${BUCKET}/${caminho(path)}`, {
      method: 'POST', headers: cab(tok, { 'Content-Type': tipoDe(file), 'x-upsert': 'false' }), body: file,
    });
    await resposta(r);
  }

  // Envia os arquivos de um cliente e devolve a lista de documentos
  async function subirTodos(id, arquivos, tok, onProg, inicio) {
    const docs = []; let i = 0;
    for (const { cat, file } of arquivos) {
      i++; onProg && onProg(i, arquivos.length);
      const path = `${id}/${cat}-${(inicio || 0) + i}-${Date.now().toString(36)}-${limpaNome(file.name)}`;
      await subir(path, file, tok);
      docs.push({ cat, nome: file.name, path, tam: file.size, tipo: tipoDe(file), em: agora() });
    }
    return docs;
  }

  /**
   * Grava um cliente novo com os documentos.
   * comoConsultor = true quando é você cadastrando pelo painel (cliente do WhatsApp).
   */
  async function salvarCliente(dados, arquivos, onProg, comoConsultor) {
    const tok = comoConsultor ? await token() : null;
    const id = uuid();
    const docs = await subirTodos(id, arquivos, tok, onProg);
    const st = (comoConsultor && dados.status) || 'novo';
    const reg = Object.assign({}, dados, { id, status: st, docs, historico: [{ status: st, em: agora() }] });
    if (modo === 'teste') {
      Object.assign(reg, { criado_em: agora(), atualizado_em: agora() });
      const l = tLista(); l.unshift(reg); tGrava(l); return reg;
    }
    await rest('POST', 'clientes', reg, tok, { Prefer: 'return=minimal' });
    return reg;
  }

  async function listar() {
    if (modo === 'teste') return tLista();
    return rest('GET', 'clientes?select=*&order=criado_em.desc', undefined, await token());
  }

  async function atualizar(c, patch) {
    patch = Object.assign({}, patch, { atualizado_em: agora() });
    if (patch.status && patch.status !== c.status) patch.historico = (c.historico || []).concat([{ status: patch.status, em: agora() }]);
    if (modo === 'teste') {
      const l = tLista(), i = l.findIndex(x => x.id === c.id);
      if (i < 0) throw new Error('Cliente não encontrado');
      l[i] = Object.assign(l[i], patch); tGrava(l); return l[i];
    }
    const r = await rest('PATCH', `clientes?id=eq.${encodeURIComponent(c.id)}`, patch, await token(), { Prefer: 'return=representation' });
    return r[0];
  }

  // Anexa mais documentos a um cliente que já existe (ex.: chegou pelo WhatsApp depois)
  async function anexar(c, arquivos, onProg) {
    const tok = await token();
    const novos = await subirTodos(c.id, arquivos, tok, onProg, (c.docs || []).length);
    return atualizar(c, { docs: (c.docs || []).concat(novos), docs_apagados_em: null });
  }

  async function removerArquivos(paths) {
    if (!paths.length) return;
    if (modo === 'teste') return idbOp('readwrite', s => { paths.forEach(p => s.delete(p)) });
    const r = await fetch(`${BASE}/storage/v1/object/${BUCKET}`, {
      method: 'DELETE', headers: cab(await token(), { 'Content-Type': 'application/json' }), body: JSON.stringify({ prefixes: paths }),
    });
    await resposta(r);
  }

  // LGPD: depois de cadastrar na ELLO, apague os arquivos e fique só com os dados
  async function apagarDocs(c) {
    await removerArquivos((c.docs || []).map(d => d.path));
    return atualizar(c, { docs: [], docs_apagados_em: agora() });
  }

  async function excluir(c) {
    await removerArquivos((c.docs || []).map(d => d.path));
    if (modo === 'teste') { tGrava(tLista().filter(x => x.id !== c.id)); return }
    await rest('DELETE', `clientes?id=eq.${encodeURIComponent(c.id)}`, undefined, await token());
  }

  // Link temporário (10 min) para abrir ou baixar um documento
  async function linkDoc(d) {
    if (modo === 'teste') {
      const b = await idbOp('readonly', s => s.get(d.path));
      if (!b) throw new Error('Arquivo não encontrado neste aparelho.');
      return URL.createObjectURL(b);
    }
    const r = await fetch(`${BASE}/storage/v1/object/sign/${BUCKET}/${caminho(d.path)}`, {
      method: 'POST', headers: cab(await token(), { 'Content-Type': 'application/json' }), body: JSON.stringify({ expiresIn: 600 }),
    });
    const j = await resposta(r);
    return `${BASE}/storage/v1${j.signedURL || j.signedUrl}`;
  }

  async function entrar(email, senha) { if (modo === 'supabase') await auth('password', { email, password: senha }) }
  function sair() { localStorage.removeItem(SK) }
  const logado = () => modo === 'teste' || !!sessao();

  window.Portal = { modo, STATUS, tipoDe, salvarCliente, listar, atualizar, anexar, apagarDocs, excluir, linkDoc, entrar, sair, logado, sessao };
})();
