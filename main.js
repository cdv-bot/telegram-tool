import { getInfoGold } from './service/gold.api';
import { generateGoldPriceHTML } from './feature/gold/renderer';
import getMarketNews from './feature/chat-ai/getMarketNews';
import sendTelegram from './feature/telegram/sendMessages';
import crawlVietstock from './feature/crawl/crawlVietstock';

async function fetchAndSend() {
  const { data } = await getInfoGold();
  // const html = generateGoldPriceHTML(data?.results?.[0]);
  // await sendTelegram(html);
  // const news = await getMarketNews();
  // await sendTelegram(news, 'Markdown');
  // console.log('Done');
  const news = await crawlVietstock();
  // console.log(new);
}

await fetchAndSend();
