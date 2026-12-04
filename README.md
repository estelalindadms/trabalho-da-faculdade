# O Recife sujo

O percurso de Samico, Estela e André reúne 49 fotografias autorais, cinco sextilhas, três músicas de artistas pernambucanos e um curta documental. A linguagem gráfica se inspira na xilogravura.

## Editar a base

- A página está em `index.html`.
- Os dados das 49 fotos e as cinco sextilhas estão em `data.js`.
- As imagens estão em `assets/autorais/DSC05656.jpg` e nos demais arquivos da pasta `assets/autorais/`.
- O visual e o tratamento monocromático na exibição estão em `styles.css`.
- Os controles da galeria, a leitura automática e o áudio estão em `app.js`.

O ensaio reúne 49 fotografias autorais: 29 de Samico e 20 de Estela. São 31 imagens de 5 de novembro e 18 de 11 de novembro de 2026. As datas foram confirmadas pela autoria e prevalecem sobre o relógio incorreto da câmera do primeiro conjunto. As localizações pesquisadas e seus registros de verificação estão em `data.js` e `assets/credits.json`. Cada imagem conserva sua autoria e sua data nos créditos.

Os primeiros capítulos recebem apresentação monocromática somente na exibição. O Recife Vivo reúne 32 fotografias: 31 coloridas e a fachada do Trianon em preto e branco. O botão Devolver a cor revela o tratamento original, sem colorizar os registros monocromáticos. A DSC05662, também em preto e branco, integra o interlúdio Recife Esquecido. A galeria ampliada usa as versões web no tratamento fornecido; algumas imagens originais podem já ser monocromáticas. As fotografias não são xilogravuras artesanais.

## Música e leitura

O botão **Percorrer o ensaio** inicia a rolagem e para na entrada do Recife Vivo. **Devolver a cor** revela as fotos e retoma o percurso até o fim. A rolagem pode ser pausada e respeita a preferência de redução de movimento.

Quando a música está ativada, o trecho do Recife Sujo se repete até a entrada do Recife Esquecido. Os outros dois trechos tocam uma vez ao entrar nas respectivas partes. Os MP3 em `assets/audio/` foram recortados a partir dos arquivos fornecidos e nivelados em cerca de −25 LUFS, com entradas e saídas suaves. O controle começa em 55% desse nível. Durante a leitura em voz alta, a música fica ainda mais baixa.

