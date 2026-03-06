# 🎮 Cobblemon Server Website

Website oficial do servidor Cobblemon com monitoramento em tempo real de status e jogadores online.

## 📋 Sobre o Projeto

Este é um website desenvolvido para exibir informações em tempo real sobre um servidor de Minecraft Cobblemon. O site oferece:

- ✅ **Status do servidor** em tempo real (online/offline)
- 👥 **Lista de jogadores** conectados
- 📊 **Informações do servidor** (versão, latência, etc.)
- 🎨 **Interface moderna** com tema Minecraft/Cobblemon
- ⚡ **Atualizações automáticas** sem necessidade de recarregar a página

## 🛠️ Tecnologias Utilizadas

- **[Astro](https://astro.build)** - Framework web moderno e performático
- **[React](https://react.dev)** - Componentes interativos do lado do cliente
- **[TailwindCSS](https://tailwindcss.com)** - Estilização utilitária e responsiva
- **[minecraft-server-util](https://www.npmjs.com/package/minecraft-server-util)** - Consulta de status do servidor Minecraft
- **[TypeScript](https://www.typescriptlang.org)** - Tipagem estática para maior segurança
- **[Astro Icon](https://www.astroicon.dev)** - Sistema de ícones otimizado

## 📦 Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/cobblemon.git
   cd cobblemon
   ```

2. **Instale as dependências**
   ```bash
   yarn install
   # ou
   npm install
   ```

3. **Configure o servidor**
   
   Edite o arquivo `src/api/server/config.ts` com as informações do seu servidor:
   ```typescript
   export const API_CONFIG = {
     SERVER_IP: 'seu-servidor.com',
     SERVER_PORT: 25565,
   };
   ```

4. **Inicie o servidor de desenvolvimento**
   ```bash
   yarn dev
   # ou
   npm run dev
   ```

   O site estará disponível em `http://localhost:4321`

## 🔧 Comandos Disponíveis

| Comando          | Ação                                                    |
| :--------------- | :------------------------------------------------------ |
| `yarn install`   | Instala as dependências do projeto                      |
| `yarn dev`       | Inicia o servidor de desenvolvimento em `localhost:4321`|
| `yarn build`     | Gera os arquivos de produção em `./dist/`               |
| `yarn preview`   | Visualiza a build de produção localmente                |
| `yarn astro`     | Executa comandos CLI do Astro                           |

## 🚀 Deploy no Fly.io

O projeto está configurado para deploy no Fly.io com todas as configurações necessárias incluídas.

### Pré-requisitos

1. **Instale o Fly CLI**
   ```bash
   # macOS/Linux
   curl -L https://fly.io/install.sh | sh
   
   # Windows (PowerShell)
   pwsh -Command "iwr https://fly.io/install.ps1 -useb | iex"
   ```

2. **Faça login no Fly.io**
   ```bash
   fly auth login
   ```

### Deploy

1. **Configure o nome da aplicação (opcional)**
   
   Edite o arquivo `fly.toml` e altere o nome da aplicação:
   ```toml
   app = 'seu-app-name'
   ```

2. **Lance a aplicação**
   ```bash
   # Primeira vez (cria a aplicação)
   fly launch
   
   # Ou, se já configurou tudo manualmente
   fly deploy
   ```

3. **Abra a aplicação**
   ```bash
   fly open
   ```

### Comandos Úteis do Fly.io

```bash
# Ver logs em tempo real
fly logs

# Ver status da aplicação
fly status

# Conectar ao console da aplicação
fly ssh console

# Escalar a aplicação
fly scale count 2

# Configurar variáveis de ambiente
fly secrets set NOME_VARIAVEL=valor

# Atualizar a aplicação
fly deploy
```

### Configurações Importantes

O arquivo `fly.toml` já está configurado com:
- ✅ **Região**: São Paulo (GRU) - altere se necessário
- ✅ **Auto-scaling**: Desliga quando não há tráfego
- ✅ **Health checks**: Verifica se a aplicação está funcionando
- ✅ **HTTPS**: Forçado automaticamente
- ✅ **Memória**: 256MB (ajuste conforme necessário)

### Custos

O Fly.io oferece um plano gratuito que inclui:
- 3 máquinas compartilhadas full-time
- 160GB de tráfego de saída

Perfeito para projetos pequenos e médios!

## 🎨 Personalização

### Alterando o servidor monitorado

Edite `src/api/server/config.ts`:
```typescript
export const API_CONFIG = {
  SERVER_IP: 'seu-servidor.com',
  SERVER_PORT: 25565,
};
```

### Modificando estilos

- Estilos globais: `src/styles/global.css`
- Configuração do Tailwind: Inline no `astro.config.mjs`
- Fontes: Outfit (variável) e Press Start 2P

## 📝 Licença

Este projeto é de código aberto. Sinta-se livre para usar e modificar conforme necessário.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📧 Contato

Para dúvidas ou sugestões sobre o projeto, abra uma issue no GitHub.

---

Desenvolvido com ❤️ usando Astro
