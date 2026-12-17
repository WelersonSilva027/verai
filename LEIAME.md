# VerAI

Aplicativo de página única para gerar **espelhos de identificação de paletes** —
uma folha **A4 em paisagem** com descrição, SKU, quantidade e endereço em letras
grandes, para colar no palete.

É **multiempresas**: cada aparelho guarda o nome da sua própria empresa, que sai
no alto de cada folha impressa.

Funciona no navegador do coletor de dados, do celular ou do computador. Depois do
primeiro acesso, **funciona sem internet** e pode ser **instalado na tela inicial**.

---

## 1. Colocar no ar

A pasta é estática — qualquer servidor web serve. Escolha uma das opções:

### Opção A — Servidor no computador da expedição (mais rápido para testar)

1. Dê dois cliques em **`servir.cmd`**.
2. A janela mostra os endereços. Deixe-a aberta.
3. No coletor, abra o navegador e digite o endereço `http://<ip-do-pc>:8080/`.

> Requer Python instalado no computador. A janela precisa ficar aberta.

### Opção B — Servidor da empresa (recomendado para o dia a dia)

Copie todos os arquivos desta pasta para o servidor web interno (IIS, Apache,
nginx, SharePoint como site estático etc.) e divulgue o endereço.

**Use HTTPS sempre que possível.** Sem HTTPS (ou sem `localhost`) os navegadores
bloqueiam a câmera — o leitor do coletor continua funcionando normalmente, só a
leitura pela câmera do aparelho fica indisponível.

### O que não funciona

Abrir o `index.html` com dois cliques (endereço `file://`). Nesse modo o
navegador bloqueia a instalação na tela inicial e o funcionamento offline. O app
abre e imprime, mas sem esses recursos.

---

## 2. Instalar na tela inicial

Com o app aberto pelo endereço do servidor, use o botão **📲 Instalar** na barra
superior. Se o navegador não oferecer a instalação direta, o botão abre as
instruções de cada aparelho:

| Aparelho | Caminho |
|---|---|
| Android / Chrome | Menu **⋮** → **Instalar aplicativo** |
| iPhone / iPad | **Safari** → **Compartilhar** → **Adicionar à Tela de Início** |
| Windows / Chrome ou Edge | Ícone **⊕** na barra de endereço → **Instalar** |

Depois de instalado, o ícone fica junto dos outros aplicativos e abre em janela
própria, sem abas.

---

## 3. Nome da empresa

O VerAI serve a várias empresas. O nome aparece no alto de cada folha, dentro de
um selo escuro, à esquerda de **ESPELHO DE PALETE**.

Para definir: toque em **Empresa**, na barra do topo, escreva o nome e salve.
Enquanto nenhum nome tiver sido definido, o botão fica destacado em amarelo.

- Até **24 caracteres**; sai em maiúsculas na folha.
- Deixando **em branco**, a folha é impressa sem selo nenhum — útil para quem
  não quer identificação na etiqueta.
- O nome fica **neste aparelho**, junto com a base de produtos e o histórico.
  Dois coletores podem rodar empresas diferentes a partir do mesmo endereço.

> Como tudo é guardado por aparelho, não existe "troca de empresa" no meio do
> turno a partir de um cadastro central: quem precisar alternar deve editar o
> campo. Para operação fixa, defina uma vez e esqueça.

---

## 4. Base de produtos

A base liga cada **SKU** a uma **descrição**, para que a descrição apareça sozinha
ao bipar o código.

### Importar do Excel

1. Monte uma planilha com duas colunas: `SKU` e `Descricao`.
2. Salve como **CSV UTF-8 (delimitado por vírgulas)** ou **CSV (separado por ponto e vírgula)**.
3. No app: **🗂️ Base** → **➕ Adicionar / atualizar** (ou **♻️ Substituir tudo**).

O app aceita separador `;`, `,` ou tabulação, com ou sem acentos, em UTF-8 ou ANSI.
Use **`modelo-produtos.csv`** desta pasta como ponto de partida.

