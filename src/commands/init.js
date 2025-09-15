const chalk = require('chalk');
const ora = require('ora');
const inquirer = require('inquirer');
const fs = require('fs-extra');
const path = require('path');

async function initCommand(projectName, options = {}) {
  try {
    console.log(chalk.cyan.bold('\n🚀 Inicializando novo projeto...\n'));
    
    let template = options.template;
    let confirmAll = options.yes;
    
    // Se não foi fornecido template, perguntar
    if (!template) {
      const { selectedTemplate } = await inquirer.prompt([
        {
          type: 'list',
          name: 'selectedTemplate',
          message: 'Escolha o template do projeto:',
          choices: [
            { name: '⚛️  React App', value: 'react' },
            { name: '💚 Vue.js App', value: 'vue' },
            { name: '🟢 Node.js API', value: 'node' },
            { name: '🚀 Express API', value: 'express' },
            { name: '📱 React Native', value: 'react-native' },
            { name: '🌐 HTML/CSS/JS', value: 'html' }
          ]
        }
      ]);
      template = selectedTemplate;
    }
    
    // Se não foi fornecido nome do projeto, perguntar
    if (!projectName) {
      const { name } = await inquirer.prompt([
        {
          type: 'input',
          name: 'name',
          message: 'Nome do projeto:',
          validate: (input) => {
            if (!input.trim()) {
              return 'Nome do projeto é obrigatório!';
            }
            if (fs.existsSync(input)) {
              return 'Diretório já existe!';
            }
            return true;
          }
        }
      ]);
      projectName = name;
    }
    
    // Confirmar criação
    if (!confirmAll) {
      const { confirm } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'confirm',
          message: `Criar projeto "${projectName}" com template "${template}"?`,
          default: true
        }
      ]);
      
      if (!confirm) {
        console.log(chalk.yellow('❌ Operação cancelada.'));
        return;
      }
    }
    
    const spinner = ora('Criando projeto...').start();
    
    // Criar diretório do projeto
    await fs.ensureDir(projectName);
    
    // Gerar arquivos baseados no template
    await generateProjectFiles(projectName, template);
    
    spinner.succeed(chalk.green(`✅ Projeto "${projectName}" criado com sucesso!`));
    
    // Mostrar próximos passos
    console.log(chalk.cyan('\n📋 Próximos passos:'));
    console.log(chalk.white(`  cd ${projectName}`));
    
    switch (template) {
      case 'react':
        console.log(chalk.white('  npm install'));
        console.log(chalk.white('  npm start'));
        break;
      case 'vue':
        console.log(chalk.white('  npm install'));
        console.log(chalk.white('  npm run dev'));
        break;
      case 'node':
      case 'express':
        console.log(chalk.white('  npm install'));
        console.log(chalk.white('  npm start'));
        break;
      case 'react-native':
        console.log(chalk.white('  npm install'));
        console.log(chalk.white('  npx react-native run-android'));
        break;
      case 'html':
        console.log(chalk.white('  Abra index.html no navegador'));
        break;
    }
    
    console.log(chalk.green('\n🎉 Projeto pronto para desenvolvimento!'));
    
  } catch (error) {
    console.error(chalk.red('❌ Erro ao criar projeto:'), error.message);
  }
}

async function generateProjectFiles(projectName, template) {
  const projectPath = path.join(process.cwd(), projectName);
  
  switch (template) {
    case 'react':
      await generateReactProject(projectPath);
      break;
    case 'vue':
      await generateVueProject(projectPath);
      break;
    case 'node':
      await generateNodeProject(projectPath);
      break;
    case 'express':
      await generateExpressProject(projectPath);
      break;
    case 'react-native':
      await generateReactNativeProject(projectPath);
      break;
    case 'html':
      await generateHtmlProject(projectPath);
      break;
  }
}

async function generateReactProject(projectPath) {
  const packageJson = {
    name: path.basename(projectPath),
    version: '1.0.0',
    private: true,
    dependencies: {
      react: '^18.2.0',
      'react-dom': '^18.2.0',
      'react-scripts': '5.0.1'
    },
    scripts: {
      start: 'react-scripts start',
      build: 'react-scripts build',
      test: 'react-scripts test',
      eject: 'react-scripts eject'
    },
    browserslist: {
      production: ['>0.2%', 'not dead', 'not op_mini all'],
      development: ['last 1 chrome version', 'last 1 firefox version', 'last 1 safari version']
    }
  };
  
  await fs.writeJson(path.join(projectPath, 'package.json'), packageJson, { spaces: 2 });
  
  // Criar estrutura de pastas
  await fs.ensureDir(path.join(projectPath, 'src', 'components'));
  await fs.ensureDir(path.join(projectPath, 'public'));
  
  // Criar arquivos
  await fs.writeFile(path.join(projectPath, 'public', 'index.html'), `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>React App</title>
</head>
<body>
    <div id="root"></div>
</body>
</html>
  `.trim());
  
  await fs.writeFile(path.join(projectPath, 'src', 'index.js'), `
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
  `.trim());
  
  await fs.writeFile(path.join(projectPath, 'src', 'App.js'), `
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 React App Criado com DevTools CLI!</h1>
        <p>Bem-vindo ao seu novo projeto React.</p>
      </header>
    </div>
  );
}

export default App;
  `.trim());
  
  await fs.writeFile(path.join(projectPath, 'src', 'App.css'), `
.App {
  text-align: center;
}

.App-header {
  background-color: #282c34;
  padding: 20px;
  color: white;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

h1 {
  margin-bottom: 20px;
}
  `.trim());
}

