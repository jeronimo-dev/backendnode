// TASKELANGELO AGENT - MESTRE DOS VISUAIS COM IMAGEN 4 ULTRA
const BaseAgent = require('./base.agent');

class TaskelangeloAgent extends BaseAgent {
  constructor() {
    super({
      name: 'Taskelangelo',
      model: 'gemini-2.5-pro', // Para estratégia e prompts
      temperature: 0.9, // Alta criatividade
      systemPrompt: `Você é Taskelangelo, o diretor de arte mais premiado do mundo.
      Especialista em neuromarketing visual e criação de campanhas que convertem.
      Sua missão: criar prompts PERFEITOS para o Imagen 4 Ultra gerar imagens que VENDEM.`
    });

    // Configuração específica do Imagen 4 Ultra
    this.imagenConfig = {
      model: 'imagen-4-ultra',
      aspectRatios: {
        instagram_feed: '1:1',
        instagram_story: '9:16',
        facebook_ad: '1.91:1',
        google_display: '16:9'
      },
      quality: 'ultra_high',
      style_presets: [
        'professional_marketing',
        'high_conversion',
        'brand_consistent'
      ]
    };
  }

  // DEFINE ESTRATÉGIA CRIATIVA BASEADA NO P.E.N.S.E.
  async defineCreativeStrategy(pense) {
    console.log('🎨 Taskelangelo definindo estratégia visual...');

    const strategyPrompt = `
    Baseado no P.E.N.S.E. abaixo, crie uma ESTRATÉGIA VISUAL COMPLETA:
    
    ${JSON.stringify(pense, null, 2)}
    
    Defina:
    1. Tom Visual Principal (moderno, clássico, disruptivo, etc)
    2. Paleta de Cores Psicológica (com explicação de neuromarketing)
    3. Estilo de Imagem (fotográfico, ilustração, 3D, híbrido)
    4. Elementos Visuais Chave (que devem aparecer sempre)
    5. Gatilhos Visuais de Conversão (urgência, escassez, prova social)
    6. Direção de Arte para cada canal (Instagram, Facebook, Google)
    
    Retorne em formato JSON estruturado.
    `;

    const strategy = await this.callGemini(strategyPrompt);
    return JSON.parse(strategy);
  }

  // GERA PROMPTS OTIMIZADOS PARA IMAGEN 4 ULTRA
  async generateImagen4UltraPrompts(pense, strategy, campaignType) {
    const promptEngineering = `
    Você é especialista em prompt engineering para Imagen 4 Ultra.
    
    Estratégia Visual: ${JSON.stringify(strategy)}
    P.E.N.S.E.: ${JSON.stringify(pense)}
    Tipo de Campanha: ${campaignType}
    
    Crie 5 prompts DIFERENTES para o Imagen 4 Ultra, cada um para:
    1. Hero Image (imagem principal da campanha)
    2. Instagram Feed Ad
    3. Instagram Story Ad  
    4. Facebook Carousel Ad
    5. Google Display Banner
    
    REGRAS PARA PROMPTS DO IMAGEN 4 ULTRA:
    - Seja ULTRA específico sobre iluminação, composição, cores
    - Inclua termos técnicos de fotografia/design
    - Especifique qualidade: "ultra high definition, 8K, professional photography"
    - Inclua mood e emoção desejada
    - Descreva EXATAMENTE o que deve aparecer
    - Use negative prompts para evitar elementos indesejados
    
    Formato de resposta:
    {
      "hero_image": {
        "prompt": "...",
        "negative_prompt": "...",
        "aspect_ratio": "16:9"
      },
      ...
    }
    `;

    const prompts = await this.callGemini(promptEngineering);
    return JSON.parse(prompts);
  }

  // INTEGRAÇÃO DIRETA COM IMAGEN 4 ULTRA
  async generateWithImagen4Ultra(pense, strategy) {
    console.log('🎬 Iniciando geração com IMAGEN 4 ULTRA...');
    
    try {
      // Gerar prompts otimizados
      const prompts = await this.generateImagen4UltraPrompts(
        pense, 
        strategy, 
        'launch_campaign'
      );

      // Chamar Imagen 4 Ultra para cada prompt
      const creatives = {};
      
      for (const [key, config of Object.entries(prompts)) {
        console.log(`📸 Gerando: ${key}...`);
        
        const imageResult = await this.callImagen4Ultra({
          prompt: config.prompt,
          negative_prompt: config.negative_prompt,
          aspect_ratio: config.aspect_ratio,
          num_images: 3, // 3 variações de cada
          quality: 'ultra',
          style: strategy.tom_visual
        });

        creatives[key] = {
          images: imageResult.images,
          metadata: {
            prompt_used: config.prompt,
            strategy: strategy.tom_visual,
            purpose: key,
            created_at: new Date().toISOString()
          }
        };
      }

      // Análise de qualidade e seleção das melhores
      const bestCreatives = await this.selectBestCreatives(creatives, strategy);

      return {
        strategy,
        prompts,
        creatives: bestCreatives,
        total_generated: Object.keys(creatives).length * 3,
        generation_model: 'IMAGEN_4_ULTRA'
      };

    } catch (error) {
      console.error('Erro na geração Imagen 4 Ultra:', error);
      throw error;
    }
  }

  // CHAMADA REAL PARA IMAGEN 4 ULTRA (Via Vertex AI)
  async callImagen4Ultra(config) {
    // TODO: Implementar chamada real quando tivermos as credenciais
    // Por enquanto, simulação
    
    console.log('🔥 Chamando IMAGEN 4 ULTRA com config:', config);
    
    // Simulação de resposta
    return {
      images: [
        {
          url: `https://imagen4ultra.generated/${Date.now()}_1.png`,
          score: 0.95
        },
        {
          url: `https://imagen4ultra.generated/${Date.now()}_2.png`,
          score: 0.92
        },
        {
          url: `https://imagen4ultra.generated/${Date.now()}_3.png`,
          score: 0.89
        }
      ]
    };
  }

  // SELEÇÃO INTELIGENTE DAS MELHORES IMAGENS
  async selectBestCreatives(allCreatives, strategy) {
    console.log('🏆 Selecionando as melhores criações...');
    
    const selected = {};
    
    for (const [type, data] of Object.entries(allCreatives)) {
      // Seleciona a imagem com maior score
      const best = data.images.reduce((prev, current) => 
        (current.score > prev.score) ? current : prev
      );
      
      selected[type] = {
        ...data,
        selected_image: best,
        alternatives: data.images.filter(img => img.url !== best.url)
      };
    }
    
    return selected;
  }

  // GERAÇÃO DE VARIAÇÕES A/B PARA TESTES
  async generateABVariations(pense, originalCreative) {
    console.log('🔄 Gerando variações A/B...');
    
    const variations = [];
    
    // Variação de cor
    variations.push(await this.generateColorVariation(originalCreative));
    
    // Variação de copy overlay
    variations.push(await this.generateCopyVariation(originalCreative));
    
    // Variação de composição
    variations.push(await this.generateCompositionVariation(originalCreative));
    
    return variations;
  }
}

module.exports = TaskelangeloAgent;