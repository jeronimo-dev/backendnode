// DUNNER ALFA - POWERED BY GEMINI 2.5 PRO + RAG
const { VertexAI } = require('@google-cloud/aiplatform');
const { Pinecone } = require('@pinecone-database/pinecone');

class DunnerAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Dunner Alfa',
      model: 'gemini-2.5-pro',
      temperature: 0.7,
      systemPrompt:
        'Estrategista supremo com memória de todos os P.E.N.S.E.s criados',
    });

    // RAG Setup - Pinecone para vector storage
    this.vectorDB = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY,
      environment: 'us-east-1',
    });

    this.ragIndex = this.vectorDB.Index('pense-knowledge-base');
  }

  async createPENSE(taskMappingAnswers) {
    // PRIMEIRO: Buscar casos similares no RAG
    const similarCases = await this.searchSimilarCases(taskMappingAnswers);

    // ENRIQUECER com aprendizados anteriores
    const enrichedContext = await this.enrichWithRAG(
      taskMappingAnswers,
      similarCases
    );

    // GERAR P.E.N.S.E. com contexto enriquecido
    const pense = await this.generateWithGemini(enrichedContext);

    // ARMAZENAR no RAG para aprendizado futuro
    await this.storeInRAG(pense);

    return pense;
  }
}