async function generateExpressProject(projectPath) {
  const packageJson = {
    name: path.basename(projectPath),
    version: '1.0.0',
    description: 'Express API criada com DevTools CLI',
    main: 'app.js',
    scripts: {
      start: 'node app.js',
      dev: 'nodemon app.js'
    },
    dependencies: {
      express: '^4.18.2',
      cors: '^2.8.5',
      dotenv: '^16.3.1'
    },
    devDependencies: {
      nodemon: '^3.0.1'
    },
    author: 'Jefferson Oliveira',
    license: 'MIT'
  };
  
  await fs.writeJson(path.join(projectPath, 'package.json'), packageJson, { spaces: 2 });
  
  await fs.writeFile(path.join(projectPath, 'app.js'), `
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rotas
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Express API criada com DevTools CLI!',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(\`🚀 Servidor rodando em http://localhost:\${PORT}\`);
});
  `.trim());
  
  await fs.writeFile(path.join(projectPath, '.env'), `
PORT=3000
NODE_ENV=development
  `.trim());
  
  await fs.writeFile(path.join(projectPath, '.gitignore'), `
node_modules/
.env
*.log
.DS_Store
  `.trim());
}

async function generateHtmlProject(projectPath) {
  await fs.writeFile(path.join(projectPath, 'index.html'), `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Projeto HTML</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>🚀 Projeto HTML Criado com DevTools CLI!</h1>
            <p>Bem-vindo ao seu novo projeto HTML/CSS/JS.</p>
        </header>
        
        <main>
            <section class="features">
                <h2>✨ Funcionalidades</h2>
                <ul>
                    <li>HTML5 semântico</li>
                    <li>CSS3 moderno</li>
                    <li>JavaScript ES6+</li>
                    <li>Responsivo</li>
                </ul>
            </section>
        </main>
        
        <footer>
            <p>&copy; 2024 - Criado com DevTools CLI</p>
        </footer>
    </div>
    
    <script src="script.js"></script>
</body>
</html>
  `.trim());
  
  await fs.writeFile(path.join(projectPath, 'style.css'), `
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: #333;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

header {
    text-align: center;
    color: white;
    margin-bottom: 40px;
}

header h1 {
    font-size: 2.5rem;
    margin-bottom: 10px;
}

header p {
    font-size: 1.2rem;
    opacity: 0.9;
}

main {
    background: white;
    border-radius: 10px;
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    margin-bottom: 20px;
}

.features h2 {
    color: #667eea;
    margin-bottom: 20px;
    font-size: 1.8rem;
}

.features ul {
    list-style: none;
}

.features li {
    padding: 10px 0;
    border-bottom: 1px solid #eee;
    position: relative;
    padding-left: 30px;
}

.features li:before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #667eea;
    font-weight: bold;
}

footer {
    text-align: center;
    color: white;
    opacity: 0.8;
}

@media (max-width: 768px) {
    header h1 {
        font-size: 2rem;
    }
    
    main {
        padding: 20px;
    }
}
  `.trim());
  
  await fs.writeFile(path.join(projectPath, 'script.js'), `
// JavaScript para o projeto HTML
console.log('🚀 Projeto HTML carregado com sucesso!');

// Adicionar interatividade
document.addEventListener('DOMContentLoaded', function() {
    const features = document.querySelectorAll('.features li');
    
    features.forEach((feature, index) => {
        feature.style.animationDelay = \`\${index * 0.1}s\`;
        feature.classList.add('fade-in');
    });
});

// Adicionar CSS para animação
const style = document.createElement('style');
style.textContent = \`
    .fade-in {
        animation: fadeIn 0.5s ease-in forwards;
        opacity: 0;
    }
    
    @keyframes fadeIn {
        to {
            opacity: 1;
        }
    }
\`;
document.head.appendChild(style);
  `.trim());
}

// Implementações simplificadas para outros templates
async function generateVueProject(projectPath) {
  // Implementação básica do Vue
  const packageJson = {
    name: path.basename(projectPath),
    version: '1.0.0',
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview'
    },
    dependencies: {
      vue: '^3.3.0'
    },
    devDependencies: {
      vite: '^4.4.0',
      '@vitejs/plugin-vue': '^4.2.0'
    }
  };
  
  await fs.writeJson(path.join(projectPath, 'package.json'), packageJson, { spaces: 2 });
  await fs.writeFile(path.join(projectPath, 'index.html'), '<div id="app"></div><script type="module" src="/src/main.js"></script>');
}

async function generateNodeProject(projectPath) {
  const packageJson = {
    name: path.basename(projectPath),
    version: '1.0.0',
    main: 'index.js',
    scripts: {
      start: 'node index.js',
      dev: 'nodemon index.js'
    },
    dependencies: {},
    devDependencies: {
      nodemon: '^3.0.1'
    }
  };
  
  await fs.writeJson(path.join(projectPath, 'package.json'), packageJson, { spaces: 2 });
  await fs.writeFile(path.join(projectPath, 'index.js'), 'console.log("🚀 Node.js app criada com DevTools CLI!");');
}

async function generateReactNativeProject(projectPath) {
  const packageJson = {
    name: path.basename(projectPath),
    version: '1.0.0',
    scripts: {
      android: 'react-native run-android',
      ios: 'react-native run-ios',
      start: 'react-native start'
    },
    dependencies: {
      react: '^18.2.0',
      'react-native': '^0.72.0'
    }
  };
  
  await fs.writeJson(path.join(projectPath, 'package.json'), packageJson, { spaces: 2 });
}

module.exports = initCommand;
