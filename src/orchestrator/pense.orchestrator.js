// P.E.N.S.E. ORCHESTRATOR - VERSÃO IMAGEN 4 ULTRA
class PENSEOrchestrator {
  constructor() {
    this.agents = this.initializeAgents();
  }

  initializeAgents() {
    const FluxenAgent = require('../agents/fluxen.agent');
    const DunnerAgent = require('../agents/dunner.agent');
    const TaskelangeloAgent = require('../agents/taskelangelo.agent');
    // NANO REMOVIDO - TASKELANGELO AGORA É O MESTRE DAS IMAGENS!

    return {
      fluxen: new FluxenAgent(),
      dunner: new DunnerAgent(),
      taskelangelo: new TaskelangeloAgent(), // Agora com IMAGEN 4 ULTRA!
    };
  }

  // PIPELINE ATUALIZADO COM IMAGEN 4 ULTRA
  async executeFullPipeline(pense) {
    console.log('🚀 Pipeline com IMAGEN 4 ULTRA iniciado!');

    const startTime = Date.now();

    // Execução otimizada
    const [copies, brandbook, oceanBlue, chatbot] = await Promise.all([
      this.agents.fluxen.generateCopies(pense),
      this.agents.dunner.generateBrandbook(pense),
      this.agents.dunner.findOceanBlue(pense),
      this.agents.fluxen.createChatbot(pense),
    ]);

    // TASKELANGELO com IMAGEN 4 ULTRA - Sequencial para máxima qualidade
    const creativeStrategy =
      await this.agents.taskelangelo.defineCreativeStrategy(pense);
    const ultraCreatives =
      await this.agents.taskelangelo.generateWithImagen4Ultra(
        pense,
        creativeStrategy
      );

    const executionTime = (Date.now() - startTime) / 1000;

    return {
      success: true,
      executionTime: `${executionTime}s`,
      deliverables: {
        pense,
        copies,
        creatives: ultraCreatives, // IMAGENS ULTRA HD!
        brandbook,
        oceanBlue,
        chatbot,
        creativeStrategy, // Novo: Estratégia visual documentada
      },
    };
  }
}

module.exports = PENSEOrchestrator;
