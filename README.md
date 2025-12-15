# Event Booking System

Sistema completo de reserva de eventos com Frontend React, Backend Node.js e PostgreSQL.

## 🏗️ Estrutura do Projeto

```
event_booking_front/
├── Backend/                 # API Node.js + Express + Prisma
│   ├── prisma/             # Schema e migrations do banco
│   ├── src/                # Código fonte da API
│   ├── Dockerfile          # Imagem de produção
│   └── Dockerfile.dev      # Imagem de desenvolvimento
├── Frontend/               # Aplicação React + Vite
│   ├── src/               # Código fonte do frontend
│   ├── Dockerfile         # Imagem de produção (nginx)
│   └── Dockerfile.dev     # Imagem de desenvolvimento
├── docker-compose.yml      # Orquestração de produção
├── docker-compose.dev.yml  # Orquestração de desenvolvimento
└── .env.example           # Variáveis de ambiente de exemplo
```

## 🚀 Início Rápido

### Pré-requisitos

- Docker
- Docker Compose

### Configuração

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd event_booking_front
   ```

2. **Configure as variáveis de ambiente**
   ```bash
   cp .env.example .env
   ```
   
   Edite o arquivo `.env` e ajuste as variáveis conforme necessário, especialmente:
   - `JWT_SECRET` - Chave secreta para tokens JWT
   - `JWT_REFRESH_SECRET` - Chave secreta para refresh tokens
   - `POSTGRES_PASSWORD` - Senha do banco de dados

### Executar em Desenvolvimento

```bash
docker-compose -f docker-compose.dev.yml up --build
```

**O que acontece:**
- ✅ PostgreSQL inicia na porta 5432
- ✅ Backend aplica migrations do banco de dados
- ✅ Seed do banco é executado (dados iniciais)
- ✅ Backend inicia em modo watch na porta 3000
- ✅ Frontend inicia com hot reload na porta 5173

**Acessar:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api
- Swagger Docs: http://localhost:3000/api-docs

**Credenciais de Teste:**
- **Admin**: admin@eventbooking.com / Admin@123456
- **Usuário**: user@eventbooking.com / User@123456

### Executar em Produção

```bash
docker-compose up --build -d
```

**O que acontece:**
- ✅ PostgreSQL inicia
- ✅ Backend faz build otimizado
- ✅ Migrations são aplicadas (requer que já existam da etapa de desenvolvimento)
- ✅ Seed é executado
- ✅ Frontend é buildado e servido via nginx

**Acessar:**
- Frontend: http://localhost:5173 (ou porta configurada em FRONTEND_PORT)
- Backend API: http://localhost:3000/api (ou porta configurada em BACKEND_PORT)

## 📋 Comandos Úteis

### Parar os containers
```bash
docker-compose down
# ou para desenvolvimento
docker-compose -f docker-compose.dev.yml down
```

### Parar e remover volumes (limpar banco de dados)
```bash
docker-compose down -v
```

### Ver logs
```bash
docker-compose logs -f
# ou logs de um serviço específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Reconstruir containers
```bash
docker-compose up --build
```

### Executar comandos no container do backend
```bash
# Acessar shell do container
docker exec -it event_booking_api sh

# Executar migrations
docker exec -it event_booking_api npx prisma migrate dev

# Executar seed
docker exec -it event_booking_api npx prisma db seed

# Abrir Prisma Studio
docker exec -it event_booking_api npx prisma studio
```

## 🔧 Variáveis de Ambiente

Principais variáveis configuráveis no arquivo `.env`:

### Banco de Dados
- `POSTGRES_USER` - Usuário do PostgreSQL (padrão: postgres)
- `POSTGRES_PASSWORD` - Senha do PostgreSQL (padrão: postgres)
- `POSTGRES_DB` - Nome do banco (padrão: event_booking)
- `POSTGRES_PORT` - Porta do PostgreSQL (padrão: 5432)

