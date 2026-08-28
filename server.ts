/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy Google GenAI Client
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    platform: 'GUTABARWAKWANGE',
    version: '1.0.0',
    time: new Date().toISOString()
  });
});

// AI Assistant endpoint for Christian Q&A, Verse Lookups & Prayer generation
app.post('/api/ai/ask', async (req, res) => {
  try {
    const { question, language = 'rw', context = '' } = req.body;
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const ai = getAI();
    if (!ai) {
      // Graceful fallback response when API key is pending
      const fallbackKinyarwanda = `Murakoze kubaza kuri GUTABARWAKWANGE. Ku kibazo cyawe kijyanye no "${question}", Ijambo ry'Imana ritwibutsa muri Zaburi 121:1-2 ko gutabarwa kwacu guturuka ku Uwiteka waremye ijuru n'isi. Komeza gusenga no gusoma Ijambo ry'Imana; Imana iguhe amahoro n'imbaraga.`;
      const fallbackEnglish = `Thank you for asking GUTABARWAKWANGE. Regarding "${question}", scripture reminds us in Psalm 121:1-2 that our help comes from the LORD, Maker of heaven and earth. Continue in prayer and scripture study; may God grant you peace and strength.`;
      
      return res.json({
        answer: language === 'rw' ? fallbackKinyarwanda : fallbackEnglish,
        scriptures: [
          { ref: 'Zaburi 121:1-2', text: 'Gutabarwa kwanjye guturuka ku Uwiteka, waremye ijuru n\'isi.' },
          { ref: 'Abafilipi 4:6-7', text: 'Ntimukagire icyo mwiganyira, ahubwo muri byose ibyo mushaka bimenywe n\'Imana.' }
        ],
        suggestedPrayers: [
          'Mana Data ndagushimira kuko uri ibyiringiro byanjye.',
          'Utegeke intambwe zanjye mu nzira zo gukiranuka.'
        ]
      });
    }

    const systemInstruction = `You are "GUTABARWAKWANGE AI", a compassionate, biblically grounded, theological and spiritual Christian assistant on the Rwandan Christian platform GUTABARWAKWANGE.
Languages: Primary is Kinyarwanda, with English and French support. If the user asks in Kinyarwanda, respond in fluent, respectful, and reverent Kinyarwanda (with proper Christian terminology e.g., Uwiteka, Yesu Kristo, Umwuka Wera, Ijambo ry'Imana).
Tone: Humble, pastoral, encouraging, faith-filled, discerning.
Rule: You must NOT claim divine authority. Always ground answers in the Bible (citing book, chapter, and verse accurately).
Distinguish clearly between:
1. Direct Biblical Scripture quotations
2. Pastoral/Theological explanation
3. Practical prayer suggestion`;

    const prompt = `Context: ${context || 'Christian fellowship & Bible study'}
User Question: ${question}
Requested response language: ${language === 'rw' ? 'Kinyarwanda' : 'English'}

Provide a well-structured spiritual response with:
1. Warm Christian encouragement and biblical answer
2. Key Bible references (book chapter:verse) with short text
3. A short sample prayer for the user`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });

      const generatedText = response.text || 'Ijambo ry\'Imana ni itara rimurikira ibirenge byacu (Zaburi 119:105).';

      return res.json({
        answer: generatedText,
        disclaimer: 'Iki gisobanuro gitanzwe na GUTABARWAKWANGE AI kigamije gufasha mu kwiga Ijambo; gisuzumishwe Bibiliya Yera.'
      });
    } catch (genError: any) {
      console.warn('Gemini API quota/network fallback activated:', genError?.message);
      // Seamless biblical fallback
      const fallbackKinyarwanda = `Amahoro y'Imana! Ku kibazo cyanyu: "${question}", Ijambo ry'Imana muri Zaburi 121:1-2 ritwibutsa ko gutabarwa kwacu guturuka ku Uwiteka waremye ijuru n'isi. Muri 1 Abatesalonike 5:17 dusabwa 'Gusenga ubudasiba'. Komeza kwizera no kwishingikiriza ku mbaraga z'Umwuka Wera.`;
      const fallbackEnglish = `Peace be with you! Regarding your question: "${question}", scripture in Psalm 121:1-2 reminds us that our help comes from the LORD, Maker of heaven and earth. 1 Thessalonians 5:17 encourages us to 'pray without ceasing'. Continue trusting in God's grace and faithfulness.`;

      return res.json({
        answer: language === 'rw' ? fallbackKinyarwanda : fallbackEnglish,
        scriptures: [
          { ref: 'Zaburi 121:1-2', text: 'Amaso yanjye ndayerekeza ku misozi: Gutabarwa kwanjye kuzaturuka he? Gutabarwa kwanjye guturuka ku Uwiteka waremye ijuru n\'isi.' },
          { ref: 'Abafilipi 4:6-7', text: 'Ntimukagire icyo mwiganyira, ahubwo ibyo mushaka byose bimenywe n\'Imana.' }
        ],
        suggestedPrayers: [
          'Mwami Yesu, ndagushimira kuko utajya uterana amaganya yacu.',
          'Mana Data, dushoboze gukomera mu kwizera no kurushaho gusobanukirwa Ijambo ryawe.'
        ]
      });
    }
  } catch (error: any) {
    console.error('AI Ask error:', error);
    res.json({
      answer: 'Ijambo ry\'Imana ritwibutsa muri Zaburi 121:1-2 ko gutabarwa kwacu guturuka ku Uwiteka waremye ijuru n\'isi. Imana iguhe amahoro.',
      scriptures: [{ ref: 'Zaburi 121:1-2', text: 'Gutabarwa kwanjye guturuka ku Uwiteka, waremye ijuru n\'isi.' }]
    });
  }
});

