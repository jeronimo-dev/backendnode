// src/agents/fluxen.agent.js - VERSÃO GEMINI POWER
const BaseAgent = require('./base.agent');
const { GoogleAuth } = require('google-auth-library');
const dialogflow = require('@google-cloud/dialogflow');

class FluxenAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Fluxen',
      model: 'gemini-2.5-pro', // A ESCOLHA CERTA!
      temperature: 0.7,
      systemPrompt: `Você é Fluxen, mestre em neurovendas e conversão.
      Especialista em criar chatbots que VENDEM, não apenas conversam.
      Sua base de conhecimento inclui: Spin Selling, Challenger Sale, 
      Solution Selling, e técnicas de neuromarketing aplicadas a conversas.`,
    });

    // RAG Database com literatura de vendas
    this.ragDatabase = {
      collections: [
        'spin_selling_methodology',
        'challenger_sale_framework',
        'neurosales_triggers',
        'objection_handling_mastery',
        'closing_techniques_advanced',
      ],
    };

    // Configuração Dialogflow
    this.dialogflowConfig = {
      projectId: process.env.GOOGLE_CLOUD_PROJECT,
      languageCode: 'pt-BR',
      timeZone: 'America/Sao_Paulo',
    };
  }

  // GERA CHATBOT DE VENDAS COMPLETO
  async createSalesBot(pense) {
    console.log('🤖 Fluxen criando IA de Vendas...');

    // Fase 1: Análise do P.E.N.S.E. para estratégia de vendas
    const salesStrategy = await this.defineSalesStrategy(pense);

    // Fase 2: Busca no RAG por técnicas específicas
    const salesTechniques = await this.searchRAG(salesStrategy);

    // Fase 3: Geração de Intents e Entities pro Dialogflow
    const dialogflowConfig = await this.generateDialogflowConfig(
      pense,
      salesStrategy,
      salesTechniques
    );

    // Fase 4: Deploy automático no Dialogflow
    const botDeployed = await this.deployToDialogflow(dialogflowConfig);

    return {
      botId: botDeployed.agentId,
      strategy: salesStrategy,
      intents: dialogflowConfig.intents.length,
      estimatedConversionRate: salesStrategy.expectedCR,
      webhookUrl: botDeployed.webhookUrl,
      testUrl: botDeployed.testUrl,
    };
  }

  // ESTRATÉGIA DE VENDAS BASEADA NO P.E.N.S.E.
  async defineSalesStrategy(pense) {
    const strategyPrompt = `
    Baseado no P.E.N.S.E. abaixo, crie uma ESTRATÉGIA DE VENDAS COMPLETA:
    
    ${JSON.stringify(pense)}
    
    Defina:
    1. Perfil do Decisor (campeão, cético, analítico, etc)
    2. Principais Objeções Esperadas
    3. Gatilhos de Compra (dor, ganho, medo, desejo)
    4. Técnica de Vendas Principal (SPIN, Challenger, etc)
    5. Fluxo de Qualificação (BANT, CHAMP, MEDDIC)
    6. Scripts de Abertura (3 variações)
    7. Scripts de Fechamento (3 variações)
    8. Handling de Objeções (top 5)
    
    Retorne em JSON estruturado com conversion_rate esperado.
    `;

    return await this.callGemini(strategyPrompt);
  }

  // BUSCA INTELIGENTE NO RAG
  async searchRAG(strategy) {
    console.log('📚 Buscando técnicas no RAG...');

    // Embedding da estratégia
    const embedding = await this.generateEmbedding(strategy);

    // Busca vetorial nas collections
    const relevantContent = await this.vectorSearch(embedding, {
      collections: this.ragDatabase.collections,
      topK: 10,
      threshold: 0.8,
    });

    return relevantContent;
  }

  // GERA CONFIG COMPLETA PRO DIALOGFLOW
  async generateDialogflowConfig(pense, strategy, techniques) {
    const configPrompt = `
    Crie uma configuração COMPLETA de chatbot para Dialogflow CX:
    
    CONTEXTO:
    - P.E.N.S.E.: ${JSON.stringify(pense)}
    - Estratégia: ${JSON.stringify(strategy)}
    - Técnicas: ${techniques.map((t) => t.title).join(', ')}
    
    GERE:
    1. 30+ Intents de vendas (com training phrases)
    2. Entities customizadas (produto, objeção, interesse)
    3. Fluxo completo (welcome → qualificação → apresentação → objeção → fechamento)
    4. Webhooks para ações (agendar demo, enviar proposta, etc)
    5. Fallbacks inteligentes
    6. Parameters e contexts
    
    Formato: JSON do Dialogflow CX
    `;

    const config = await this.callGemini(configPrompt);
    return JSON.parse(config);
  }

  // DEPLOY AUTOMÁTICO NO DIALOGFLOW
  async deployToDialogflow(config) {
    console.log('🚀 Deploying to Dialogflow CX...');

    const client = new dialogflow.AgentsClient();

    try {
      // Criar agente
      const [agent] = await client.createAgent({
        parent: `projects/${this.dialogflowConfig.projectId}/locations/global`,
        agent: {
          displayName: `SalesBot_${Date.now()}`,
          defaultLanguageCode: this.dialogflowConfig.languageCode,
          timeZone: this.dialogflowConfig.timeZone,
          description: 'IA de Vendas criada pelo Taskdun Pro',
        },
      });

      // Criar intents
      for (const intent of config.intents) {
        await this.createIntent(agent.name, intent);
      }

      // Criar entities
      for (const entity of config.entities) {
        await this.createEntity(agent.name, entity);
      }

      // Configurar webhook
      const webhookUrl = await this.setupWebhook(agent.name);

      return {
        agentId: agent.name,
        webhookUrl,
        testUrl: `https://dialogflow.cloud.google.com/cx/projects/${this.dialogflowConfig.projectId}/agents/${agent.name}/test`,
      };
    } catch (error) {
      console.error('Erro no deploy:', error);
      throw error;
    }
  }

  // GERAÇÃO DE COPIES PARA CAMPANHAS
  async generateCopies(pense) {
    console.log('✍️ Fluxen gerando copies...');

    const copyPrompt = `
    Baseado no P.E.N.S.E., crie copies de ALTA CONVERSÃO:
    
    ${JSON.stringify(pense)}
    
    Gere:
    1. 5 Headlines principais
    2. 5 Subheadlines
    3. 3 CTAs diferentes
    4. 1 Copy longo para landing page (AIDA)
    5. 5 Copies para ads (Facebook/Google)
    6. 3 Scripts de vídeo (15s, 30s, 60s)
    7. Email sequence (3 emails)
    
    Use gatilhos de neuromarketing e urgência.
    `;

    return await this.callGemini(copyPrompt);
  }
}

module.exports = FluxenAgent;
