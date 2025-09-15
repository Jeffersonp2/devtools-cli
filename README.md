# 🛠️ DevTools CLI

Uma ferramenta de linha de comando completa para desenvolvedores, criada com Node.js e Commander.js.

## ✨ Funcionalidades

- 🚀 **Inicialização de Projetos** - Cria projetos React, Vue, Node.js, Express, React Native e HTML
- 📁 **Geração de Arquivos** - Gera componentes, páginas, APIs, configurações e utilitários
- 🔧 **Utilitários de Desenvolvimento** - Análise de projeto, limpeza, verificação de dependências
- ℹ️ **Informações do Sistema** - Detalhes completos do ambiente de desenvolvimento
- 🎨 **Interface Colorida** - Terminal com cores e emojis para melhor experiência

## 🚀 Instalação

### Instalação Global (Recomendado)
```bash
npm install -g devtools-cli
```

### Instalação Local
```bash
npm install devtools-cli
npx devtools
```

### Desenvolvimento
```bash
git clone https://github.com/Jeffersonp2/devtools-cli.git
cd devtools-cli
npm install
npm link
```

## 📖 Como Usar

### Menu Interativo
```bash
devtools menu
# ou simplesmente
devtools
```

### Comandos Diretos

#### Inicializar Projeto
```bash
devtools init meu-projeto --template react
devtools init api-backend --template express
devtools init app-mobile --template react-native
```

#### Gerar Arquivos
```bash
devtools generate component Button
devtools generate page Home
devtools generate api users
devtools generate config database
devtools generate util helpers
devtools generate hook useAuth
```

#### Utilitários
```bash
devtools utils
```

#### Informações do Sistema
```bash
devtools info
```

#### Ajuda
```bash
devtools help
```

## 🎯 Templates Disponíveis

### 🚀 Inicialização de Projetos
- **React** - Aplicação React com Create React App
- **Vue** - Aplicação Vue.js com Vite
- **Node.js** - Projeto Node.js básico
- **Express** - API REST com Express.js
- **React Native** - App mobile com React Native
- **HTML** - Projeto HTML/CSS/JS puro

### 📁 Geração de Arquivos
- **Component** - Componente React com CSS
- **Page** - Página completa com layout
- **API** - Rotas de API REST completas
- **Config** - Arquivo de configuração
- **Util** - Utilitário JavaScript
- **Hook** - Hook personalizado React

## 🔧 Utilitários Disponíveis

- **📊 Analisar Projeto** - Análise completa da estrutura
- **🧹 Limpar Projeto** - Remove node_modules e package-lock.json
- **📦 Verificar Dependências** - Lista todas as dependências
- **🌐 Verificar Conectividade** - Testa conexão com serviços
- **📁 Organizar Arquivos** - Cria estrutura de pastas
- **🔍 Buscar Arquivos** - Busca por conteúdo em arquivos
- **📋 Gerar README** - Cria README.md personalizado

## 📊 Informações do Sistema

- 🖥️ Sistema Operacional
- 🟢 Node.js e versões
- 💾 Memória (total, usada, livre)
- ⚡ CPU (modelo, cores, velocidade)
- 📁 Projeto atual
- 🌐 Interfaces de rede
- ⏱️ Uptime do sistema
- 🔧 Variáveis de ambiente

## 🎨 Interface

A CLI possui interface colorida com:
- ✅ Cores para diferentes tipos de mensagem
- 🎯 Emojis para melhor visualização
- 📊 Spinners para operações longas
- 🎨 Títulos estilizados
- 📋 Menus interativos

## 📦 Dependências

- **commander** - Framework para CLI
- **chalk** - Cores no terminal
- **inquirer** - Prompts interativos
- **ora** - Spinners elegantes
- **fs-extra** - Operações de arquivo
- **axios** - Requisições HTTP

## 🛠️ Desenvolvimento

### Estrutura do Projeto
```
devtools-cli/
├── bin/
│   └── devtools.js          # Arquivo principal
├── src/
│   ├── commands/            # Comandos da CLI
│   │   ├── init.js          # Inicialização de projetos
│   │   ├── generate.js      # Geração de arquivos
│   │   ├── utils.js         # Utilitários
│   │   └── info.js          # Informações do sistema
│   ├── utils/               # Utilitários internos
│   └── templates/           # Templates de arquivos
├── package.json
└── README.md
```

### Adicionando Novos Comandos
1. Crie o arquivo em `src/commands/`
2. Implemente a função do comando
3. Importe e registre em `bin/devtools.js`

### Adicionando Novos Templates
1. Crie a função de geração em `src/commands/init.js`
2. Implemente a lógica de criação de arquivos
3. Adicione à lista de opções

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👤 Autor

**Jefferson Oliveira**
- GitHub: [@Jeffersonp2](https://github.com/Jeffersonp2)
- Email: jeffersonpontooliveira@gmail.com

## 🙏 Agradecimentos

- Comunidade Node.js
- Desenvolvedores do Commander.js
- Todos os contribuidores

---

⭐ **Se este projeto te ajudou, não esqueça de dar uma estrela!** ⭐
