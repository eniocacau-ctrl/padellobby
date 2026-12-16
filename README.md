# Padel Lobby

Website institucional estático, responsivo e multipágina, feito com HTML, CSS e JavaScript puro. Não precisa de React, npm ou etapa de build.

## Como executar
- Abra `index.html` no navegador; ou
- Para testar como site local, rode `python -m http.server 8000` na pasta e acesse `http://localhost:8000`.

## Configuração obrigatória antes de publicar
Edite `config.js` e informe apenas dados confirmados pelo clube:
- `reservationUrl`: sistema externo de reservas.
- `tournamentSheetUrl`, `registrationUrl`, `registeredListUrl`, `whatsappGroupUrl` e `tsReplayUrl`: planilha oficial do Google Sheets.
- `whatsappNumber`: número em formato internacional, apenas dígitos.
- `instagramUrl`: perfil oficial.
- `address`: endereço completo.
- `openingHours`: horários.
- `mapEmbedUrl`: reservado para futura incorporação de mapa, se necessário.

A página de contato usa link de pesquisa do Google Maps até que o endereço oficial seja preenchido. Não foram inventados endereço, telefone, horários, história ou links oficiais.

## Páginas
`index.html`, `clube.html`, `estrutura.html`, `torneios.html`, `contato.html`, `privacidade.html`, `cookies.html`, `termos.html`, `aviso-legal.html` e `404.html`.

## Cookies e privacidade
O banner oferece aceitar, rejeitar e personalizar. A escolha é guardada em `localStorage`. Nenhum script analítico ou de marketing é carregado neste projeto-base. Se forem adicionadas ferramentas, conecte-as ao evento `padel:consent-updated` em `script.js` e só inicialize as categorias após consentimento. A minuta jurídica deve ser revisada com as práticas reais do clube e orientação jurídica antes da publicação.

## Imagens
As fotografias de demonstração são carregadas de imagens remotas do Unsplash. Substitua-as por fotografias autorizadas do Padel Lobby antes da publicação final para reforçar a identidade real do clube e controlar desempenho/licenças.

## Publicação
Hospede a pasta inteira em qualquer hospedagem estática. Configure uma página 404 do provedor apontando para `/404.html`. Ative HTTPS e revise os metadados, domínio, política de privacidade e links externos.


## Logo
Coloque o arquivo oficial `logo.png` dentro da pasta `assets/`. Todas as páginas usam `assets/logo.png` no cabeçalho, rodapé e página 404. O mesmo arquivo é usado como favicon. Prefira PNG com fundo transparente e boa resolução.