### SKU com zeros à esquerda

O SKU é tratado **sempre como texto**: `001234` continua `001234`.

Cuidado apenas no Excel: se a coluna estiver formatada como número, **o próprio
Excel** apaga os zeros antes de salvar. Para evitar:

- formate a coluna como **Texto** antes de digitar, ou
- escreva `="001234"` na célula.

O app reconhece as duas formas e também o prefixo de apóstrofo (`'001234`).

### Outras ações

Dentro de **🗂️ Base** você também pode buscar, remover itens, **exportar a base em
CSV** (backup) e **baixar o modelo**. O botão **Carregar exemplos** inclui 10
produtos fictícios para testar.

> A base, o histórico e as preferências ficam salvos **neste navegador, neste
> aparelho** (localStorage). Nada sai do aparelho. Cada coletor tem a sua cópia —
> exporte e importe o CSV para manter todos iguais.

---

## 5. Uso no dia a dia

1. **Bipe o SKU** (o campo já começa com o foco) ou digite e aperte **Enter**.
   A descrição aparece sozinha; se o SKU não existir na base, digite a descrição —
   ela é salva na base ao imprimir.
2. **Quantidade** em unidades (teclado numérico, com os botões − e +).
3. **Endereço** do palete.
4. **Cópias**, se precisar de mais de uma folha igual.
5. **🖨️ IMPRIMIR**.

Na janela de impressão, confirme: **A4 · Paisagem · Margens: Nenhuma**.

Depois de imprimir, o app limpa SKU, descrição e quantidade e **mantém o
endereço**, pronto para o próximo palete da mesma rua.

### Atalhos

| Tecla | Ação |
|---|---|
| **Enter** no SKU | busca o produto e pula para a quantidade |
| **Enter** no endereço | imprime |
| **F2** | imprime |
| **F4** | volta para o campo SKU |

### Câmera

O botão **📷** ao lado do SKU lê código de barras e QR Code pela câmera do
aparelho — alternativa ao leitor do coletor. Exige HTTPS (ou localhost) e
permissão de câmera no navegador.

Cada espelho impresso leva um QR Code no canto. Ao lê-lo com a câmera, o app
repõe SKU, quantidade e endereço daquele palete.

### Histórico e reimpressão

- **↺ Reimprimir** repete o último espelho.
- **🕘 Histórico** guarda os **últimos 20** espelhos impressos, com botão de
  reimprimir qualquer um deles. A reimpressão recarrega os campos e **não** limpa
  o formulário.

---

## 6. Validação

A impressão só acontece com **SKU**, **descrição**, **quantidade maior que zero**
e **endereço** preenchidos. O que faltar fica **destacado em vermelho** e nada é
impresso nem gravado no histórico.

---

## 7. A folha impressa

- **A4 paisagem, uma página por cópia** — nunca quebra em duas.
- **Margem de segurança de 5 mm** em todos os lados: nenhuma borda é cortada.
- A **fonte da descrição diminui sozinha** quando o texto é longo, sem estourar a
  caixa nem invadir os outros campos.
- Preto sobre branco, alto contraste, para leitura à distância no corredor.

---

## 8. Configurações (⚙️)

| Opção | O que faz |
|---|---|
| Imprimir QR Code na folha | liga/desliga o QR do canto inferior direito |
| Bipe ao ler código | som e vibração ao reconhecer um código pela câmera |
| Salvar SKU novo automaticamente | grava na base, ao imprimir, o SKU que ainda não existe |
| Manter o endereço após imprimir | limpa só SKU, descrição e quantidade |
| **Atualizar aplicativo** | baixa de novo a versão publicada no servidor |

Use **Atualizar aplicativo** depois de publicar uma versão nova no servidor: ele
limpa o cache local e recarrega.

---

