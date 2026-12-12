# Vire uma Lenda

> Escolha uma lenda de Dev City ou envie uma foto e a IA transforma você em personagem.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Licença](https://img.shields.io/badge/licença-MIT-green)

## Sobre o projeto

Uma página de seleção de personagens inspirada nas telas de escolha de jogos de mundo aberto. O visitante clica em um dos personagens (Lucia, Jason ou CJ) e o nome e a cor da tela mudam junto com o personagem em destaque. Também dá para enviar uma foto: a IA recria a pessoa como um personagem em arte estilo GTA VI, com fundo transparente, e ela entra na lista como a opção **Você**.

## Funcionalidades

- Seleção de personagem com um clique, trocando a imagem, o nome e a cor do título
- Envio de foto (PNG, JPG, WebP ou GIF, até 32 MB) para transformá-la em personagem com IA
- Personagem gerado adicionado à lista e selecionado automaticamente
- Mensagens de status durante o processamento e em caso de erro
- Visual com fonte Bangers, fundo de pôr do sol e miniaturas circulares

## Tecnologias

- HTML5, CSS3 e JavaScript puro (sem frameworks)
- [Puter.js](https://developer.puter.com) para a geração de imagem com IA no navegador
- [Google Fonts](https://fonts.google.com/specimen/Bangers) (Bangers)

## Como rodar

```bash
git clone https://github.com/rossi-lucas/vire-uma-lenda.git
cd vire-uma-lenda
```

Abra a pasta no VS Code e rode com a extensão **Live Server** (botão *Go Live*), ou use um servidor local simples:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`. A geração por IA precisa de internet e pede login na Puter na primeira vez.

## Estrutura de pastas

```
.
├── index.html     # estrutura da página
├── styles.css     # estilos e layout
├── scripts.js     # seleção de personagem e geração com IA
└── img/           # personagens e fundo
```

## Aviso

Projeto de estudo, sem fins comerciais. Não tem relação com a Rockstar Games nem com a Take-Two Interactive. *Grand Theft Auto* e *GTA* são marcas de seus respectivos donos.

## Licença

O código é distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

## Autor

**Lucas Rossi Pereira** · [github.com/rossi-lucas](https://github.com/rossi-lucas)