### Backend
- `BACKEND_PORT` - Porta da API (padrão: 3000)
- `DATABASE_URL` - URL de conexão do banco
- `JWT_SECRET` - Chave secreta JWT
- `JWT_EXPIRES_IN` - Tempo de expiração do token (padrão: 7d)
- `JWT_REFRESH_SECRET` - Chave secreta refresh token
- `JWT_REFRESH_EXPIRES_IN` - Tempo de expiração refresh (padrão: 30d)
- `NODE_ENV` - Ambiente (development/production)

### Frontend
- `FRONTEND_PORT` - Porta do frontend (padrão: 5173)
- `VITE_API_URL` - URL da API backend (padrão: http://localhost:3000)

## 🗄️ Banco de Dados

### Migrations

O projeto usa migrations do Prisma para gerenciar o schema do banco de dados. A migration inicial já está criada em `Backend/prisma/migrations/20241212000000_init/`.

**Para criar novas migrations:**

```bash
# Em desenvolvimento - criar nova migration
docker exec -it event_booking_api_dev npx prisma migrate dev --name descricao_mudanca

# Em produção - aplicar migrations pendentes
docker exec -it event_booking_api npx prisma migrate deploy
```

**⚠️ Importante:** As migrations são aplicadas automaticamente quando os containers sobem.

### Seed

O seed é executado automaticamente sempre que os containers sobem em desenvolvimento. Para executar manualmente:

```bash
# Em desenvolvimento
docker exec -it event_booking_api_dev npx prisma db seed

# Em produção
docker exec -it event_booking_api npx prisma db seed
```

### Acessar o banco diretamente

```bash
docker exec -it event_booking_db psql -U postgres -d event_booking
```

## 🔒 Segurança

⚠️ **IMPORTANTE para produção:**

1. Altere todas as senhas e secrets no arquivo `.env`
2. Use senhas fortes e únicas
3. Nunca commite o arquivo `.env` no git
4. Configure CORS adequadamente no backend
5. Use HTTPS em produção
6. Mantenha as dependências atualizadas

## 🐛 Troubleshooting

### Erro "Cannot POST /auth/login"
Este erro ocorre quando você tenta acessar a API sem o prefixo `/api`. A rota correta é:
- ❌ **Errado**: `http://localhost:3000/auth/login`
- ✅ **Correto**: `http://localhost:3000/api/auth/login`

**O frontend já está configurado corretamente** e usa automaticamente o prefixo `/api`.

### Porta já em uso
Se alguma porta estiver em uso, altere no arquivo `.env`:
```env
BACKEND_PORT=3001
FRONTEND_PORT=5174
POSTGRES_PORT=5433
```

### Erro de conexão com o banco
Verifique se o container do PostgreSQL está rodando:
```bash
docker ps | grep postgres
```

### Erro nas migrations ou schema
Limpe o banco e recrie:
```bash
# Para desenvolvimento
docker-compose -f docker-compose.dev.yml down -v
docker-compose -f docker-compose.dev.yml up --build

# Para produção
docker-compose down -v
docker-compose up --build
```

### Frontend não conecta ao backend
Certifique-se de que `VITE_API_URL` no `.env` está correto e que o backend está rodando.

## 📝 Desenvolvimento

### Hot Reload

Em modo desenvolvimento, tanto frontend quanto backend têm hot reload ativado:
- **Frontend**: Vite detecta mudanças automaticamente
- **Backend**: tsx watch reinicia o servidor ao detectar mudanças

### Estrutura de Volumes

Os volumes montados em desenvolvimento permitem editar o código localmente e ver as mudanças refletidas nos containers:
- `./Backend:/app` - Código do backend
- `./Frontend:/app` - Código do frontend
- `node_modules` são mantidos dentro dos containers

## 📚 Documentação da API

A documentação Swagger está disponível em:
- Desenvolvimento: http://localhost:3000/api-docs
- Produção: http://localhost:3000/api-docs

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC.