// AI Admin Tool endpoint for generating devotional drafts or summarizing reports
app.post('/api/ai/admin-draft', async (req, res) => {
  try {
    const { topic, theme = 'Kwizera n\'Imbaraga z\'Imana' } = req.body;
    const ai = getAI();

    if (!ai) {
      return res.json({
        title: `Kwizera mu Bihe Bikomeye - ${topic || 'Ijambo ry\'Uyu Munsi'}`,
        verseRef: 'Yesaya 40:31',
        verseText: 'Ariko abategereza Uwiteka bazasubizwamo intege nshya, bazaguruka batumbagire nk\'ibisiga.',
        thought: 'Ijambo ry\'uyu munsi ritwibutsa ko abategereza Uwiteka batazanegwa. Mu bihe by\'intege nke, Uwiteka ni We soko y\'imbaraga zacu.',
        guidedPrayer: 'Mana Data Muzima, dushyize ubuzima bwacu mu maboko yawe. Uhe intege abarambiwe, uhe ibyiringiro abashengutse imitima. Mu izina rya Yesu, Amen.',
        readingPlanRef: 'Yesaya 40:1-31'
      });
    }

    try {
      const prompt = `Draft a Christian daily devotional in Kinyarwanda based on topic: "${topic || theme}".
Provide JSON format with fields:
- "title": (string, inspiring Kinyarwanda title)
- "verseRef": (string, e.g. "Abaroma 8:28")
- "verseText": (string, scripture in Kinyarwanda)
- "thought": (string, 2 paragraphs of spiritual meditation)
- "guidedPrayer": (string, heartfelt closing prayer in Kinyarwanda)
- "readingPlanRef": (string, e.g. "Abaroma 8:1-39")`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json(parsed);
    } catch (draftErr) {
      console.warn('AI Admin Draft fallback:', draftErr);
      return res.json({
        title: `Kwizera no Kudacika Intege - ${topic || 'Ijambo ry\'Uyu Munsi'}`,
        verseRef: 'Yesaya 40:31',
        verseText: 'Ariko abategereza Uwiteka bazasubizwamo intege nshya, bazaguruka batumbagire nk\'ibisiga.',
        thought: 'Ijambo ry\'uyu munsi ritwibutsa ko abategereza Uwiteka batazanegwa. Mu bihe by\'intege nke, Uwiteka ni We soko y\'imbaraga zacu.',
        guidedPrayer: 'Mana Data Muzima, dushyize ubuzima bwacu mu maboko yawe. Uhe intege abarambiwe, uhe ibyiringiro abashengutse imitima. Mu izina rya Yesu, Amen.',
        readingPlanRef: 'Yesaya 40:1-31'
      });
    }
  } catch (error: any) {
    console.error('AI Admin Draft error:', error);
    res.json({
      title: 'Kwizera n\'Imbaraga z\'Imana',
      verseRef: 'Zaburi 121:1-2',
      verseText: 'Gutabarwa kwanjye guturuka ku Uwiteka.',
      thought: 'Uwiteka ni we murinzi wawe.',
      guidedPrayer: 'Mana Data ndagushimira kuko undinda. Amen.',
      readingPlanRef: 'Zaburi 121:1-8'
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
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
    console.log(`GUTABARWAKWANGE Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
