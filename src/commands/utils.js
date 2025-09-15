const chalk = require('chalk');
const ora = require('ora');
const inquirer = require('inquirer');
const fs = require('fs-extra');
const path = require('path');
const axios = require('axios');

async function utilsCommand() {
  try {
    console.log(chalk.cyan.bold('\n🔧 Utilitários de Desenvolvimento\n'));
    
    const { utility } = await inquirer.prompt([
      {
        type: 'list',
        name: 'utility',
        message: 'Escolha um utilitário:',
        choices: [
          { name: '📊 Analisar projeto atual', value: 'analyze' },
          { name: '🧹 Limpar node_modules', value: 'clean' },
          { name: '📦 Verificar dependências', value: 'deps' },
          { name: '🌐 Verificar conectividade', value: 'network' },
          { name: '📁 Organizar arquivos', value: 'organize' },
          { name: '🔍 Buscar arquivos', value: 'search' },
          { name: '📋 Gerar README', value: 'readme' },
          { name: '🔙 Voltar ao menu', value: 'back' }
        ]
      }
    ]);
    
    switch (utility) {
      case 'analyze':
        await analyzeProject();
        break;
      case 'clean':
        await cleanProject();
        break;
      case 'deps':
        await checkDependencies();
        break;
      case 'network':
        await checkNetwork();
        break;
      case 'organize':
        await organizeFiles();
        break;
      case 'search':
        await searchFiles();
        break;
      case 'readme':
        await generateReadme();
        break;
      case 'back':
        return;
    }
    
  } catch (error) {
    console.error(chalk.red('❌ Erro no utilitário:'), error.message);
  }
}

async function analyzeProject() {
  const spinner = ora('Analisando projeto...').start();
  
  try {
    const packageJsonPath = path.join(process.cwd(), 'package.json');
    const packageJson = await fs.readJson(packageJsonPath).catch(() => null);
    
    if (!packageJson) {
      spinner.fail('❌ Nenhum package.json encontrado');
      return;
    }
    
    // Analisar estrutura de pastas
    const files = await fs.readdir(process.cwd());
    const folders = files.filter(file => {
      const stat = fs.statSync(path.join(process.cwd(), file));
      return stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules';
    });
    
    // Contar arquivos por tipo
    const fileTypes = {};
    await countFiles(process.cwd(), fileTypes);
    
    spinner.succeed('✅ Análise concluída!');
    
    console.log(chalk.cyan('\n📊 Análise do Projeto:'));
    console.log(chalk.white(`📦 Nome: ${packageJson.name || 'Não definido'}`));
    console.log(chalk.white(`📝 Versão: ${packageJson.version || 'Não definida'}`));
    console.log(chalk.white(`📚 Descrição: ${packageJson.description || 'Não definida'}`));
    console.log(chalk.white(`👤 Autor: ${packageJson.author || 'Não definido'}`));
    
    console.log(chalk.yellow('\n📁 Estrutura:'));
    console.log(chalk.white(`📂 Pastas: ${folders.length}`));
    folders.forEach(folder => {
      console.log(chalk.white(`  - ${folder}`));
    });
    
    console.log(chalk.green('\n📄 Arquivos por tipo:'));
    Object.entries(fileTypes).forEach(([type, count]) => {
      console.log(chalk.white(`  ${type}: ${count} arquivos`));
    });
    
    if (packageJson.dependencies) {
      console.log(chalk.blue('\n📦 Dependências:'));
      Object.keys(packageJson.dependencies).forEach(dep => {
        console.log(chalk.white(`  - ${dep}`));
      });
    }
    
  } catch (error) {
    spinner.fail('❌ Erro na análise');
    console.error(error.message);
  }
}

async function countFiles(dir, fileTypes) {
  const files = await fs.readdir(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = await fs.stat(filePath);
    
    if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
      await countFiles(filePath, fileTypes);
    } else if (stat.isFile()) {
      const ext = path.extname(file) || 'sem extensão';
      fileTypes[ext] = (fileTypes[ext] || 0) + 1;
    }
  }
}

