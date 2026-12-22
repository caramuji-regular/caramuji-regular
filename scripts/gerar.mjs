// Gera as imagens do perfil (sem dependências, Node 20+).
//   node scripts/gerar.mjs visual   banner, títulos, botões, tecnologias e projetos
//   node scripts/gerar.mjs stats    estatísticas reais (precisa de GITHUB_TOKEN)
import { readFileSync, writeFileSync } from 'node:fs';

const raiz = new URL('../', import.meta.url);
const ler = (p, enc) => readFileSync(new URL(p, raiz), enc);
const salvar = (nome, svg) => writeFileSync(new URL(`assets/${nome}.svg`, raiz), svg + '\n');

const LOGIN = 'caramuji-regular';
// Repositórios de organizações que também entram no gráfico de linguagens.
const REPOS_EXTRAS = ['CT-FINGER-TEAM/CT-Finger'];

const C = {
  fundo: '#020611', painel: '#07101F', borda: '#12313A',
  esmeralda: '#0FC46A', neon: '#19F58A', escuro: '#04592F',
  branco: '#FFFFFF', texto: '#B4C2D0',
};
const icones = JSON.parse(ler('scripts/icones.json', 'utf8'));
const fonte = ler('scripts/sora.woff2').toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const DEFS = `<linearGradient id="verde" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#14F07F"/><stop offset="1" stop-color="${C.escuro}"/></linearGradient>
<linearGradient id="prata" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFF"/><stop offset=".6" stop-color="#D3D6DC"/><stop offset="1" stop-color="#F2F3F5"/></linearGradient>
<linearGradient id="canto" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#12D873"/><stop offset="1" stop-color="#043D22"/></linearGradient>`;

// Animações automáticas (o GitHub não permite hover dentro de imagens).
const ANIMACAO = `.luz{fill:none;stroke:#EFFFF6;stroke-linecap:round;stroke-dasharray:7 93;animation:correr 6s linear infinite}@keyframes correr{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
.entra{animation:entra .9s cubic-bezier(.2,.8,.2,1) backwards}@keyframes entra{from{opacity:0;transform:var(--de,translateY(14px))}}
.acende{opacity:0;animation:acende 6s ease-in-out infinite}@keyframes acende{0%,22%,100%{opacity:0}9%{opacity:1}}`;
const luz = (d, larg, atraso = 0, dur = 6) => `<path class="luz" pathLength="100" stroke-width="${larg}" style="animation-delay:${atraso}s;animation-duration:${dur}s" d="${d}"/>`;

