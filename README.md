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