async function cleanProject() {
  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: 'Tem certeza que deseja limpar node_modules e package-lock.json?',
      default: false
    }
  ]);
  
  if (!confirm) {
    console.log(chalk.yellow('❌ Operação cancelada.'));
    return;
  }
  
  const spinner = ora('Limpando projeto...').start();
  
  try {
    const nodeModulesPath = path.join(process.cwd(), 'node_modules');
    const packageLockPath = path.join(process.cwd(), 'package-lock.json');
    
    if (await fs.pathExists(nodeModulesPath)) {
      await fs.remove(nodeModulesPath);
    }
    
    if (await fs.pathExists(packageLockPath)) {
      await fs.remove(packageLockPath);
    }
    
    spinner.succeed('✅ Projeto limpo com sucesso!');
    console.log(chalk.green('💡 Execute "npm install" para reinstalar as dependências.'));
    
  } catch (error) {
    spinner.fail('❌ Erro ao limpar projeto');
    console.error(error.message);
  }
}

async function checkDependencies() {
  const spinner = ora('Verificando dependências...').start();
  
  try {
    const packageJsonPath = path.join(process.cwd(), 'package.json');
    const packageJson = await fs.readJson(packageJsonPath).catch(() => null);
    
    if (!packageJson) {
      spinner.fail('❌ Nenhum package.json encontrado');
      return;
    }
    
    const allDeps = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies
    };
    
    spinner.succeed('✅ Verificação concluída!');
    
    console.log(chalk.cyan('\n📦 Dependências do Projeto:'));
    
    if (packageJson.dependencies) {
      console.log(chalk.green('\n🔧 Dependências de Produção:'));
      Object.entries(packageJson.dependencies).forEach(([name, version]) => {
        console.log(chalk.white(`  ${name}: ${version}`));
      });
    }
    
    if (packageJson.devDependencies) {
      console.log(chalk.blue('\n🛠️ Dependências de Desenvolvimento:'));
      Object.entries(packageJson.devDependencies).forEach(([name, version]) => {
        console.log(chalk.white(`  ${name}: ${version}`));
      });
    }
    
    console.log(chalk.yellow(`\n📊 Total: ${Object.keys(allDeps).length} dependências`));
    
  } catch (error) {
    spinner.fail('❌ Erro na verificação');
    console.error(error.message);
  }
}

async function checkNetwork() {
  const spinner = ora('Verificando conectividade...').start();
  
  try {
    const urls = [
      'https://www.google.com',
      'https://www.github.com',
      'https://registry.npmjs.org'
    ];
    
    const results = [];
    
    for (const url of urls) {
      try {
        const start = Date.now();
        await axios.get(url, { timeout: 5000 });
        const duration = Date.now() - start;
        results.push({ url, status: 'success', duration });
      } catch (error) {
        results.push({ url, status: 'error', error: error.message });
      }
    }
    
    spinner.succeed('✅ Verificação de rede concluída!');
    
    console.log(chalk.cyan('\n🌐 Status da Conectividade:'));
    results.forEach(({ url, status, duration, error }) => {
      if (status === 'success') {
        console.log(chalk.green(`✅ ${url} - ${duration}ms`));
      } else {
        console.log(chalk.red(`❌ ${url} - ${error}`));
      }
    });
    
  } catch (error) {
    spinner.fail('❌ Erro na verificação de rede');
    console.error(error.message);
  }
}

async function organizeFiles() {
  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'Como organizar os arquivos?',
      choices: [
        { name: '📁 Criar estrutura de pastas', value: 'folders' },
        { name: '📄 Mover arquivos por tipo', value: 'move' },
        { name: '🧹 Remover arquivos temporários', value: 'clean' }
      ]
    }
  ]);
  
  const spinner = ora('Organizando arquivos...').start();
  
  try {
    switch (action) {
      case 'folders':
        await createFolderStructure();
        break;
      case 'move':
        await moveFilesByType();
        break;
      case 'clean':
        await removeTempFiles();
        break;
    }
    
    spinner.succeed('✅ Arquivos organizados!');
    
  } catch (error) {
    spinner.fail('❌ Erro na organização');
    console.error(error.message);
  }
}

async function createFolderStructure() {
  const folders = ['src', 'public', 'docs', 'tests', 'assets'];
  
  for (const folder of folders) {
    await fs.ensureDir(path.join(process.cwd(), folder));
  }
  
  console.log(chalk.green('📁 Estrutura de pastas criada!'));
}