function svg(w, h, alt, corpo, { defs = '', css = '' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}">
<title>${esc(alt)}</title>
<defs>${DEFS}${defs}<style>@font-face{font-family:Sora;font-weight:100 800;src:url(data:font/woff2;base64,${fonte}) format("woff2")}text{font-family:Sora,"Segoe UI",Helvetica,Arial,sans-serif}${ANIMACAO}${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}.luz,.brilho{opacity:0}}</style></defs>
${corpo}
</svg>`;
}
const t = (x, y, s, tam, peso, cor, extra = '') => `<text x="${x}" y="${y}" font-size="${tam}" font-weight="${peso}" fill="${cor}" ${extra}>${esc(s)}</text>`;
const icone = (n, x, y, tam, cor) => {
  const i = icones[n];
  const d = i.fill ? `<path fill="${cor}" d="${i.fill}"/>` : `<g fill="none" stroke="${cor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${i.stroke}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${tam / 24})">${d}</g>`;
};
const painel = (w, h) => `<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="14" fill="${C.painel}" stroke="${C.borda}" stroke-width="1.5"/>`;

// ---------- Marca: o "V" da imagem de referência ----------
const marca = `<path class="entra" style="--de:translate(-70px,-84px)" fill="url(#prata)" d="M887 139H1040C1072 139 1092 152 1112 176L1340 453H1185C1156 453 1138 442 1121 421Z"/>
<path class="entra" style="animation-delay:.7s;--de:none" fill="none" stroke="${C.neon}" stroke-width="3" stroke-linecap="round" filter="url(#brilho)" d="M1000 275L1100 396"/>
<path class="entra" style="animation-delay:.45s;--de:translate(0,-60px)" fill="url(#verde)" d="M1148 183C1158 169 1169 161 1187 161H1257C1274 161 1284 166 1293 177L1311 197L1233 286Z"/>
<path class="entra" style="animation-delay:.25s;--de:translate(74px,-84px)" fill="url(#verde)" d="M1244 302L1396 134C1411 118 1427 112 1448 112H1586L1327 405Z"/>
<g clip-path="url(#formaV)"><path class="brilho" fill="url(#reflexo)" d="M640 80H760L620 480H500Z"/></g>`;
const pontos = (x0, y0, cols, lins, dx, dy) => {
  let s = '';
  for (let l = 0; l < lins; l++) for (let c = 0; c < cols; c++) s += `<circle cx="${x0 + c * dx}" cy="${y0 + l * dy}" r="1.9" opacity="${(0.85 - c * 0.1).toFixed(2)}"/>`;
  return `<g fill="${C.esmeralda}">${s}</g>`;
};
const defsBanner = `<clipPath id="formaV"><path d="M887 139H1040C1072 139 1092 152 1112 176L1340 453H1185C1156 453 1138 442 1121 421ZM1148 183C1158 169 1169 161 1187 161H1257C1274 161 1284 166 1293 177L1311 197L1233 286ZM1244 302L1396 134C1411 118 1427 112 1448 112H1586L1327 405Z"/></clipPath>
<linearGradient id="reflexo"><stop stop-color="#FFF" stop-opacity="0"/><stop offset=".5" stop-color="#FFF" stop-opacity=".75"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></linearGradient>
<filter id="brilho" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="linha"><stop stop-color="${C.neon}" stop-opacity="0"/><stop offset=".6" stop-color="${C.neon}"/><stop offset="1" stop-color="${C.esmeralda}" stop-opacity=".25"/></linearGradient>
<linearGradient id="linhaInv"><stop stop-color="${C.esmeralda}" stop-opacity=".2"/><stop offset=".45" stop-color="${C.neon}"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>
<radialGradient id="aura"><stop stop-color="#0B7A47" stop-opacity=".38"/><stop offset="1" stop-color="#0B7A47" stop-opacity="0"/></radialGradient>
<radialGradient id="flash"><stop stop-color="#E9FFF3"/><stop offset=".25" stop-color="${C.neon}" stop-opacity=".8"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></radialGradient>`;
const cssBanner = `.brilho{animation:reflexo 7s ease-in-out 1.6s infinite}@keyframes reflexo{0%{transform:translateX(0)}28%,100%{transform:translateX(1120px)}}.flash{animation:p 5s ease-in-out infinite}@keyframes p{50%{opacity:.45}}`;

function banner() {
  const corpo = `<clipPath id="q"><rect width="1600" height="595" rx="22"/></clipPath><g clip-path="url(#q)">
