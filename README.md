# Guia Comercial de Ipaba · Front-end

MVP da disciplina **Desenvolvimento Front-end Avançado**. É o front-end de um guia comercial para a cidade de Ipaba (MG): o morador encontra comércios e serviços, consulta horários de ônibus **municipais e intermunicipais** e pode enviar o cadastro do seu próprio negócio.

> Os dados são **fictícios** e ficam em arquivos JSON. A leitura passa por um serviço que simula um servidor (com atraso e possibilidade de falha), então não há back-end.

## Problema que resolve

Em cidades pequenas, informações como "quem faz tal serviço?" e "que horas sai o ônibus?" acabam em grupos de WhatsApp. O guia reúne tudo em um só lugar, com busca e filtros.

## Tecnologias

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [React Router v6](https://reactrouter.com/)
- CSS puro, responsivo (sem biblioteca de UI)

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
git clone https://github.com/SEU-USUARIO/guia-ipaba-front.git
cd guia-ipaba-front
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Testa a versão de produção localmente |

## Páginas e rotas

| Rota | Página | Destaques |
|---|---|---|
| `/` | Início | Busca, categorias, destaques |
| `/empresas` | Comércios | Busca, filtro por categoria, favoritos, estados de carregamento, erro e vazio |
| `/empresas/:id` | Perfil da empresa | `useParams`, botão "Como chegar", compartilhar, modal de confirmação |
| `/onibus` | Horários de ônibus | Abas municipal / intermunicipal, filtro por destino, destaque da próxima saída |
| `/cadastro` | Anuncie | Formulário com validação, modal de confirmação, envio simulado e redirecionamento |
| `*` | 404 | Página para URLs inexistentes |

## Componentes reutilizáveis

| Componente | Onde é usado |
|---|---|
| `Header` | Todas as páginas |
| `SearchBar` | Início, Comércios e Ônibus |
| `EmpresaCard` | Início e Comércios |
| `Alerta` (sucesso, erro, aviso) | Início, Comércios, Perfil, Ônibus e Cadastro |
| `Modal` | Perfil e Cadastro |
| `Tooltip` | Header, Perfil, Comércios, Ônibus e Cadastro |
| `Botao`, `Loader`, `EstadoVazio` | Várias páginas |

## Hooks

- **React:** `useState`, `useEffect`, `useCallback`
- **React Router:** `useNavigate`, `useParams`, `useLocation`, `useSearchParams`
- **Hooks próprios:** `useCarregar` (carrega dados do JSON com loading/erro) e `useFavoritos` (favoritos salvos no `localStorage`)

## Usabilidade

- Indicadores de carregamento e botões com estado de "enviando"
- Alertas de sucesso, erro e aviso após as ações
- Tooltips em botões e ícones
- Mensagens contextuais: "Nenhum item encontrado", "Empresa não encontrada", "Erro ao carregar"
- Filtros e busca guardados na URL (a página pode ser compartilhada)
- Layout responsivo (desktop, tablet e celular) e menu recolhível no mobile
- Para ver o estado de erro, use a opção **"Simular falha (demonstração)"** em Comércios

## Estrutura de pastas

```
src/
├── components/   # Componentes reutilizáveis
├── pages/        # Uma pasta/arquivo por página (rota)
├── hooks/        # Hooks próprios
├── services/     # api.js: simula o servidor lendo os JSON
├── data/         # empresas.json e onibus.json
├── styles/       # global.css
├── App.jsx       # Definição das rotas
└── main.jsx      # Ponto de entrada
```