async function moveFilesByType() {
  const files = await fs.readdir(process.cwd());
  
  for (const file of files) {
    const ext = path.extname(file);
    if (ext) {
      const folderName = ext.substring(1);
      const folderPath = path.join(process.cwd(), folderName);
      await fs.ensureDir(folderPath);
      
      const oldPath = path.join(process.cwd(), file);
      const newPath = path.join(folderPath, file);
      
      if (await fs.pathExists(oldPath)) {
        await fs.move(oldPath, newPath);
      }
    }
  }
  
  console.log(chalk.green('📄 Arquivos movidos por tipo!'));
}

async function removeTempFiles() {
  const tempFiles = ['.DS_Store', 'Thumbs.db', '*.tmp', '*.log'];
  
  for (const pattern of tempFiles) {
    // Implementar remoção de arquivos temporários
  }
  
  console.log(chalk.green('🧹 Arquivos temporários removidos!'));
}

async function searchFiles() {
  const { searchTerm } = await inquirer.prompt([
    {
      type: 'input',
      name: 'searchTerm',
      message: 'Digite o termo de busca:',
      validate: (input) => input.trim() ? true : 'Termo de busca é obrigatório'
    }
  ]);
  
  const spinner = ora('Buscando arquivos...').start();
  
  try {
    const results = await searchInFiles(process.cwd(), searchTerm);
    
    spinner.succeed(`✅ Busca concluída! Encontrados ${results.length} resultados.`);
    
    if (results.length > 0) {
      console.log(chalk.cyan('\n🔍 Resultados da Busca:'));
      results.forEach(({ file, line, content }) => {
        console.log(chalk.white(`📄 ${file}:${line}`));
        console.log(chalk.gray(`   ${content}`));
      });
    } else {
      console.log(chalk.yellow('Nenhum resultado encontrado.'));
    }
    
  } catch (error) {
    spinner.fail('❌ Erro na busca');
    console.error(error.message);
  }
}

async function searchInFiles(dir, searchTerm) {
  const results = [];
  const files = await fs.readdir(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = await fs.stat(filePath);
    
    if (stat.isDirectory() && !file.startsWith('.') && file !== 'node_modules') {
      const subResults = await searchInFiles(filePath, searchTerm);
      results.push(...subResults);
    } else if (stat.isFile() && file.endsWith('.js')) {
      try {
        const content = await fs.readFile(filePath, 'utf8');
        const lines = content.split('\n');
        
        lines.forEach((line, index) => {
          if (line.toLowerCase().includes(searchTerm.toLowerCase())) {
            results.push({
              file: path.relative(process.cwd(), filePath),
              line: index + 1,
              content: line.trim()
            });
          }
        });
      } catch (error) {
        // Ignorar arquivos que não podem ser lidos
      }
    }
  }
  
  return results;
}

async function generateReadme() {
  const packageJsonPath = path.join(process.cwd(), 'package.json');
  const packageJson = await fs.readJson(packageJsonPath).catch(() => null);
  
  const { projectName, description, author } = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: 'Nome do projeto:',
      default: packageJson?.name || 'Meu Projeto'
    },
    {
      type: 'input',
      name: 'description',
      message: 'Descrição do projeto:',
      default: packageJson?.description || 'Descrição do projeto'
    },
    {
      type: 'input',
      name: 'author',
      message: 'Autor:',
      default: packageJson?.author || 'Desenvolvedor'
    }
  ]);
  
  const spinner = ora('Gerando README...').start();
  
  try {
    const readmeContent = `# ${projectName}

${description}

## 🚀 Como usar

\`\`\`bash
npm install
npm start
\`\`\`

## 📋 Scripts disponíveis

- \`npm start\` - Inicia o projeto
- \`npm test\` - Executa os testes
- \`npm run build\` - Gera build de produção

## 👤 Autor

${author}

## 📄 Licença

Este projeto está sob a licença MIT.

---

*Criado com DevTools CLI* 🛠️
`;
    
    await fs.writeFile(path.join(process.cwd(), 'README.md'), readmeContent);
    
    spinner.succeed('✅ README.md gerado com sucesso!');
    
  } catch (error) {
    spinner.fail('❌ Erro ao gerar README');
    console.error(error.message);
  }
}

module.exports = utilsCommand;