<rect width="1600" height="595" fill="${C.fundo}"/>
<ellipse cx="1230" cy="300" rx="560" ry="380" fill="url(#aura)"/>
<path fill="url(#canto)" d="M0 0H128L0 127Z"/>
<path fill="none" stroke="url(#linha)" stroke-width="2.5" d="M0 129H78C100 129 116 122 131 108L240 0"/>
<path fill="#0A1322" d="M165 87H280C300 87 314 82 326 70L396 0H262Z"/>
<path fill="none" stroke="url(#linha)" stroke-width="3" d="M150 145H383C408 145 426 138 442 122L570 0"/>
${pontos(24, 169, 7, 5, 25, 23)}
<path fill="#070E1B" d="M206 446H470C488 446 500 452 512 463L640 595H525L488 560C474 545 460 539 440 539H330C305 539 294 534 280 520Z"/>
<path fill="none" stroke="url(#linhaInv)" stroke-width="3" d="M0 320H40C64 320 78 328 92 342L166 416C186 436 204 445 234 445H480"/>
<path fill="none" stroke="${C.esmeralda}" stroke-width="3" d="M204 442L280 520C294 534 305 539 330 539H440C462 539 476 546 490 560L526 595"/>
<path fill="url(#prata)" d="M0 354C26 354 44 361 60 378L270 595H193L0 393Z"/><path fill="url(#canto)" d="M0 393L193 595H88L0 503Z"/>
<path fill="url(#canto)" opacity=".7" d="M1318 190L1508 0H1600V8L1372 236Z"/>
<path fill="none" stroke="${C.borda}" stroke-width="3" d="M1600 212L1340 480"/>
${pontos(1478, 336, 5, 5, 23, 23)}
<path fill="none" stroke="url(#linha)" stroke-width="3" d="M1108 595L1184 520C1202 503 1218 498 1240 498H1492"/>
<ellipse class="flash" cx="1385" cy="498" rx="100" ry="9" fill="url(#flash)"/>
<path fill="url(#canto)" d="M1392 595L1510 478C1527 461 1541 456 1562 456H1600V595Z"/>
${luz('M150 145H383C408 145 426 138 442 122L570 0', 3, 1)}${luz('M0 320H40C64 320 78 328 92 342L166 416C186 436 204 445 234 445H480', 3, 2.5)}${luz('M1108 595L1184 520C1202 503 1218 498 1240 498H1492', 3, 0)}
${marca}
${t(222, 262, 'BRUNO', 86, 800, C.branco, 'class="entra" style="animation-delay:.3s" letter-spacing="-1"')}
${t(222, 344, 'VITANCOURT', 86, 800, C.branco, 'class="entra" style="animation-delay:.45s" letter-spacing="-1"')}
${t(226, 394, 'Dev Front-End em formação', 31, 600, C.neon, 'class="entra" style="animation-delay:.65s"')}
</g>`;
  return svg(1600, 595, 'Bruno Vitancourt, dev front-end em formação', corpo, { defs: defsBanner, css: cssBanner });
}
function bannerMobile() {
  const corpo = `<clipPath id="q"><rect width="800" height="760" rx="28"/></clipPath><g clip-path="url(#q)">
<rect width="800" height="760" fill="${C.fundo}"/><ellipse cx="400" cy="250" rx="440" ry="330" fill="url(#aura)"/>
<path fill="url(#canto)" d="M0 0H120L0 119Z"/>
<path fill="none" stroke="url(#linha)" stroke-width="3" d="M0 160H60C85 160 102 152 118 136L254 0"/>
<path fill="url(#canto)" d="M620 760L710 670C726 654 740 649 760 649H800V760Z"/>
<path fill="none" stroke="url(#linha)" stroke-width="3" d="M330 760L386 704C402 688 418 683 440 683H697"/>
<ellipse class="flash" cx="590" cy="683" rx="90" ry="9" fill="url(#flash)"/>
${luz('M330 760L386 704C402 688 418 683 440 683H697', 3, 0)}${luz('M0 160H60C85 160 102 152 118 136L254 0', 3, 2)}
<g transform="translate(-520 -10) scale(.745)">${marca}</g>
${t(400, 460, 'BRUNO', 88, 800, C.branco, 'class="entra" style="animation-delay:0.3s" text-anchor="middle" letter-spacing="-1"')}
${t(400, 546, 'VITANCOURT', 88, 800, C.branco, 'class="entra" style="animation-delay:0.45s" text-anchor="middle" letter-spacing="-1"')}
${t(400, 612, 'Dev Front-End em formação', 41, 600, C.neon, 'class="entra" style="animation-delay:0.65s" text-anchor="middle"')}
</g>`;
  return svg(800, 760, 'Bruno Vitancourt, dev front-end em formação', corpo.replace('translate(-520 -10)', 'translate(-521 -20)'), { defs: defsBanner, css: cssBanner });
}

// ---------- Títulos de seção ----------
function titulo(texto, w) {
  return svg(w, 48, texto, `<path fill="${C.fundo}" d="M0 0H${w - 48}C${w - 36} 0 ${w - 30} 4 ${w - 24} 11L${w} 48H34C24 48 18 44 12 36L0 18Z"/>
