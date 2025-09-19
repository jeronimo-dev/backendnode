// CONFIGURAÇÃO ESPECÍFICA DO IMAGEN 4 ULTRA
module.exports = {
  // Presets de qualidade para diferentes usos
  qualityPresets: {
    hero: {
      width: 1920,
      height: 1080,
      quality: 'ultra',
      format: 'png',
    },
    social_media: {
      width: 1080,
      height: 1080,
      quality: 'high',
      format: 'jpg',
    },
    story: {
      width: 1080,
      height: 1920,
      quality: 'high',
      format: 'jpg',
    },
  },

  // Estilos pré-definidos para consistência
  stylePresets: {
    professional: 'clean, modern, professional, minimalist, high-end',
    vibrant: 'colorful, energetic, dynamic, bold, eye-catching',
    luxury: 'elegant, sophisticated, premium, refined, exclusive',
    tech: 'futuristic, innovative, digital, cutting-edge, modern',
  },

  // Prompts negativos padrão
  defaultNegativePrompts:
    'low quality, blurry, distorted, amateur, stock photo watermark, ugly, bad composition',

  // Limites e configurações
  limits: {
    maxImagesPerRequest: 4,
    maxPromptLength: 2000,
    timeout: 30000, // 30 segundos
  },
};
