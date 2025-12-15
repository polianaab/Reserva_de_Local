# Event Booking Frontend - Guia Rápido

## 🚀 Para rodar o projeto:

1) Certifique-se que o backend está rodando em http://localhost:3000
2) npm install
3) npm run dev
4) Abra http://localhost:5173

## 👤 Usuários demo (Backend API):

- admin@cajuhub.com / admin123  (admin)
- maria@ex.com / user123        (user)

## 📝 O que foi implementado:

✅ Integração completa com a API do backend
✅ Autenticação JWT com refresh automático
✅ CRUD de venues, bookings e usuários
✅ Validação de conflitos de horário
✅ Tratamento de erros
✅ Permissões (admin vs user)
✅ Imagens otimizadas com TwicPics

## 📚 Documentação:

- README.md - Documentação completa do frontend
- INTEGRACAO.md - Detalhes da integração com backend
- Backend README - ../event_booking_backend/README.md

## 🔧 Configuração:

O arquivo .env já está configurado com:
VITE_API_URL=http://localhost:3000/api

Se precisar alterar, edite o arquivo .env

## 🎯 Estrutura:

src/
  ├── config/api.js          # Configuração Axios
  ├── contexts/              # Contextos React (Auth)
  ├── services/              # Serviços de API
  │   ├── authService.js
  │   ├── bookingService.js
  │   ├── userService.js
  │   └── venueService.js
  ├── pages/                 # Páginas da aplicação
  └── components/            # Componentes reutilizáveis

## 🐛 Resolução de Problemas:

1. Backend não está rodando?
   → Vá para ../event_booking_backend e rode `docker-compose up` ou `npm run dev`

2. Erro de CORS?
   → Verifique se o backend tem CORS habilitado para http://localhost:5173

3. Erro 401?
   → Faça logout e login novamente

4. Axios não instalado?
   → Rode `npm install`