<path fill="url(#prata)" d="M18 13H26C29 13 31 14 33 17L45 35H37C34 35 32 34 30 31Z"/><path fill="${C.neon}" d="M43 24L49 15C50 13.500 52 13 54 13H61L49 32Z"/>
${t(74, 31.500, texto, 20, 700, C.branco)}`);
}

// ---------- Botões ----------
function botao(texto, ic, w) {
  return svg(w, 46, texto, `<rect x="1" y="1" width="${w - 2}" height="44" rx="11" fill="${C.fundo}" stroke="${C.neon}" stroke-width="1.500"/><rect class="luz" pathLength="100" x="1" y="1" width="${w - 2}" height="44" rx="11" stroke-width="2" style="stroke-dasharray:14 86;animation-duration:4s"/>
${icone(ic, 18, 13, 20, C.neon)}${t(50, 28.500, texto, 15, 600, C.branco)}`);
}

// ---------- Tecnologias ----------
function pilha(nome, ic, itens, rodape) {
  const L = 88;
  const tiles = itens.map(([rot, i], k) => {
    const x = 18 + k * (L + 4);
    return `<rect x="${x}" y="70" width="${L}" height="88" rx="10" fill="${C.fundo}"/><rect class="acende" style="animation-delay:${(k * 0.45).toFixed(2)}s" x="${x + 1}" y="71" width="${L - 2}" height="86" rx="9" fill="#0A3B26" fill-opacity=".55" stroke="${C.neon}" stroke-width="1.500"/>${icone(i, x + L / 2 - 16, 84, 32, C.neon)}${t(x + L / 2, 144, rot, 12, 600, C.branco, 'text-anchor="middle"')}`;
  }).join('');
  return svg(400, 214, `${nome}: ${itens.map((i) => i[0]).join(', ')}. ${rodape}`, `${painel(400, 206)}
${icone(ic, 20, 23, 24, C.esmeralda)}${t(56, 42, nome, 19, 700, C.branco)}${tiles}${t(20, 186, rodape, 13, 400, C.texto)}`);
}

// ---------- Projetos ----------
function projeto({ nome, sit, linhas, linhasM, tec, img }) {
  const foto = `data:image/jpeg;base64,${ler(`assets/previas/${img}.jpg`).toString('base64')}`;
  const alt = `${nome}. ${linhas.join(' ')} Situação: ${sit}. Tecnologias: ${tec}.`;
  const recorte = 'M474 0H816V232H640C626 232 616 227 607 216L456 24C446 10 456 0 474 0Z';
  const d = svg(816, 232, alt, `<clipPath id="c"><rect x="1" y="1" width="814" height="230" rx="14"/></clipPath><clipPath id="f"><path d="${recorte}"/></clipPath>
${painel(816, 232)}<g clip-path="url(#c)"><g clip-path="url(#f)"><image href="${foto}" x="450" y="-6" width="366" height="244" preserveAspectRatio="xMidYMid slice"/></g>
<path d="${recorte}" fill="none" stroke="${C.esmeralda}" stroke-width="3"/>${luz("M458 26L607 216C616 227 626 232 640 232H816", 4, 0, 5)}</g>
${t(28, 50, nome, 24, 700, C.branco)}${t(28, 78, sit, 13, 600, C.neon)}
${linhas.map((l, i) => t(28, 114 + i * 23, l, 14.500, 400, C.texto)).join('')}
${t(28, 206, tec, 13, 600, C.esmeralda)}<rect x=".75" y=".75" width="814.500" height="230.500" rx="14" fill="none" stroke="${C.borda}" stroke-width="1.500"/>`);
  const m = svg(400, 420, alt, `<clipPath id="c"><rect x="1" y="1" width="398" height="418" rx="14"/></clipPath><clipPath id="f"><path d="M0 0H400V150L352 196C343 205 334 208 322 208H0Z"/></clipPath>
