import axios from 'axios';
import { load } from 'cheerio';

const TARGET_URL = 'https://vietstock.vn/nhan-dinh-thi-truong.htm';

async function crawlVietstock() {
  try {
    const response = await axios.get(TARGET_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Node.js Crawler)',
      },
    });

    const html = response.data;
    const $ = load(html);

    const baseUrl = 'https://vietstock.vn';
    const articles = [];
    $('div.single_post_text h4 a.fontbold').each((i, el) => {
      const title = $(el).text().trim();
      const relativeLink = $(el).attr('href');
      const fullLink = relativeLink.startsWith('http') ? relativeLink : baseUrl + relativeLink;

      console.log(fullLink);
    });
    const firstArticle = articles[0];
    console.log(firstArticle.link);
  } catch (error) {
    console.error('❌ Lỗi khi crawl:', error.message);
  }
}

export default crawlVietstock;
