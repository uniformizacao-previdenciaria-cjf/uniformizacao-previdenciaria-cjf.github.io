# Eixo 3 · Uniformização de entendimentos e dupla competência previdenciária

Rol de divergências de entendimento em matéria previdenciária, processuais e de mérito, entre os juizados e os tribunais das seis regiões, com a indicação do caminho possível para cada uma.

Material de estudo, sem caráter oficial. Não representa posição do Conselho da Justiça Federal nem dos tribunais.

Site: https://uniformizacao-previdenciaria-cjf.github.io

## Dados

O site é uma página única, `index.html`, que traz a base de dados na linha `const D=`. A pasta `dados/` guarda uma cópia legível da mesma base, um arquivo por conjunto, para que o histórico mostre o que mudou em cada atualização. Depois de alterar os dados em `index.html`, rode:

    node ferramentas/exportar-dados.mjs

As planilhas (posições, notas de prioridade, cálculo do IDJP, incidentes e matriz da TNU) são geradas na própria página, em Método e fontes, Dados abertos.

### Escolha dos temas por região

O quadro "O que cada região escolheu", em Andamento dos temas, lê o conjunto `escolhas`. Só deve ser preenchido depois da escolha formal, neste formato:

    {"TRF1": [{"tema": "hidrocarbonetos", "especie": "IRDR", "processo": "", "relator": "", "consulta": "", "ata": ""}]}