${painel(400, 420)}<g clip-path="url(#c)"><g clip-path="url(#f)"><image href="${foto}" x="0" y="0" width="400" height="267"/></g>
<path d="M400 150L352 196C343 205 334 208 322 208H0" fill="none" stroke="${C.esmeralda}" stroke-width="3"/>${luz("M400 150L352 196C343 205 334 208 322 208H0", 4, 0, 5)}</g>
${t(22, 250, nome, 23, 700, C.branco)}${t(22, 277, sit, 14, 600, C.neon)}
${linhasM.map((l, i) => t(22, 310 + i * 23, l, 15, 400, C.texto)).join('')}
${t(22, 398, tec, 13.500, 600, C.esmeralda)}<rect x=".75" y=".75" width="398.500" height="418.500" rx="14" fill="none" stroke="${C.borda}" stroke-width="1.500"/>`);
  salvar(`projeto-${img}`, d);
  salvar(`projeto-${img}-mobile`, m);
}

function visual() {
  salvar('banner', banner());
  salvar('banner-mobile', bannerMobile());
  salvar('titulo-sobre', titulo('Sobre mim', 220));
  salvar('titulo-tecnologias', titulo('Tecnologias', 240));
  salvar('titulo-projetos', titulo('Projetos em destaque', 340));
  salvar('titulo-github', titulo('Atividade no GitHub', 325));
  salvar('botao-linkedin', botao('LinkedIn', 'linkedin', 142));
  salvar('botao-whatsapp', botao('WhatsApp', 'whatsapp', 152));
  salvar('botao-email', botao('E-mail', 'mail', 124));
  salvar('tec-frontend', pilha('Front-end', 'layout-panel-top', [['HTML5', 'html5'], ['CSS3', 'css3'], ['JavaScript', 'javascript'], ['React', 'react']], 'Também: Vite e React Router'));
  salvar('tec-backend', pilha('Back-end', 'server', [['Node.js', 'nodedotjs'], ['TypeScript', 'typescript'], ['Deno', 'deno'], ['Supabase', 'supabase']], 'Autenticação e Edge Functions'));
  salvar('tec-banco', pilha('Banco de Dados', 'database', [['PostgreSQL', 'postgresql'], ['SQL', 'database'], ['Supabase', 'supabase'], ['RLS', 'shield-check']], 'Migrations e regras de acesso por linha'));
  salvar('tec-infra', pilha('Infraestrutura', 'cloud', [['Vercel', 'vercel'], ['Git', 'git'], ['GitHub', 'github'], ['npm', 'npm']], 'Versionamento, build e publicação'));
  projeto({ img: 'farias', nome: 'Farias Tele Rações', sit: 'Loja virtual com painel administrativo',
    linhas: ['Tele-entrega de rações e produtos pet, com', 'catálogo, carrinho, acompanhamento de', 'pedidos e resumo pronto para o WhatsApp.'],
    linhasM: ['Tele-entrega de rações e produtos pet, com', 'catálogo, carrinho e pedidos que seguem', 'para o WhatsApp da loja.'], tec: 'React · Vite · Supabase' });
  projeto({ img: 'insanity-store', nome: 'Insanity Store', sit: 'E-commerce em desenvolvimento',
    linhas: ['Doces, snacks e bebidas importadas. Catálogo', 'e contas de clientes já funcionam com dados', 'de demonstração; o checkout vem a seguir.'],
    linhasM: ['Doces, snacks e bebidas importadas.', 'Catálogo e contas já funcionam com dados', 'de demonstração.'], tec: 'React · Vite · Supabase' });
  projeto({ img: 'ct-finger', nome: 'CT Finger Team', sit: 'Site institucional',
    linhas: ['Academia de lutas em Canela, RS. Apresenta', 'modalidades, horários, professores, planos,', 'galeria e canais de contato.'],
    linhasM: ['Academia de lutas em Canela, RS:', 'modalidades, horários, professores, planos', 'e galeria.'], tec: 'HTML · CSS · JavaScript' });
}

// ---------- Estatísticas ----------
const num = (n) => n.toLocaleString('pt-BR');
function cartaoNumeros(d) {
  const it = [['Contribuições', d.total], ['Commits', d.commits], ['Dias ativos', d.diasAtivos], ['Repositórios públicos', d.repos]];
  return svg(400, 214, 'Números dos últimos 12 meses. ' + it.map(([r, v]) => `${r}: ${v}`).join(', '), `${painel(400, 206)}
