const chalk = require('chalk');
const os = require('os');
const fs = require('fs-extra');
const path = require('path');

async function infoCommand() {
  try {
    console.log(chalk.cyan.bold('\nℹ️  Informações do Sistema\n'));
    
    // Informações do sistema
    console.log(chalk.yellow('🖥️  Sistema Operacional:'));
    console.log(chalk.white(`  Plataforma: ${os.platform()}`));
    console.log(chalk.white(`  Arquitetura: ${os.arch()}`));
    console.log(chalk.white(`  Versão: ${os.release()}`));
    console.log(chalk.white(`  Hostname: ${os.hostname()}`));
    
    // Informações do Node.js
    console.log(chalk.green('\n🟢 Node.js:'));
    console.log(chalk.white(`  Versão: ${process.version}`));
    console.log(chalk.white(`  Versão V8: ${process.versions.v8}`));
    console.log(chalk.white(`  Versão OpenSSL: ${process.versions.openssl}`));
    
    // Informações de memória
    console.log(chalk.blue('\n💾 Memória:'));
    const totalMem = Math.round(os.totalmem() / 1024 / 1024 / 1024);
    const freeMem = Math.round(os.freemem() / 1024 / 1024 / 1024);
    const usedMem = totalMem - freeMem;
    
    console.log(chalk.white(`  Total: ${totalMem} GB`));
    console.log(chalk.white(`  Usada: ${usedMem} GB`));
    console.log(chalk.white(`  Livre: ${freeMem} GB`));
    
    // Informações de CPU
    console.log(chalk.magenta('\n⚡ CPU:'));
    console.log(chalk.white(`  Modelo: ${os.cpus()[0].model}`));
    console.log(chalk.white(`  Cores: ${os.cpus().length}`));
    console.log(chalk.white(`  Velocidade: ${os.cpus()[0].speed} MHz`));
    
    // Informações do projeto atual
    console.log(chalk.cyan('\n📁 Projeto Atual:'));
    const packageJsonPath = path.join(process.cwd(), 'package.json');
    const packageJson = await fs.readJson(packageJsonPath).catch(() => null);
    
    if (packageJson) {
      console.log(chalk.white(`  Nome: ${packageJson.name || 'Não definido'}`));
      console.log(chalk.white(`  Versão: ${packageJson.version || 'Não definida'}`));
      console.log(chalk.white(`  Descrição: ${packageJson.description || 'Não definida'}`));
      console.log(chalk.white(`  Autor: ${packageJson.author || 'Não definido'}`));
      console.log(chalk.white(`  Licença: ${packageJson.license || 'Não definida'}`));
      
      if (packageJson.dependencies) {
        console.log(chalk.white(`  Dependências: ${Object.keys(packageJson.dependencies).length}`));
      }
      
      if (packageJson.devDependencies) {
        console.log(chalk.white(`  Dev Dependencies: ${Object.keys(packageJson.devDependencies).length}`));
      }
    } else {
      console.log(chalk.red('  ❌ Nenhum package.json encontrado'));
    }
    
    // Informações de diretório
    console.log(chalk.green('\n📂 Diretório:'));
    console.log(chalk.white(`  Atual: ${process.cwd()}`));
    console.log(chalk.white(`  Home: ${os.homedir()}`));
    console.log(chalk.white(`  Temp: ${os.tmpdir()}`));
    
    // Informações de rede
    console.log(chalk.blue('\n🌐 Rede:'));
    const networkInterfaces = os.networkInterfaces();
    Object.keys(networkInterfaces).forEach(interfaceName => {
      const interfaces = networkInterfaces[interfaceName];
      interfaces.forEach(iface => {
        if (iface.family === 'IPv4' && !iface.internal) {
          console.log(chalk.white(`  ${interfaceName}: ${iface.address}`));
        }
      });
    });
    
    // Informações de uptime
    console.log(chalk.yellow('\n⏱️  Uptime:'));
    const uptime = os.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    
    console.log(chalk.white(`  Sistema: ${days}d ${hours}h ${minutes}m`));
    console.log(chalk.white(`  Processo: ${Math.floor(process.uptime())}s`));
    
    // Informações do DevTools CLI
    console.log(chalk.cyan('\n🛠️  DevTools CLI:'));
    console.log(chalk.white(`  Versão: 1.0.0`));
    console.log(chalk.white(`  Autor: Jefferson Oliveira`));
    console.log(chalk.white(`  Licença: MIT`));
    
    // Estatísticas de uso
    console.log(chalk.magenta('\n📊 Estatísticas:'));
    console.log(chalk.white(`  PID: ${process.pid}`));
    console.log(chalk.white(`  PPID: ${process.ppid}`));
    console.log(chalk.white(`  Argumentos: ${process.argv.length}`));
    console.log(chalk.white(`  Variáveis de ambiente: ${Object.keys(process.env).length}`));
    
    // Informações de desenvolvimento
    console.log(chalk.green('\n🔧 Desenvolvimento:'));
    console.log(chalk.white(`  NODE_ENV: ${process.env.NODE_ENV || 'não definido'}`));
    console.log(chalk.white(`  PATH: ${process.env.PATH ? 'definido' : 'não definido'}`));
    console.log(chalk.white(`  USER: ${process.env.USER || process.env.USERNAME || 'não definido'}`));
    
    console.log(chalk.cyan('\n✨ Informações coletadas com sucesso!'));
    
  } catch (error) {
    console.error(chalk.red('❌ Erro ao coletar informações:'), error.message);
  }
}

module.exports = infoCommand;
