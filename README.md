# Rende | Calculadora de renda fixa

SPA estática em português brasileiro, sem dependências externas, cadastro ou banco de dados.

## Executar localmente

Abra `index.html` diretamente para utilizar a calculadora. Para testar a instalação PWA e o modo offline, execute `python -m http.server 8000` nesta pasta e abra `http://localhost:8000`. O navegador precisa concluir um primeiro acesso online e registrar o service worker.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Extraia o ZIP e envie **o conteúdo** da pasta `calculadora-rendimentos` para a raiz do repositório (incluindo a pasta `icons`).
3. Em Settings > Pages, selecione Deploy from a branch, branch `main` e pasta `/ (root)`.
4. Acesse a URL HTTPS apresentada pelo GitHub. Nenhum build ou configuração adicional é necessário.

Para atualizar o cache quando publicar uma nova versão, altere o identificador `CACHE` em `sw.js`.

## Estrutura

- `index.html`: estrutura da interface.
- `style.css`: estilos responsivos, tema claro e escuro.
- `finance.js`: funções puras de simulação, conversão de taxas e tributação.
- `app.js`: interface, comparação, gráfico SVG interativo, CSV e LocalStorage.
- `manifest.webmanifest`, `sw.js`, `icons/`: instalação PWA e cache offline.
- `tests.js`: testes automatizados do motor financeiro (`node tests.js`).

## Convenções e limites

O CDI inicial de 13,65% é um parâmetro editável de exemplo, não uma cotação atualizada automaticamente. A taxa permanece constante em cada projeção. CDI calculado por dia útil com base 252, contando segunda a sexta, excluindo os feriados inseridos manualmente; sem lista completa, a quantidade de dias úteis é estimada. A taxa fixa é efetiva: converte-se para taxa mensal equivalente e distribui-se exponencialmente pelos dias corridos do mês de investimento. Aportes ao final de cada mês de investimento, contado a partir da data inicial, inclusive quando coincide com o vencimento (sem rendimento imediato). IR e IOF calculados sobre o ganho individual de cada aporte, na hipótese de resgate integral; IR calculado após IOF. Alíquotas personalizadas podem ser configuradas para as quatro faixas de IR e cada dia de IOF. Não considera taxas de produto, inflação, riscos, variações futuras do CDI, calendários automáticos ou limites de aplicações de instituições. Comparação usa os mesmos valores, datas e aportes, com até oito cenários adicionais. Limites de validação: prazo até 30 anos (ou 360 meses/10.958 dias), valores de até R$ 1 trilhão, CDI/taxa fixa de 0 a 100% e percentual do CDI de 0 a 1.000%. Médias de rendimento não são pagamentos periódicos e a rentabilidade acumulada é ganho/capital total aportado. Resultados são estimativas, não recomendações.

Referências: [B3, convenções de juros](https://www.b3.com.br/pt_br/produtos-e-servicos/negociacao/juros/s_di_train_prog/02-taxas-de-juros.htm), [Receita Federal, tributação 2026](https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026).
