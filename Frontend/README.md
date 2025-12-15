# Event Booking Frontend

Frontend para sistema de reserva de locais para eventos desenvolvido com React, Vite e TailwindCSS.

## 📌 Integração com Backend

Este frontend está integrado com o backend [event_booking_backend](../event_booking_backend) e utiliza:

- **Autenticação JWT**: Login, registro e refresh tokens
- **API RESTful**: Comunicação com endpoints de venues, bookings e users
- **TwicPics**: Otimização de imagens dos venues

## 🚀 Tecnologias

- React 18
- React Router DOM
- Axios (requisições HTTP)
- TailwindCSS (estilização)
- Vite (build tool)

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Backend rodando em `http://localhost:3000`

## 🔧 Instalação

1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd event_booking_front
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
```bash
cp .env.example .env
```

Edite o arquivo `.env` se necessário:
```
VITE_API_URL=http://localhost:3000/api
```

4. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 📁 Estrutura do Projeto

```
event_booking_front/
├── public/
│   └── spaces/          # Imagens dos espaços
├── src/
│   ├── assets/          # Recursos estáticos
│   ├── components/      # Componentes React
│   │   ├── CalendarWeek.jsx
│   │   ├── Header.jsx
│   │   ├── ModalAdminCancel.jsx
│   │   ├── ModalCancel.jsx
│   │   ├── ModalCancelInfo.jsx
│   │   ├── ModalConfirm.jsx
│   │   ├── ModalEdit.jsx
│   │   ├── ReservationList.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Sidebar.jsx
│   │   └── SpaceCarousel.jsx
│   ├── config/
│   │   └── api.js       # Configuração Axios
│   ├── contexts/
│   │   └── AuthContext.jsx  # Contexto de autenticação
│   ├── pages/
│   │   ├── AdminHome.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── UserHome.jsx
│   │   └── admin/
│   │       ├── Schedule.jsx
│   │       ├── Spaces.jsx
│   │       └── Users.jsx
│   ├── services/        # Serviços de API
│   │   ├── authService.js
│   │   ├── bookingService.js
│   │   ├── userService.js
│   │   └── venueService.js
│   ├── utils/
│   │   ├── demo.js      # Dados demo (fallback)
│   │   └── storage.js   # Utils localStorage
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env                 # Variáveis de ambiente
├── .env.example         # Exemplo de variáveis
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── README.md
└── tailwind.config.js
```

## 🔐 Autenticação

O sistema utiliza **JWT (JSON Web Token)** para autenticação:

1. O usuário faz login através da página `/login`
2. O backend retorna um `token` e um `refreshToken`
3. O token é armazenado no `localStorage` e enviado em todas as requisições
4. Quando o token expira, o sistema automaticamente usa o `refreshToken` para obter um novo token
5. Se o refresh falhar, o usuário é redirecionado para a página de login

### Fluxo de Autenticação

```javascript
// Login
POST /api/auth/login
{ email, password }
→ Retorna { user, token, refreshToken }

// Requisições autenticadas
GET /api/venues
Headers: { Authorization: "Bearer {token}" }

// Refresh automático (interceptor)
POST /api/auth/refresh-token
{ refreshToken }
→ Retorna { token, refreshToken }
```

## 🏢 Gerenciamento de Venues

Os venues (locais) são carregados da API e exibidos no carrossel principal.

### Imagens com TwicPics

As imagens dos venues utilizam **TwicPics** para otimização:

- **Domínio**: `https://viniciuspteste.twic.pics`
- **Formato**: Apenas o nome do arquivo é armazenado no banco
- **Exemplo**: `auditorium-1.jpg` → `https://viniciuspteste.twic.pics/auditorium-1.jpg`

Veja `src/services/venueService.js` para a função `getImageUrl()`.

## 📅 Sistema de Reservas (Bookings)

### Criar Reserva

1. Usuário seleciona local, data e horário
2. Sistema verifica conflitos localmente
3. Envia requisição para API:
```javascript
POST /api/bookings
{
  userId: "...",
  venueId: "...",
  eventName: "Workshop",
  date: "2025-12-20T00:00:00.000Z",
  startTime: "2025-12-20T14:00:00.000Z",
  endTime: "2025-12-20T18:00:00.000Z"
}
```

### Validação de Conflitos

O backend valida conflitos de horário automaticamente:
- Mesmo local
- Mesma data
- Sobreposição de horários
- Status não cancelado

## 👤 Tipos de Usuário

### Usuário Regular
- Acessa `/home`
- Pode criar e gerenciar suas próprias reservas
- Visualiza apenas suas reservas

### Administrador
- Acessa `/admin`
- Pode gerenciar todas as reservas
- Pode gerenciar usuários e venues
- Propriedade `isAdmin: true` no objeto user

## 🎨 Estilização

O projeto usa **TailwindCSS** com cores personalizadas:

```javascript
// tailwind.config.js
colors: {
  cajuhubOrange: '#FF6B35',
  cajuhubBrown: '#5C4033'
}
```

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🔗 Endpoints da API

Base URL: `http://localhost:3000/api`

### Autenticação
- `POST /auth/login` - Login
- `POST /auth/register` - Registrar
- `POST /auth/refresh-token` - Renovar token
- `GET /auth/me` - Usuário atual

### Venues
- `GET /venues` - Listar todos
- `GET /venues/highlights` - Listar destaques
- `GET /venues/:id` - Buscar por ID
- `POST /venues` - Criar (admin)
- `PUT /venues/:id` - Atualizar (admin)
- `DELETE /venues/:id` - Deletar (admin)

### Bookings
- `GET /bookings` - Listar todas
- `POST /bookings` - Criar
- `PUT /bookings/:id` - Atualizar status
- `DELETE /bookings/:id` - Deletar

### Users
- `GET /users` - Listar todos (admin)
- `GET /users/:id` - Buscar por ID
- `POST /users` - Criar
- `PUT /users/:id` - Atualizar
- `DELETE /users/:id` - Deletar

## 📝 Usuários Demo

Para testar o sistema com o backend, use:

```
Admin:
- Email: admin@cajuhub.com
- Senha: admin123

Usuário:
- Email: maria@ex.com
- Senha: user123
```

## 🚨 Tratamento de Erros

O sistema trata erros de forma amigável:

- **401 Unauthorized**: Refresh automático do token
- **403 Forbidden**: Redirecionamento para página apropriada
- **404 Not Found**: Mensagem de recurso não encontrado
- **409 Conflict**: Conflito de reserva (horário ocupado)
- **500 Server Error**: Mensagem genérica de erro

## 🔄 Migração de localStorage para API

O projeto originalmente utilizava `localStorage` para armazenar dados. A integração com a API foi feita mantendo compatibilidade:

- **Antes**: `getReservations()` → localStorage
- **Depois**: `getAllBookings()` → API

Os arquivos `src/utils/demo.js` e `src/utils/storage.js` ainda existem como fallback, mas não são mais utilizados nas páginas principais.

## 📄 Licença

ISC

---
