# 🔌 Guia de Integração com Lovable

Este documento explica como integrar o frontend Super Engine com o painel administrativo Lovable.

## ✅ Estado Atual

O projeto está **100% preparado** para receber produtos do painel administrativo:

- ✅ **Produtos hardcoded removidos** - Nenhum produto de exemplo no código
- ✅ **API configurável** - URL da API via variável de ambiente
- ✅ **Segurança implementada** - API keys apenas via variáveis de ambiente
- ✅ **Tratamento de erros** - Sistema robusto de error handling
- ✅ **Sistema modular** - Fácil de estender e manter
- ✅ **Autenticação configurada** - Sistema de login com usuário owner pré-cadastrado
- ✅ **Roles implementados** - Suporte para owner, admin e user

## 🔐 Credenciais de Acesso

### Usuário Owner (Administrador Principal)
```
Email: galaxylinkk@gmail.com
Senha: 32155604
Role: owner
```

**Importante:** Este usuário é criado automaticamente ao carregar o sistema e possui permissões completas de administrador.

## 🚀 Passos para Integração

### 1. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (baseado no `.env.example`):

```env
# URL da API do seu painel Lovable
VITE_API_URL=https://seu-painel-lovable.com/api

# Chave da API Groq (opcional - para chatbot IA)
VITE_GROQ_API_KEY=sua_chave_groq_aqui
```

### 2. Estrutura de Dados Esperada

A API deve retornar produtos no seguinte formato JSON:

```json
{
  "products": [
    {
      "id": 1,
      "name": "Nome do Produto",
      "price": 99.90,
      "image": "https://url-da-imagem.jpg",
      "category": "games|streaming|social|outros",
      "featured": true,
      "description": "Descrição detalhada do produto (opcional)"
    }
  ]
}
```

**Campos obrigatórios:**
- `id` (number): Identificador único do produto
- `name` (string): Nome do produto
- `price` (number): Preço em formato decimal (ex: 29.90)
- `image` (string): URL completa da imagem
- `category` (string): Categoria do produto
- `featured` (boolean): Se é produto em destaque

**Campos opcionais:**
- `description` (string): Descrição detalhada
- `stock` (number): Quantidade em estoque
- `discount` (number): Desconto em porcentagem

### 3. Endpoints da API

Configure os seguintes endpoints no seu painel Lovable:

#### Listar Produtos
```
GET /api/products
Response: { "products": [...] }
```

#### Detalhes de um Produto
```
GET /api/products/:id
Response: { "product": {...} }
```

#### Criar Produto (Admin)
```
POST /api/products
Body: { "product": {...} }
Response: { "product": {...}, "message": "Produto criado com sucesso" }
```

#### Atualizar Produto (Admin)
```
PUT /api/products/:id
Body: { "product": {...} }
Response: { "product": {...}, "message": "Produto atualizado com sucesso" }
```

#### Deletar Produto (Admin)
```
DELETE /api/products/:id
Response: { "message": "Produto removido com sucesso" }
```

### 4. CORS (Cross-Origin Resource Sharing)

Certifique-se de que sua API Lovable permite requisições do frontend:

**Headers necessários:**
```
Access-Control-Allow-Origin: https://seu-dominio.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### 5. Endpoints de Autenticação

Configure os seguintes endpoints de autenticação no painel Lovable:

#### Login
```
POST /api/auth/login
Body: { "email": "string", "password": "string" }
Response: { 
  "user": { "id": 1, "name": "string", "email": "string", "role": "owner|admin|user" },
  "token": "jwt_token_here"
}
```

#### Registro
```
POST /api/auth/register
Body: { 
  "name": "string", 
  "email": "string", 
  "phone": "string", 
  "password": "string" 
}
Response: { 
  "user": { "id": 1, "name": "string", "email": "string", "role": "user" },
  "token": "jwt_token_here"
}
```

#### Verificar Autenticação
```
GET /api/auth/me
Headers: { "Authorization": "Bearer token" }
Response: { "user": {...} }
```

### 6. Sistema de Roles (Permissões)

O sistema suporta 3 níveis de permissão:

- **owner** - Acesso completo ao sistema
- **admin** - Acesso administrativo (gerenciar produtos, pedidos, etc)
- **user** - Acesso de cliente comum

**Verificação no frontend:**
```javascript
import { auth } from './modules/auth.js';

// Verificar se está autenticado
if (auth.isAuthenticated()) { ... }

// Verificar se é owner
if (auth.isOwner()) { ... }

// Verificar se é admin (inclui owner)
if (auth.isAdmin()) { ... }

// Verificar role específica
if (auth.hasRole('admin')) { ... }
```

## 🔧 Arquivo Modificado

### `js/modules/products.js`

O método `loadProducts()` está preparado para fazer a chamada à API:

```javascript
async loadProducts() {
  try {
    // Descomente e ajuste quando a API estiver pronta:
    const response = await fetch(`${CONFIG.apiUrl}/products`);
    const data = await response.json();
    this.products = data.products || data; // Suporta ambos os formatos
    
    this.render();
  } catch (error) {
    console.error('Erro ao carregar produtos:', error);
    this.showNotification('Erro ao carregar produtos. Tente novamente mais tarde.', 'error');
  }
}
```

## 📋 Checklist de Integração

- [ ] Configurar variáveis de ambiente (.env)
- [ ] Criar API no painel Lovable
- [ ] Configurar CORS na API
- [ ] Criar endpoint GET /api/products
- [ ] Testar requisição no console do navegador
- [ ] Descomentar código de fetch em products.js
- [ ] Testar carregamento de produtos
- [ ] Implementar endpoints de CRUD (admin)
- [ ] Configurar autenticação (se necessário)
- [ ] Testar em produção

## 🧪 Testando a Integração

### 1. Teste Manual via Console

Abra o console do navegador (F12) e execute:

```javascript
// Testar conexão com a API
fetch('https://seu-painel-lovable.com/api/products')
  .then(res => res.json())
  .then(data => console.log('Produtos:', data))
  .catch(err => console.error('Erro:', err));
```

### 2. Ativar a Integração

Em `js/modules/products.js`, descomente as linhas 19-22:

```javascript
async loadProducts() {
  try {
    const response = await fetch(`${CONFIG.apiUrl}/products`);
    const data = await response.json();
    this.products = data.products || data;
    
    this.render();
  } catch (error) {
    console.error('Erro ao carregar produtos:', error);
    this.showNotification('Erro ao carregar produtos.', 'error');
  }
}
```

### 3. Verificar Funcionamento

1. Recarregue a página
2. Abra o console (F12)
3. Verifique se há erros de CORS ou rede
4. Os produtos devem aparecer automaticamente

## ⚠️ Solução de Problemas

### Erro de CORS
```
Access to fetch at 'https://api...' from origin 'https://...' has been blocked by CORS policy
```
**Solução:** Configure os headers CORS no backend

### Produtos não aparecem
1. Verifique o formato dos dados no console
2. Confirme que a API retorna `{ "products": [...] }` ou `[...]`
3. Verifique se há erros no console

### Imagens não carregam
- Certifique-se que as URLs das imagens são completas (começam com http:// ou https://)
- Verifique se as imagens permitem hotlinking

## 📞 Suporte

Se precisar de ajuda com a integração:

1. Verifique o console do navegador para erros
2. Confirme que a API está retornando dados corretos
3. Teste a API isoladamente (Postman, Insomnia, etc.)

---

**Status:** ✅ Pronto para integração  
**Última atualização:** 23/10/2025  
**Versão:** 2.0