- Recife Sujo · [A Cidade](https://www.youtube.com/watch?v=WVT1XskxUZk) · Chico Science & Nação Zumbi · 1:18,6–1:40,4
- Recife Esquecido · [As Quatro Estações](https://www.youtube.com/watch?v=uiuHLqdambI) · Reginaldo Rossi · 0:08–0:34
- Recife Vivo · [Coco Dub (Afrociberdelia)](https://www.youtube.com/watch?v=d4uNOo4OWa4) · Chico Science & Nação Zumbi · 0:24–0:50

## Abrir e apresentar

Sirva a raiz deste projeto com um servidor HTTP. Não há instalação de pacotes nem etapa de compilação. O site funciona em telas de computador e celular e oferece uma galeria com as 49 fotos, navegação por teclado, controle de volume e pausa da música.

## Licenças

Os créditos e direitos das fotos estão em `assets/credits.json` e no próprio site. A fonte Alfa Slab One é distribuída sob SIL Open Font License 1.1, incluída em `assets/OFL-AlfaSlabOne.txt`.

## Recife vivo e identidade visual

O quinto movimento reúne 32 fotografias, organizadas em sete passagens: trabalho e comércio, histórias em circulação, criação, convivência, pontes, mangue e barcos. O percurso parte das frestas e do desgaste, atravessa permanência, memória e arte, e termina na água em atividade. A ordem constrói uma narrativa visual do Recife sujo ao Recife vivo. O texto e a sextilha aproximam a sobrevivência da cidade do direito de permanecer. O botão Devolver a cor revela o tratamento original das fotos do Recife Vivo; permite rever a apresentação em preto e branco. A fachada do Trianon e o registro de acervo mantêm a monocromia. A preferência Cores originais dispensa essa transição. A linha-matriz que atravessa um rio, forma uma ponte e se ramifica foi desenhada especialmente para esta base em `assets/linha-matriz.svg`. A capa original de O que ainda pulsa aparece na caixa do VHS e no reprodutor do curta.

O refinamento visual e os controles de acesso estão em `enhancements.css` e `enhancements.js`. O painel oferece texto maior, contraste reforçado, retirada de texturas, redução de movimento, cores originais e fonte simples. As preferências são salvas somente no navegador. A leitura tem controles de pausa, retomada e parada.

## Curta documental

O que ainda pulsa tem 17 minutos. O VHS reproduz o MP4 original em 1080p a partir do GitHub Releases. A versão leve em `assets/o-que-ainda-pulsa.mp4` fica disponível no reprodutor da página e como alternativa em caso de demora ou erro. O roteiro inicial está em `assets/roteiro-a3.txt`.

O site também oferece o [MP4 original em 1080p](https://github.com/estelalindadms/trabalho-da-faculdade/releases/tag/documentario-original), publicado em GitHub Releases.

Para trocar o filme, atualize o arquivo no reprodutor de `index.html` e o campo `shortFilm.src` em `data.js`. É possível indicar recursos adicionais em `captionsSrc`, `transcript`, `audioDescriptionSrc` e `signLanguageSrc`.
## GitHub Pages

Esta cópia contém o site diretamente na raiz do repositório e usa caminhos relativos, compatíveis com uma publicação de projeto em GitHub Pages.

Em Settings > Pages, selecione Deploy from a branch, a branch main e a pasta / (root). O arquivo .nojekyll mantém a publicação estática, sem etapa de compilação.

Endereço público: https://estelalindadms.github.io/trabalho-da-faculdade/

Repositório: https://github.com/estelalindadms/trabalho-da-faculdade

Depois de ativar Pages, cada alteração enviada à branch main é publicada automaticamente.

Para testar localmente com Python, execute python -m http.server 8000 na raiz do projeto e abra http://localhost:8000. A publicação online não depende desse servidor nem dos arquivos permanecerem no computador.

## Abertura em cordel

A página inicial apresenta um folheto que abre por clique ou toque na capa e pelo botão Abrir o cordel. Entrar sem animação e Escape entram diretamente no ensaio. A preferência de redução de movimento também torna a abertura imediata. Links para seções chegam ao destino indicado.

As quatro fotos de capa são definidas em coverPhotos, em data.js: DSC05656, DSC05877, DSC05682 e DSC05765. O grupo abre a leitura pelas frestas e fachadas do Recife sujo, preservando a chegada ao rio para o fim do percurso. cordel.js escolhe a imagem uma vez por carregamento e usa localStorage para excluir a última capa exibida. A imagem permanece fixa durante a leitura. As versões de capa preservam o enquadramento integral. O mesmo registro aparece na imagem principal da página.

## Leitura fotográfica da gentrificação

Três imagens do primeiro percurso, de 5 de novembro de 2026, acompanham os estudos existentes. urbanReadings, em data.js, define as legendas e as referências internas. A ampliação usa os mesmos controles da galeria e conserva a autoria, a data e a localização pesquisada.

A feira DSC05655, a travessia DSC05746, as raízes DSC05776 e o píer DSC05779 compõem o Recife Vivo. O movimento sobre permanência reúne quatro fotografias: DSC05689, DSC05813 e DSC05808, do primeiro conjunto, e DSC05867, do percurso de 11 de novembro. As fotos DSC05914, DSC05917 e DSC05662 integram o Recife Esquecido, logo antes do Recife Vivo. Os sebos DSC05670, DSC05691 e DSC05752 aparecem no Recife Vivo. A fachada monocromática DSC05748 entra entre os livros e os DVDs, junto à comparação histórica, aproximando a memória do cinema da sobrevivência da arte nas bancas.

## A sessão continua na calçada

O bloco cinemaMemory em data.js é renderizado por app.js na segunda passagem do Recife Vivo, junto aos sebos. Duas fotografias atuais, DSC05748 e DSC05752, aproximam a fachada e os filmes nas bancas. A fotografia histórica de 1961 compõe a comparação ao lado da fachada atual. A identificação do Trianon é provável por comparação visual. As legendas públicas apresentam o entorno em vez de um endereço não comprovado.

A comparação distingue o Cine Trianon do vizinho Art-Palácio. As datas e as transformações do Art-Palácio vêm da pesquisa de Silva e Pinho (Docomomo, 2024); o sebo histórico na calçada do Trianon é documentado por Kleber Mendonça Filho (Continente, 2013). O projeto do IFPE é apresentado como anúncio de 2024, sem declaração de reabertura concluída. A memória audiovisual recebe um link ao filme do próprio realizador. A comparação visual acrescenta a fotografia de 28/8/1961, de Mário de Carvalho, acervo do Museu da Cidade do Recife, extraída do catálogo oficial Arte Subdesenvolvida (CCBB), pp. 78–79, PDF página 40. A imagem fica ao lado da DSC05748, com data, autoria e fonte. A reprodução de acervo permanece separada das 49 fotografias autorais. O catálogo consultado não explicita licença aberta para essa fotografia; o crédito documenta a procedência, sem declarar uma licença presumida.

A fotografia de arquivo está em `assets/acervo/trianon-1961-mario-de-carvalho.jpg`, em sua resolução publicada de 547 × 370 px, sem recorte ou tratamento adicional. Seus dados estão em `cinemaMemory.comparison.historical` e em `externalImages` de `assets/credits.json`. A imagem de Samico mantém sua ampliação pela galeria; o registro de 1961 abre o JPEG em nova aba.

## Seleção e percurso visual

A seleção reúne 49 fotografias do acervo do projeto. O Recife Sujo reúne 14 fotos em três capítulos. O Recife Esquecido reúne três fotos, e o Recife Vivo reúne 32. As duas fotos do São Luiz e do CENA abrem a passagem dedicada à criação no Recife Vivo. O quarto movimento permanece no cordel. A luz pela fresta, DSC05656, abre o ensaio; a canoa lateral, DSC05942, encerra o Recife Vivo.

As fotografias semelhantes foram comparadas pelo enquadramento, pelo gesto e pela função na narrativa. A galeria preserva DSC05914 para a passagem sob a marquise, DSC05867 para a frente do rio, DSC05879 para a banca de frutas e DSC05923 para a convivência entre edifícios. DSC05915, DSC05872, DSC05880, DSC05883, DSC05926 e DSC05754 ficam em reserva.

Na loja de discos, DSC05896 mantém o plano amplo do trabalho e do acervo, com crédito corrigido para Estela conforme a informação mais recente da autoria. DSC05906 acrescenta o retrato de encontro. DSC05898 e DSC05908 ficam em reserva.

No rio, DSC05934 reúne a ponte, a pessoa com a rede e os remadores. DSC05942 complementa a cena com o barco lateral e fecha o percurso. DSC05935, DSC05936, DSC05937, DSC05937-2, DSC05938 e DSC05944 ficam em reserva por repetição de função ou por desviar o olhar do encerramento escolhido. A seleção de reserva conserva os registros para outras montagens do projeto.

A identificação dos locais distingue evidências visuais, referências pesquisadas e hipóteses ainda a confirmar. A pessoa sentada na calçada acompanha uma pergunta sobre acolhimento e acesso à cidade, sem lhe atribuir uma condição de moradia.

## Revisão de autoria, leitura e cor

O crédito Samir foi atualizado para Samico por orientação do projeto. Samico é a assinatura fotográfica informada, sem associação presumida ao gravador Gilvan Samico. Os 20 créditos de Estela e o crédito histórico de Mário de Carvalho permanecem.

Seu João foi identificado pela autoria nas fotografias DSC05896 e DSC05906. As duas imagens recebem apresentação ampliada em toda a largura da galeria. A identificação não se estende a outras pessoas fotografadas.

As cinco sextilhas são versos originais do projeto. O cordel acompanha o corte de luz no reboco, o carrinho do Recife Esquecido, as mãos que mantêm o cinema e a música em circulação e o trabalho dentro da canoa. O fim do ensaio fotográfico convida a ler o poema. As referências artísticas estão comentadas ao lado dos versos no site e na leitura em texto.

Os textos de apresentação, os cinco movimentos e as 47 legendas foram desenvolvidos. As legendas de localização exibem o recorte geográfico sustentado; os dados de confiança permanecem no arquivo para pesquisa, sem rótulos de identificação pendente na experiência de leitura.

## Acesso ao conteúdo visual e sonoro

Cada fotografia tem uma descrição visual em texto, separada da interpretação poética. Na ampliação, a leitura automática opcional reúne descrição, interpretação e crédito, com pausa e parada dentro da janela; interrompe ao trocar ou fechar e pausa a música. O poema continua integralmente em texto, e é possível retirar a trilha da leitura por voz. A voz depende do suporte do navegador e não substitui um leitor de tela.

A capa do cordel e os atalhos do ensaio oferecem um acesso direto ao painel de acessibilidade em `leitura.html#acessibilidade-percurso`. A página reúne os 49 registros descritos, o cordel, a memória do cinema e a pesquisa sobre gentrificação. O painel salva preferências de texto maior, alto contraste, espaçamento e fotos opcionais neste navegador. A narração permite escolher e experimentar as vozes em português disponíveis no dispositivo, além de selecionar o capítulo, ajustar a velocidade, pausar, retomar, avançar e parar. O painel também orienta a navegação com TalkBack, VoiceOver e teclado e permite restaurar os ajustes visuais. A leitura e os controles nativos de áudio funcionam sem JavaScript. Cada Recife tem uma faixa opcional, 13 dB abaixo do arquivo usado na galeria, sem reprodução automática. Com JavaScript, iniciar outra faixa pausa a anterior. assets/percurso-em-texto.txt oferece o mesmo percurso em texto simples para download. A página apresenta o papel das músicas com os créditos e os tempos dos trechos.

A galeria anuncia número e título ao trocar de foto, direciona o foco ao título ao abrir e devolve o foco ao botão de origem ao fechar. O botão de cor usa estado pressionado, explicação e mensagem textual. Estes recursos passaram por verificações de estrutura e comportamento programático; não constituem uma certificação nem substituem teste com pessoas usuárias de leitores de tela.

As legendas em português fazem parte da imagem do documentário. Recursos adicionais aparecem junto ao reprodutor quando configurados com o conteúdo da montagem final.

### Referências e escopo da acessibilidade

O ensaio usa o eMAG e as WCAG 2.2 como referências. O painel aponta para as orientações do Governo Digital, a explicação da Iberdrola e o canal de relatos do repositório.

- **Perceptível:** descrições das 49 fotos, legendas em português incorporadas à imagem do documentário, alto contraste e ajuste de texto.
- **Operável:** atalhos para conteúdo e menu, foco visível, navegação por teclado, controles de áudio e de movimento e opção de entrar no percurso guiado sem música.
- **Compreensível:** nomes de controles em português, seção de termos em linguagem direta, instruções faladas e ajuda sobre TalkBack e VoiceOver.
- **Robusto:** títulos e regiões semânticos, controles nativos, notificações de estado e alternativa linear disponível sem JavaScript.

O reprodutor tem controles nativos para o documentário, e as legendas em português aparecem na própria imagem.