## 9. Arquivos da pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | o aplicativo inteiro (telas, estilos e código) |
| `sw.js` | service worker — faz o app funcionar offline |
| `manifest.webmanifest` | dados de instalação na tela inicial |
| `icons/`, `favicon.ico` | ícones do aplicativo |
| `modelo-produtos.csv` | modelo de planilha para importar |
| `servir.cmd` | sobe um servidor local para testes |
| `LEIAME.md` | este documento |

Para publicar, copie **todos** eles mantendo a estrutura de pastas.

---

## 10. Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| Sai em retrato, ou cortado | ajuste na janela de impressão | escolha **A4**, **Paisagem**, **Margens: Nenhuma** |
| Sai uma página em branco a mais | margens do navegador | **Margens: Nenhuma** / **Sem margens** |
| Botão **Instalar** não aparece | aberto como `file://`, ou já instalado | publique em `http://`/`https://` |
| Câmera não abre | endereço sem HTTPS ou permissão negada | publique em HTTPS e libere a câmera |
| Zeros à esquerda sumiram | o Excel converteu o SKU em número | formate a coluna como **Texto** e exporte de novo |
| Não abre sem internet | nunca carregou online, ou `file://` | abra uma vez conectado pelo endereço do servidor |
| A base sumiu | limpeza de dados do navegador | reimporte o CSV (exporte backups) |

---

## 11. Link de teste (Claude Artifacts)

Há uma cópia deste app publicada como artifact, para testar no coletor antes de
publicar no servidor:

**https://claude.ai/artifact/TAWbwN8cYfAoc1grEpyp6u**

O **mesmo `index.html`** serve os dois mundos — ele percebe sozinho onde está
rodando:

| | Servidor da empresa | Link de teste |
|---|---|---|
| Botão principal | **IMPRIMIR** — vai direto à impressora | **GERAR PDF A4** — salva o PDF |
| Câmera | funciona (com HTTPS) | bloqueada pela moldura |
| Instalar na tela inicial | funciona | não |
| Offline | funciona | não |
| Base, histórico, validação, prévia | funcionam | funcionam |

No link, o espelho sai como **PDF A4 paisagem vetorial** (texto de verdade, não
foto da tela) — abra e use **Imprimir** do próprio aparelho para mandar à
impressora central. O resultado impresso é o mesmo.

> **Para abrir no coletor:** o link é privado. Entre na mesma conta Claude no
> navegador do coletor. Para liberar a colegas, use **Compartilhar** na página do
> artifact. Quem estiver fora da organização consegue ver o app, mas não consegue
> gerar o PDF.

Este link serve para **conferir ergonomia, leitura do coletor e o desenho da
folha**. A versão de produção é a desta pasta, publicada no servidor.

---

## 12. Publicar no GitHub Pages

Caminho mais rápido para um endereço **HTTPS** de verdade — com ele voltam a
funcionar câmera, uso offline e instalação na tela inicial.

1. Crie um repositório **vazio** em https://github.com/new
   (sem README; **público**, porque o Pages em repositório privado exige plano pago).
2. Dê dois cliques em **`publicar-no-github.cmd`** e responda usuário e nome do repositório.
3. Quando terminar, abra `Settings → Pages` do repositório e escolha
   **Deploy from a branch → main → / (root)**. Só na primeira vez.

O app fica em `https://<usuario>.github.io/<repositorio>/`.

### O que vai para o repositório

Só o aplicativo. **Nenhum dado de produto da empresa** — a base de cada coletor
fica no navegador do aparelho, nunca em arquivo. O `.gitignore` já barra
`base-produtos.csv` e `produtos.csv` caso alguém exporte um backup dentro da pasta.
O `modelo-produtos.csv` versionado tem apenas produtos fictícios.

Sendo repositório público, fica visível o **código** do aplicativo. Nenhum nome de
empresa vai junto: o nome é digitado em cada aparelho e guardado só lá. Se mesmo
assim o código não puder ficar aberto, as alternativas são o servidor interno
(seção 1) ou um plano pago do GitHub com repositório privado.
