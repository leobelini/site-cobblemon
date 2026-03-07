# 🚀 Guia de Deploy - Fly.io

Este guia contém instruções detalhadas para fazer o deploy da aplicação Cobblemon no Fly.io.

## 📋 Pré-requisitos

- Conta no [Fly.io](https://fly.io) (gratuita)
- Fly CLI instalado
- Repositório Git configurado

## 🔧 Instalação do Fly CLI

### macOS/Linux
```bash
curl -L https://fly.io/install.sh | sh
```

### Windows (PowerShell)
```bash
pwsh -Command "iwr https://fly.io/install.ps1 -useb | iex"
```

## 🚀 Processo de Deploy

### 1. Faça login no Fly.io
```bash
fly auth login
```

### 2. Configure as variáveis de ambiente (se necessário)

Edite o arquivo `fly.toml` e ajuste as variáveis:
```toml
[env]
  PUBLIC_SERVER_IP = 'seu-servidor.com'
  PUBLIC_SERVER_PORT = '25565'
```

Ou defina como secrets (mais seguro):
```bash
fly secrets set PUBLIC_SERVER_IP=seu-servidor.com
fly secrets set PUBLIC_SERVER_PORT=25565
```

### 3. Customize o nome da aplicação (opcional)

Edite `fly.toml`:
```toml
app = 'cobblemon-seu-nome'
```

### 4. Lance a aplicação

```bash
# Inicializa e faz o primeiro deploy
fly launch

# Selecione:
# - Região: São Paulo (gru) ou a mais próxima
# - PostgreSQL: Não (não é necessário)
# - Redis: Não (não é necessário)
```

### 5. Acesse sua aplicação

```bash
fly open
```

## 📊 Comandos Úteis

### Monitoramento
```bash
# Logs em tempo real
fly logs

# Status da aplicação
fly status

# Informações detalhadas
fly info
```

### Gerenciamento
```bash
# Atualizar a aplicação
fly deploy

# Reiniciar a aplicação
fly apps restart

# Escalar verticalmente (mudar recursos)
fly scale vm shared-cpu-1x

# Escalar horizontalmente (mais instâncias)
fly scale count 2
```

### SSH e Debug
```bash
# Conectar via SSH
fly ssh console

# Executar comando único
fly ssh console -C "node --version"
```

### Variáveis de Ambiente
```bash
# Listar secrets
fly secrets list

# Adicionar secret
fly secrets set NOME=valor

# Remover secret
fly secrets unset NOME
```

## 🔄 Atualizações Automáticas com GitHub Actions (Opcional)

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Fly.io

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: superfly/flyctl-actions/setup-flyctl@master
      - run: flyctl deploy --remote-only
        env:
          FLY_API_TOKEN: ${{ secrets.FLY_API_TOKEN }}
```

Para configurar:
1. Obtenha seu token: `fly auth token`
2. Adicione como secret no GitHub: Settings → Secrets → `FLY_API_TOKEN`

## 💰 Custos

### Plano Gratuito
- 3 máquinas compartilhadas
- 256MB RAM por máquina
- 160GB de bandwidth/mês
- **Custo: $0**

### Estimativa para Produção
Para um site de servidor Minecraft com tráfego moderado:
- 1 máquina shared-cpu-1x (256MB): ~$1.94/mês
- Bandwidth adicional: ~$0.02/GB
- Total estimado: **$2-5/mês**

## 🛡️ Segurança

### Boas Práticas
1. Use secrets para informações sensíveis
2. Mantenha o `NODE_ENV=production`
3. Configure CORS se necessário
4. Habilite rate limiting para APIs

### Health Checks
O arquivo `fly.toml` já inclui health checks configurados:
```toml
[[http_service.checks]]
  interval = '15s'
  timeout = '10s'
  grace_period = '30s'
  method = 'GET'
  path = '/'
```

## 🌍 Regiões Disponíveis

Regiões recomendadas para Brasil:
- `gru` - São Paulo, Brasil (padrão)
- `iad` - Virginia, EUA
- `bog` - Bogotá, Colômbia

Altere no `fly.toml`:
```toml
primary_region = 'gru'
```

## 🐛 Troubleshooting

### Aplicação não inicia
```bash
# Ver logs detalhados
fly logs

# Verificar health checks
fly checks list
```

### Problemas de memória
```bash
# Aumentar memória
fly scale memory 512
```

### Deploy lento
```bash
# Deploy sem cache
fly deploy --no-cache
```

### Aplicação não responde
```bash
# Reiniciar
fly apps restart

# Verificar se está rodando
fly status
```

## 📚 Recursos Úteis

- [Documentação Fly.io](https://fly.io/docs/)
- [Referência fly.toml](https://fly.io/docs/reference/configuration/)
- [Comunidade Fly.io](https://community.fly.io/)
- [Status do Fly.io](https://status.flyio.net/)

## 💡 Dicas

1. **Auto-scaling**: Configure `auto_stop_machines = 'stop'` para economizar
2. **Logs**: Use `fly logs -a app-name` para ver logs de aplicações específicas
3. **Rollback**: Use `fly releases` e `fly deploy --image` para voltar versões
4. **Staging**: Crie uma app separada para testes antes de produção

---

✨ Deploy configurado com sucesso! Sua aplicação está pronta para o mundo.
