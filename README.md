# Portfólio · Camila Silva Cavalcante

Site de portfólio em HTML, CSS e JavaScript puros, sem dependências nem etapa de build.

- **Crachá interativo** com física de pêndulo: arraste para balançar, clique para virar.
- **Projetos em pastas**: arraste, use as setas ou o teclado; passe o mouse para destacar e clique para abrir os detalhes.

## Estrutura

```
index.html        página principal (texto de apresentação, seções)
css/style.css     estilos
js/data.js        projetos, foto e imagens das pastas  <- edite aqui
js/main.js        carrossel de pastas, modal e física do crachá
assets/foto.jpg   foto do crachá
assets/pastas/    imagens das pastas
```

## Rodar localmente

Abra o `index.html` no navegador. Se preferir um servidor local:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publicar no GitHub Pages

1. Crie um repositório e envie estes arquivos para a branch `main`.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Como editar

- **Projetos:** em `js/data.js`, cada item de `P` tem título (`t`), frase de destaque (`s`), parágrafos (`d`), pontos fortes (`h`), atuação (`r`, opcional), tecnologias (`g`) e links (`l`). Em `l`, use `"usuario/repositorio"` ou uma URL completa.
- **Ordem:** a ordem dos itens de `P` é a ordem das pastas.
- **Imagem da pasta:** o campo `m` escolhe a imagem em `IMGS`.
- **Foto:** troque `assets/foto.jpg` (proporção parecida com 150x170).
- **Texto de apresentação e contato:** em `index.html`. Para incluir LinkedIn e e-mail, adicione dois botões no rodapé (`<footer id="contato">`).
