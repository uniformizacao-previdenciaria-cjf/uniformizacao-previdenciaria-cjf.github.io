// Extrai a base de dados de index.html para dados/, um arquivo por conjunto.
// Uso: node ferramentas/exportar-dados.mjs   (rodar antes de cada commit que altere os dados)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const raiz = new URL('..', import.meta.url);
const linha = readFileSync(new URL('index.html', raiz), 'utf8').split('\n').find(l => l.startsWith('const D='));
const D = JSON.parse(linha.slice(8).trim().replace(/;$/, ''));
mkdirSync(new URL('dados/', raiz), { recursive: true });
for (const [nome, valor] of Object.entries(D)) {
  writeFileSync(new URL(`dados/${nome}.json`, raiz), JSON.stringify(valor, null, 1) + '\n');
}
console.log(Object.keys(D).length + ' arquivos em dados/');
