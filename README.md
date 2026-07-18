# Revelar — Oficina de Fotografia Analógica

Landing page simples em **HTML, CSS e JavaScript puro** para divulgação e
inscrição em uma oficina online de fotografia analógica.

## Estrutura

```
revelar-oficina/
├── index.html          # marcação da página
├── css/
│   └── style.css        # paleta, tipografia e layout
├── js/
│   └── script.js         # interações e consumo da API ViaCEP
└── README.md
```

## Conteúdo da página

- **Cabeçalho** com o nome do projeto (REVELAR).
- **Hero** com slogan e botão de chamada para ação ("Inscreva-se na turma"),
  que rola a página até o formulário e foca no primeiro campo (JavaScript).
- **Seção "O rolo"** com o programa da oficina em 3 encontros.
- **Formulário de inscrição/contato** (nome, e-mail, mensagem) que exibe uma
  mensagem de agradecimento ao ser enviado, sem recarregar a página.
- **Consumo da API [ViaCEP](https://viacep.com.br/)**: ao digitar um CEP
  válido, o endereço, cidade e estado são preenchidos automaticamente.
- **Paleta e tipografia** inspiradas em fotografia analógica: tons de
  câmara escura, papel fotográfico e luz de segurança vermelha, com as
  fontes Fraunces (títulos), IBM Plex Sans (texto) e IBM Plex Mono
  (detalhes/EXIF).

## Como rodar localmente

Basta abrir o arquivo `index.html` em um navegador. Como o projeto consome
a API ViaCEP via `fetch`, é recomendável servir os arquivos por um
servidor local em vez de abrir via `file://`, por exemplo:

```bash
npx serve .
# ou
python3 -m http.server 8080
```

## Fluxo de Git

O projeto usa duas branches principais:

- `main` — versão estável, pronta para publicação.
- `develop` — branch de desenvolvimento, onde novas funcionalidades e
  ajustes são feitos antes de serem integrados à `main`.

Fluxo sugerido para novas mudanças:

```bash
git checkout develop
git checkout -b feature/nome-da-feature
# ... alterações ...
git commit -m "feat: descrição da mudança"
git checkout develop
git merge feature/nome-da-feature
# quando estiver estável:
git checkout main
git merge develop
```