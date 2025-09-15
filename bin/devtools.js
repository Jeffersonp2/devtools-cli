#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const ora = require('ora');

// Importar comandos
const initCommand = require('../src/commands/init');
const generateCommand = require('../src/commands/generate');
const utilsCommand = require('../src/commands/utils');
const infoCommand = require('../src/commands/info');

const program = new Command();

// Configuração do programa
program
  .name('devtools')
  .description('🛠️ CLI Tool completa para desenvolvedores')
  .version('1.0.0');

// Comando principal - mostra menu interativo
program
  .command('menu')
  .alias('m')
  .description('Abre o menu interativo')
  .action(async () => {
    const inquirer = require('inquirer');
    
    console.log(chalk.cyan.bold('\n🛠️  DevTools CLI - Menu Principal\n'));
    
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'O que você gostaria de fazer?',
        choices: [
          { name: '🚀 Inicializar novo projeto', value: 'init' },
          { name: '📁 Gerar arquivos/templates', value: 'generate' },
          { name: '🔧 Utilitários de desenvolvimento', value: 'utils' },
          { name: 'ℹ️  Informações do sistema', value: 'info' },
          { name: '❌ Sair', value: 'exit' }
        ]
      }
    ]);
    
    switch (action) {
      case 'init':
        await initCommand();
        break;
      case 'generate':
        await generateCommand();
        break;
      case 'utils':
        await utilsCommand();
        break;
      case 'info':
        await infoCommand();
        break;
      case 'exit':
        console.log(chalk.green('\n👋 Até logo!'));
        process.exit(0);
    }
  });

// Comando init
program
  .command('init <project-name>')
  .description('Inicializa um novo projeto')
  .option('-t, --template <template>', 'Template do projeto (react, vue, node, express)')
  .option('-y, --yes', 'Confirma automaticamente todas as opções')
  .action(async (projectName, options) => {
    await initCommand(projectName, options);
  });

// Comando generate
program
  .command('generate <type> <name>')
  .alias('g')
  .description('Gera arquivos/templates')
  .option('-d, --dir <directory>', 'Diretório de destino')
  .action(async (type, name, options) => {
    await generateCommand(type, name, options);
  });

// Comando utils
program
  .command('utils')
  .alias('u')
  .description('Utilitários de desenvolvimento')
  .action(async () => {
    await utilsCommand();
  });

// Comando info
program
  .command('info')
  .alias('i')
  .description('Mostra informações do sistema')
  .action(async () => {
    await infoCommand();
  });

// Comando help personalizado
program
  .command('help')
  .description('Mostra ajuda detalhada')
  .action(() => {
    console.log(chalk.cyan.bold('\n🛠️  DevTools CLI - Ajuda\n'));
    console.log(chalk.yellow('Comandos disponíveis:\n'));
    
    console.log(chalk.green('  devtools menu (m)'));
    console.log('    Abre o menu interativo\n');
    
    console.log(chalk.green('  devtools init <nome>'));
    console.log('    Inicializa um novo projeto');
    console.log('    Opções: --template, --yes\n');
    
    console.log(chalk.green('  devtools generate <tipo> <nome>'));
    console.log('    Gera arquivos/templates');
    console.log('    Tipos: component, page, api, config\n');
    
    console.log(chalk.green('  devtools utils'));
    console.log('    Utilitários de desenvolvimento\n');
    
    console.log(chalk.green('  devtools info'));
    console.log('    Informações do sistema\n');
    
    console.log(chalk.blue('Exemplos:'));
    console.log('  devtools init meu-projeto --template react');
    console.log('  devtools generate component Button');
    console.log('  devtools utils\n');
  });

// Tratamento de erros
program.on('command:*', () => {
  console.error(chalk.red('❌ Comando não encontrado!'));
  console.log(chalk.yellow('Use "devtools help" para ver os comandos disponíveis.'));
  process.exit(1);
});

// Se nenhum comando for fornecido, mostra o menu
if (process.argv.length === 2) {
  program.parse(['node', 'devtools', 'menu']);
} else {
  program.parse();
}
