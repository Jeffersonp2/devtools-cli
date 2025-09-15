const chalk = require('chalk');
const ora = require('ora');
const inquirer = require('inquirer');
const fs = require('fs-extra');
const path = require('path');

async function generateCommand(type, name, options = {}) {
  try {
    console.log(chalk.cyan.bold(`\n📁 Gerando ${type}: ${name}\n`));
    
    const spinner = ora('Gerando arquivo...').start();
    
    const targetDir = options.dir || process.cwd();
    await fs.ensureDir(targetDir);
    
    switch (type.toLowerCase()) {
      case 'component':
        await generateComponent(name, targetDir);
        break;
      case 'page':
        await generatePage(name, targetDir);
        break;
      case 'api':
        await generateApi(name, targetDir);
        break;
      case 'config':
        await generateConfig(name, targetDir);
        break;
      case 'util':
        await generateUtil(name, targetDir);
        break;
      case 'hook':
        await generateHook(name, targetDir);
        break;
      default:
        throw new Error(`Tipo "${type}" não suportado. Use: component, page, api, config, util, hook`);
    }
    
    spinner.succeed(chalk.green(`✅ ${type} "${name}" gerado com sucesso!`));
    
  } catch (error) {
    console.error(chalk.red('❌ Erro ao gerar arquivo:'), error.message);
  }
}

async function generateComponent(name, targetDir) {
  const componentDir = path.join(targetDir, 'components', name);
  await fs.ensureDir(componentDir);
  
  // Componente React
  const componentCode = `
import React from 'react';
import './${name}.css';

const ${name} = ({ className = '', children, ...props }) => {
  return (
    <div className={\`${name.toLowerCase()} \${className}\`} {...props}>
      <h2>${name}</h2>
      {children}
    </div>
  );
};

export default ${name};
  `.trim();
  
  await fs.writeFile(path.join(componentDir, `${name}.js`), componentCode);
  
  // CSS do componente
  const cssCode = `
.${name.toLowerCase()} {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
}

.${name.toLowerCase()} h2 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 1.5rem;
}
  `.trim();
  
  await fs.writeFile(path.join(componentDir, `${name}.css`), cssCode);
  
  // Arquivo de índice
  await fs.writeFile(path.join(componentDir, 'index.js'), `export { default } from './${name}';`);
}

async function generatePage(name, targetDir) {
  const pageDir = path.join(targetDir, 'pages', name);
  await fs.ensureDir(pageDir);
  
  const pageCode = `
import React from 'react';
import './${name}.css';

const ${name} = () => {
  return (
    <div className="${name.toLowerCase()}-page">
      <header>
        <h1>${name}</h1>
        <p>Página ${name} criada com DevTools CLI</p>
      </header>
      
      <main>
        <section>
          <h2>Conteúdo da Página</h2>
          <p>Adicione seu conteúdo aqui.</p>
        </section>
      </main>
    </div>
  );
};

export default ${name};
  `.trim();
  
  await fs.writeFile(path.join(pageDir, `${name}.js`), pageCode);
  
  const cssCode = `
.${name.toLowerCase()}-page {
  min-height: 100vh;
  padding: 20px;
}

.${name.toLowerCase()}-page header {
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
}

.${name.toLowerCase()}-page h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.${name.toLowerCase()}-page main {
  max-width: 1200px;
  margin: 0 auto;
}

.${name.toLowerCase()}-page section {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
  `.trim();
  
  await fs.writeFile(path.join(pageDir, `${name}.css`), cssCode);
  await fs.writeFile(path.join(pageDir, 'index.js'), `export { default } from './${name}';`);
}

async function generateApi(name, targetDir) {
  const apiDir = path.join(targetDir, 'api', name);
  await fs.ensureDir(apiDir);
  
  const apiCode = `
const express = require('express');
const router = express.Router();

// GET /api/${name.toLowerCase()}
router.get('/', async (req, res) => {
  try {
    res.json({
      success: true,
      message: '${name} API funcionando',
      data: [],
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// GET /api/${name.toLowerCase()}/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    res.json({
      success: true,
      message: '${name} encontrado',
      data: { id },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// POST /api/${name.toLowerCase()}
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    
    res.status(201).json({
      success: true,
      message: '${name} criado com sucesso',
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// PUT /api/${name.toLowerCase()}/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    
    res.json({
      success: true,
      message: '${name} atualizado com sucesso',
      data: { id, ...data },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

// DELETE /api/${name.toLowerCase()}/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    res.json({
      success: true,
      message: '${name} removido com sucesso',
      data: { id },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error.message
    });
  }
});

module.exports = router;
  `.trim();
  
  await fs.writeFile(path.join(apiDir, 'index.js'), apiCode);
}

async function generateConfig(name, targetDir) {
  const configCode = `
// Configuração ${name}
module.exports = {
  // Configurações de desenvolvimento
  development: {
    port: process.env.PORT || 3000,
    database: {
      host: 'localhost',
      port: 5432,
      name: '${name.toLowerCase()}_dev'
    },
    api: {
      baseUrl: 'http://localhost:3000/api',
      timeout: 5000
    }
  },
  
  // Configurações de produção
  production: {
    port: process.env.PORT || 8080,
    database: {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 5432,
      name: process.env.DB_NAME
    },
    api: {
      baseUrl: process.env.API_URL,
      timeout: 10000
    }
  },
  
  // Configurações de teste
  test: {
    port: process.env.PORT || 3001,
    database: {
      host: 'localhost',
      port: 5432,
      name: '${name.toLowerCase()}_test'
    },
    api: {
      baseUrl: 'http://localhost:3001/api',
      timeout: 3000
    }
  }
};
  `.trim();
  
  await fs.writeFile(path.join(targetDir, `${name.toLowerCase()}.config.js`), configCode);
}

async function generateUtil(name, targetDir) {
  const utilCode = `
/**
 * Utilitário ${name}
 * Criado com DevTools CLI
 */

/**
 * Função principal do utilitário
 * @param {any} input - Entrada para processar
 * @returns {any} Resultado processado
 */
function ${name.toLowerCase()}(input) {
  // Implementar lógica aqui
  return input;
}

/**
 * Validação de entrada
 * @param {any} input - Entrada para validar
 * @returns {boolean} True se válido
 */
function validate${name}(input) {
  return input !== null && input !== undefined;
}

/**
 * Formatação de saída
 * @param {any} data - Dados para formatar
 * @returns {string} Dados formatados
 */
function format${name}(data) {
  return JSON.stringify(data, null, 2);
}

module.exports = {
  ${name.toLowerCase()},
  validate${name},
  format${name}
};
  `.trim();
  
  await fs.writeFile(path.join(targetDir, `${name.toLowerCase()}.util.js`), utilCode);
}

async function generateHook(name, targetDir) {
  const hookCode = `
import { useState, useEffect } from 'react';

/**
 * Hook personalizado ${name}
 * Criado com DevTools CLI
 */
const use${name} = (initialValue = null) => {
  const [value, setValue] = useState(initialValue);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Lógica do hook aqui
    setLoading(true);
    
    // Simular operação assíncrona
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const updateValue = (newValue) => {
    setValue(newValue);
  };

  const resetValue = () => {
    setValue(initialValue);
    setError(null);
  };

  return {
    value,
    loading,
    error,
    updateValue,
    resetValue
  };
};

export default use${name};
  `.trim();
  
  await fs.writeFile(path.join(targetDir, `use${name}.js`), hookCode);
}

module.exports = generateCommand;