${t(20, 40, 'Últimos 12 meses', 17, 700, C.branco)}${it.map(([r, v], i) => {
    const x = 20 + (i % 2) * 186, y = 90 + Math.floor(i / 2) * 68;
    return t(x, y, num(v), 30, 700, C.neon) + t(x, y + 22, r, 13, 400, C.texto);
  }).join('')}`);
}
function cartaoLinguagens(lista) {
  const total = lista.reduce((s, l) => s + l[1], 0) || 1;
  const cores = ['#19F58A', '#FFFFFF', '#0A9A55', '#7FA3B8', '#0B5E3A', '#3F5568'];
  const top = lista.slice(0, 6).map(([n, b]) => [n, (b / total) * 100]);
  let x = 20;
  const barra = top.map(([, p], i) => { const w = p * 3.6; const s = `<rect x="${x.toFixed(1)}" y="60" width="${Math.max(w - 2, 1).toFixed(1)}" height="12" fill="${cores[i]}"/>`; x += w; return s; }).join('');
  return svg(400, 214, 'Linguagens dos repositórios públicos. ' + top.map(([n, p]) => `${n}: ${p.toFixed(1)}%`).join(', '), `${painel(400, 206)}
${t(20, 40, 'Linguagens mais usadas', 17, 700, C.branco)}<clipPath id="b"><rect x="20" y="60" width="360" height="12" rx="6"/></clipPath><g clip-path="url(#b)">${barra}</g>
${top.map(([n, p], i) => { const cx = 20 + (i % 2) * 186, y = 106 + Math.floor(i / 2) * 32; return `<rect x="${cx}" y="${y - 10}" width="11" height="11" rx="3" fill="${cores[i]}"/>${t(cx + 20, y, n, 13.500, 600, C.branco)}${t(cx + 164, y, `${p.toFixed(1).replace('.', ',')}%`, 13, 400, C.texto, 'text-anchor="end"')}`; }).join('')}`);
}
function grafico(semanas, total, w, passo, alt) {
  const x0 = (w - semanas.length * passo) / 2, y0 = 78, cel = passo - 3;
  const rampa = ['#0E1B2E', '#07522F', '#0A8A4B', '#0FC46A', '#4DFFAA'];
  const nivel = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
  const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  let s = '', ultimo = -1, ultX = -99;
  semanas.forEach((sem, i) => {
    const x = x0 + i * passo, mes = +sem.contributionDays[0].date.slice(5, 7) - 1;
    if (mes !== ultimo) { if (x - ultX > 28 && x < w - 40) { s += t(x.toFixed(1), y0 - 9, meses[mes], 11.500, 400, C.texto); ultX = x; } ultimo = mes; }
    s += `<g class="entra" style="animation-delay:${(i * 0.025).toFixed(3)}s">`;
    for (const d of sem.contributionDays) s += `<rect x="${x.toFixed(1)}" y="${(y0 + d.weekday * passo).toFixed(1)}" width="${cel.toFixed(1)}" height="${cel.toFixed(1)}" rx="2.500" fill="${rampa[nivel[d.contributionLevel]]}"/>`;
    s += '</g>';
  });
  const yl = y0 + 7 * passo + 20, h = Math.round(yl + 14);
  const leg = w - x0 - 5 * 15 - 36;
  s += t(leg - 8, yl, 'Menos', 11.500, 400, C.texto, 'text-anchor="end"') + rampa.map((c, i) => `<rect x="${leg + i * 15}" y="${yl - 10}" width="12" height="12" rx="2.500" fill="${c}"/>`).join('') + t(leg + 81, yl, 'Mais', 11.500, 400, C.texto);
  return svg(w, h, alt, `${painel(w, h)}${t(x0.toFixed(1), 38, `${num(total)} ${total === 1 ? 'contribuição' : 'contribuições'} ${w > 500 ? 'nos últimos 12 meses' : 'nos últimos 6 meses'}`, 17, 700, C.branco)}${s}`);
}
function desenharStats(d) {
  salvar('stats', cartaoNumeros(d));
  salvar('linguagens', cartaoLinguagens(d.linguagens));
  salvar('contribuicoes', grafico(d.semanas, d.total, 816, 14.700, `Gráfico de contribuições: ${d.total} nos últimos 12 meses`));
  const m = d.semanas.slice(-26), tm = m.flatMap((s) => s.contributionDays).reduce((s, x) => s + x.contributionCount, 0);
  salvar('contribuicoes-mobile', grafico(m, tm, 400, 13.900, `Gráfico de contribuições: ${tm} nos últimos 6 meses`));
}
async function buscar() {
  const cab = { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'User-Agent': 'perfil-stats', 'Content-Type': 'application/json' };
  const lang = 'languages(first:20,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}';
  const query = `query($l:String!){user(login:$l){
    contributionsCollection{totalCommitContributions contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionCount contributionLevel}}}}
    repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){totalCount nodes{name ${lang}}}}
    ${REPOS_EXTRAS.map((r, i) => { const [o, n] = r.split('/'); return `x${i}:repository(owner:"${o}",name:"${n}"){${lang}}`; }).join(' ')}}`;
  const r = await fetch('https://api.github.com/graphql', { method: 'POST', headers: cab, body: JSON.stringify({ query, variables: { l: LOGIN } }) });
  const j = await r.json();
  if (!j.data?.user) throw new Error(`GitHub respondeu ${r.status}: ${JSON.stringify(j.errors ?? j)}`);
  const u = j.data.user, cal = u.contributionsCollection.contributionCalendar, soma = {};
  // O próprio repositório do perfil fica fora: ele só contém o gerador das imagens.
  const repos = [...u.repositories.nodes.filter((n) => n.name !== LOGIN), ...REPOS_EXTRAS.map((_, i) => j.data[`x${i}`]).filter(Boolean)];
  for (const p of repos) for (const e of p.languages.edges) soma[e.node.name] = (soma[e.node.name] ?? 0) + e.size;
  return {
    total: cal.totalContributions, commits: u.contributionsCollection.totalCommitContributions, repos: u.repositories.totalCount,
    diasAtivos: cal.weeks.flatMap((s) => s.contributionDays).filter((d) => d.contributionCount > 0).length,
    linguagens: Object.entries(soma).sort((a, b) => b[1] - a[1]), semanas: cal.weeks,
  };
}

const modo = process.argv[2];
if (modo === 'visual') visual();
else if (modo === 'stats') desenharStats(process.argv[3] ? JSON.parse(readFileSync(process.argv[3], 'utf8')) : await buscar());
else { console.error('Use: node scripts/gerar.mjs visual | stats'); process.exit(1); }
