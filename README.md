# Portfólio · Camila Silva Cavalcante

Portfólio de Camila Silva Cavalcante, estudante de Engenharia de Software na UnB, com foco em desenvolvimento web, arquitetura de software, dados e IA.

**Acesse o site:** https://camilasilvac.github.io/Portfolio/

## Sobre o site

- **Crachá interativo:** a página inicial traz um crachá pendurado num cordão. Dá para arrastá-lo e vê-lo balançar com física de pêndulo, e um clique o vira para mostrar a ficha.
- **Projetos em pastas:** cada projeto é uma pasta. A navegação funciona por arraste, setas ou teclado, a pasta em foco ganha destaque, e o clique abre uma página com a descrição, as tecnologias e os links do projeto.

## Destaques técnicos

- Feito com HTML, CSS e JavaScript puros, sem frameworks, bibliotecas ou etapa de build.
- Física do crachá simulada em JavaScript, com dois pêndulos acoplados (cordão e cartão) e animação por `requestAnimationFrame`.
- Carrossel de pastas com inclinação em 3D calculada a partir da posição de cada pasta durante a rolagem.
- Navegação por teclado, rótulos de acessibilidade e respeito à preferência de movimento reduzido do sistema.
- Layout responsivo e imagens em WebP.

## Estrutura

```
index.html        página principal
css/style.css     estilos
js/data.js        dados dos projetos
js/main.js        carrossel de pastas, janela de detalhes e física do crachá
assets/           foto e imagens das pastas
```
