// index.js - TASKDUN BACKEND COMPLETO
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// CORS super permissivo para testes
app.use(cors());

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Storage temporário (em produção seria um DB)
const sessions = {};

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'TASKDUN PRO ONLINE 🚀',
    message: 'IA&H Revolution in Progress!',
    version: '1.0.0',
  });
});

// Página inicial
app.get('/', (req, res) => {
  res.send(`
    <html>
      <body>
        <h1>🚀 TASKDUN BACKEND ONLINE!</h1>
        <p>API URL: ${req.protocol}://${req.get('host')}/api</p>
        <p>Test endpoint: <a href="/health">/health</a></p>
        <script>
          console.log('Backend URL:', window.location.origin);
          document.body.innerHTML += '<br><b>URL: ' + window.location.origin + '</b>';
        </script>
      </body>
    </html>
  `);
});

// AS 10 PERGUNTAS MÁGICAS
const ONBOARDING_QUESTIONS = [
  { key: 'historia_negocio', required: true },
  { key: 'sonho_grande', required: true },
  { key: 'falha_mercado_percepcao', required: true },
  { key: 'pergunta_cliente_ideal', required: true },
  { key: 'barreiras_decisao', required: true },
  { key: 'sinais_compra', required: true },
  { key: 'promessa_outdoor', required: true },
  { key: 'mecanismo_promessa', required: true },
  { key: 'kpi_sucesso', required: true },
  { key: 'maior_objecao', required: true },
];

// SIMULADOR DO DUNNER ALFA (P.E.N.S.E. Generator)
async function generatePENSE(answers) {
  // Simula processamento
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return {
    essencia: {
      proposito_transformador: `Transformar ${answers.historia_negocio} em realidade`,
      arquetipo: 'O Visionário Disruptivo',
      missao: `Resolver: ${answers.falha_mercado_percepcao}`,
      visao: answers.sonho_grande,
      valores: ['Inovação', 'Excelência', 'Resultado'],
    },
    narrativa: {
      elevator_pitch: `Somos a resposta para ${answers.maior_objecao}. Através de ${answers.mecanismo_promessa}, entregamos ${answers.promessa_outdoor}`,
      brand_story: `Nossa jornada começou com uma visão: ${answers.sonho_grande}`,
      hook_principal: answers.promessa_outdoor,
      transformacao_prometida: `De frustrado com ${answers.falha_mercado_percepcao} para líder de mercado`,
    },
    estrategia: {
      posicionamento: `A única solução que ${answers.mecanismo_promessa}`,
      promessa_central: answers.promessa_outdoor,
      mecanismo_entrega: answers.mecanismo_promessa,
      diferencial_unico: `Resolvemos ${answers.maior_objecao} de forma definitiva`,
      oceano_azul: {
        eliminar: 'Complexidade desnecessária',
        elevar: 'Resultado mensurável',
        reduzir: 'Tempo de implementação',
        criar: 'Sistema proprietário único',
      },
    },
    neuromarketing: {
      avatar_detalhado: {
        dor_principal: answers.barreiras_decisao,
        desejo_oculto: answers.sonho_grande,
        gatilho_compra: answers.sinais_compra,
        objecao_principal: answers.maior_objecao,
        pergunta_qualificadora: answers.pergunta_cliente_ideal,
      },
      gatilhos_primarios: ['Escassez', 'Autoridade', 'Prova Social'],
      jornada_emocional: ['Curiosidade', 'Interesse', 'Desejo', 'Ação'],
    },
    sistema: {
      funil: {
        topo: `Atrair quem ${answers.pergunta_cliente_ideal}`,
        meio: `Nutrir superando ${answers.barreiras_decisao}`,
        fundo: `Converter com ${answers.sinais_compra}`,
        metricas: answers.kpi_sucesso,
      },
    },
    exclusividade: {
      purple_cow: `O único que ${answers.mecanismo_promessa}`,
      manifesto: [
        `Acreditamos que ${answers.sonho_grande}`,
        `Lutamos contra ${answers.falha_mercado_percepcao}`,
        `Entregamos ${answers.promessa_outdoor}`,
      ],
    },
  };
}

