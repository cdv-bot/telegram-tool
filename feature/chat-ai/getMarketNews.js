import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';
import Parser from 'rss-parser';

export async function fetchMarketNews() {
  const parser = new Parser();
  try {
    const feed = await parser.parseURL('https://cafef.vn/thi-truong-chung-khoan.rss');
    const first3 = feed.items;
    return first3.map(item => `• ${item.title}`).join('\n');
  } catch (error) {
    console.error('❌ Lỗi khi lấy RSS CafeF:', error.message);
    return 'Không thể lấy tin tức thị trường hôm nay.';
  }
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
export default async function getMarketNews() {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

  const news = await fetchMarketNews();

  const prompt = `
Dưới đây là một số tin tức thị trường chứng khoán Việt Nam hôm nay:
${news}

Hãy viết một đoạn nhận định ngắn gọn, văn phong khách quan, dễ hiểu cho nhà đầu tư cá nhân.
Nếu có thông tin về nhóm ngành nổi bật, khối ngoại, hoặc VN-Index thì nêu rõ.
`;

  try {
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.5 },
    });

    const text = result.response.text();
    return text;
  } catch (err) {
    console.error('❌ Lỗi khi gọi Gemini:', err.message);
  }
}
