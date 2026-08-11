import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const appDirname = typeof __dirname !== 'undefined' ? __dirname : process.cwd();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI SDK safely
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured.');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Ice Cream Taste Recommendation Endpoint
  app.post('/api/recommend-flavor', async (req, res) => {
    try {
      const { mood, sweetness, weather, texturePreference } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        // Fallback response if key is missing during offline dev
        return res.json({
          recommendedFlavorId: 'p-matcha-deep',
          flavorName: '제주 유기농 진한 말차 파인트',
          tagline: '차분한 기분 전환을 위한 옥빛 말차의 그윽한 감칠맛',
          explanation: `${mood || '차분한'} 순간과 ${weather || '맑은'} 날씨에 어우러지는 깊은 풍미의 제주 말차 디저트입니다.`,
          tastingNotes: ['쌉싸름함', '제주 유기농 잎', '은은한 감칠맛'],
          pairingAdvice: '따뜻한 우롱차 또는 미온수 한 잔과 함께 음미해보세요.',
        });
      }

      const ai = getGenAI();
      const prompt = `
당신은 한국 최고급 프리미엄 아이스크림 브랜드 '설아뜰리에(오설록 감성)'의 수석 디저트 큐레이터입니다.
고객의 요청 정보:
- 기분/상태: ${mood || '평온함'}
- 희망 단맛: ${sweetness || '적당함'}
- 현재 날씨/시간대: ${weather || '맑음'}
- 선호 질감/타입: ${texturePreference || '부드러움'}

다음 4가지 대표 메뉴 중 고객에게 가장 어울리는 1가지를 추천해주시고, 오설록 브랜드다운 우아하고 고풍스러운 한국어 추천사를 작성해주세요:
1) p-matcha-deep: 제주 유기농 진한 말차 파인트 (쌉싸름하고 깊은 감칠맛)
2) p-pure-milk: 봉화 청정목장 순수 우유 (순수하고 고소한 부드러움)
3) p-black-sesame: 구운 흑임자 & 인절미 고메 (고소하고 쫄깃한 한식 디저트)
4) p-hallabong-sorbet: 제주 한라봉 & 영귤 프레시 셔벗 (새콤달콤하고 청량한 비건 셔벗)
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: '너는 세련되고 품격있는 디저트 큐레이터이다. 한국어로 응답하며, 반드시 지정된 JSON 형식으로만 답하라.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendedFlavorId: { type: Type.STRING },
              flavorName: { type: Type.STRING },
              tagline: { type: Type.STRING },
              explanation: { type: Type.STRING },
              tastingNotes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              pairingAdvice: { type: Type.STRING },
            },
            required: ['recommendedFlavorId', 'flavorName', 'tagline', 'explanation', 'tastingNotes', 'pairingAdvice'],
          },
        },
      });

      const text = response.text;
      if (text) {
        const parsedData = JSON.parse(text);
        return res.json(parsedData);
      } else {
        throw new Error('Empty response from Gemini');
      }
    } catch (err: any) {
      console.error('Gemini recommendation error:', err);
      // Friendly fallback
      return res.json({
        recommendedFlavorId: 'p-matcha-deep',
        flavorName: '제주 유기농 진한 말차 파인트',
        tagline: '차분한 기분 전환을 위한 옥빛 말차의 그윽한 감칠맛',
        explanation: '자연의 시간을 온전히 담아낸 깊고 은은한 제주 말차 아이스크림을 추천해 드립니다.',
        tastingNotes: ['제주 차광재배 말차', '은은한 감칠맛', '깔끔한 여운'],
        pairingAdvice: '따뜻한 녹차나 우롱차와 함께 즐기시면 풍미가 배가됩니다.',
      });
    }
  });

  // AI Brand Story Journal Generator Endpoint
  app.post('/api/generate-blog-story', async (req, res) => {
    try {
      const { topic, category } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          title: `${topic || '제주 계절 재료'}에 담긴 자연의 위로`,
          subtitle: '시간이 빚어낸 한국 고유의 디저트 철학',
          excerpt: '자연의 순수함을 품은 원료와 아뜰리에 셰프의 정성이 만나 탄생한 스페셜 브랜딩 저널 스토리입니다.',
          paragraphs: [
            '자연이 선사하는 재료에는 저마다의 고유한 계절과 이야기가 숨어있습니다.',
            '설아뜰리에는 과도한 단맛이나 인공 첨가물 대신, 원료 본연의 깊이를 정성스레 추출하여 한 스푼의 아이스크림에 담아냅니다.',
            '오늘 하루, 차분한 오프닝과 함께 입안에 스며드는 시원한 잔향으로 마음의 여백을 더해보세요.'
          ],
          quote: '"자연의 순수함을 가만히 음미할 때 비로소 온전한 휴식이 찾아옵니다."',
          tags: [category || '재료이야기', '설아저널', '자연디저트'],
        });
      }

      const ai = getGenAI();
      const prompt = `
주제: "${topic || '한국의 계절 원료와 아이스크림'}"
카테고리: "${category || '재료 이야기'}"

오설록 감성의 프리미엄 브랜드 '설아뜰리에'의 오피셜 블로그/저널 아티클을 한국어로 생성해주세요.
시적이고 단아하며 문학적인 정갈한 어조로 작성해주세요.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              excerpt: { type: Type.STRING },
              paragraphs: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              quote: { type: Type.STRING },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['title', 'subtitle', 'excerpt', 'paragraphs', 'quote', 'tags'],
          },
        },
      });

      const text = response.text;
      if (text) {
        return res.json(JSON.parse(text));
      } else {
        throw new Error('Empty response');
      }
    } catch (err: any) {
      console.error('Blog generator error:', err);
      return res.json({
        title: `${req.body.topic || '제주 자연'}이 선사하는 아뜰리에 이야기`,
        subtitle: '정갈함과 넉넉함이 머무는 고메 디저트 에세이',
        excerpt: '오설록 감성의 정갈한 분위기 속에서 즐기는 한 잔의 차와 시원한 아이스크림 이야기.',
        paragraphs: [
          '봄의 기운을 담아낸 유기농 재료와 정성스런 핸드크래프트 레시피가 만나 온전한 휴식을 선사합니다.',
          '자연 속에서 얻은 영감으로 빚어낸 한 스푼의 달콤함을 만나보세요.'
        ],
        quote: '"정성으로 다듬은 재료는 속임수 없이 깊은 맛으로 보답합니다."',
        tags: ['설아아뜰리에', '자연재료', '에세이'],
      });
    }
  });

  // Vite Middleware or Production Static Handler
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Seol-A Atelier Server] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