// ROTAS DA API

// POST - Recebe respostas do TaskMapping e gera P.E.N.S.E.
app.post('/api/onboarding/submit', async (req, res) => {
  try {
    const sessionId = uuidv4();
    const answers = req.body;

    console.log('📥 Recebendo TaskMapping:', answers);

    // Validação básica
    const missingFields = ONBOARDING_QUESTIONS.filter(
      (q) => q.required && !answers[q.key]
    ).map((q) => q.key);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Campos obrigatórios faltando',
        missingFields,
      });
    }

    // Salvar sessão
    sessions[sessionId] = {
      answers,
      createdAt: new Date().toISOString(),
      status: 'processing',
    };

    res.json({
      success: true,
      sessionId,
      message: 'P.E.N.S.E. sendo gerado...',
    });

    // Processar em background
    processInBackground(sessionId, answers);
  } catch (error) {
    console.error('❌ Erro:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Processamento assíncrono
async function processInBackground(sessionId, answers) {
  try {
    console.log('🧠 Gerando P.E.N.S.E. para sessão:', sessionId);

    // Simula etapas de processamento
    sessions[sessionId].status = 'generating_narrative';
    await new Promise((resolve) => setTimeout(resolve, 1000));

    sessions[sessionId].status = 'defining_strategy';
    await new Promise((resolve) => setTimeout(resolve, 1000));

    sessions[sessionId].status = 'creating_ocean_blue';
    await new Promise((resolve) => setTimeout(resolve, 1000));

    sessions[sessionId].status = 'finalizing';

    // Gerar P.E.N.S.E.
    const pense = await generatePENSE(answers);

    // Salvar resultado
    sessions[sessionId] = {
      ...sessions[sessionId],
      status: 'completed',
      result: {
        deliverables: {
          pense,
          copies: {
            headline_principal: `Descubra como ${answers.promessa_outdoor}`,
            copy_facebook: `Você está cansado de ${answers.falha_mercado_percepcao}? Chegou a hora de ${answers.sonho_grande}`,
          },
          brandbook: {
            tom_de_voz: 'Profissional mas acessível',
            personalidade: 'Inovador e confiável',
            valores: ['Resultado', 'Inovação', 'Parceria'],
          },
        },
      },
    };

    console.log('✅ P.E.N.S.E. gerado com sucesso!');
  } catch (error) {
    console.error('❌ Erro no processamento:', error);
    sessions[sessionId].status = 'error';
    sessions[sessionId].error = error.message;
  }
}

// GET - Verifica status da geração
app.get('/api/onboarding/status/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const session = sessions[sessionId];

  console.log('🔍 Verificando status:', sessionId, session?.status);

  if (!session) {
    return res.status(404).json({
      success: false,
      error: 'Sessão não encontrada',
    });
  }

  res.json({
    success: true,
    status: session.status,
    result: session.result || null,
    error: session.error || null,
  });
});

// GET - Listar todas as sessões (para debug)
app.get('/api/sessions', (req, res) => {
  res.json({
    sessions: Object.keys(sessions).map((id) => ({
      id,
      status: sessions[id].status,
      createdAt: sessions[id].createdAt,
    })),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════╗
  ║   TASKDUN PRO BACKEND ONLINE         ║
  ║   Port: ${PORT}                      ║
  ║   Status: READY FOR CARNAGE          ║
  ║   Endpoints:                         ║
  ║   - POST /api/onboarding/submit      ║
  ║   - GET /api/onboarding/status/:id   ║
  ║   - GET /api/sessions                ║
  ╚══════════════════════════════════════╝
  
  🚀 Sir, o backend está VIVO!
  `);
});
