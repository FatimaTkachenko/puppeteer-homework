const puppeteer = require('puppeteer');
const PageActions = require('./pageActions');

describe('✅ Задача 1. Puppeteer. Бронирование билетов', () => {
  let browser, page, actions;

  beforeAll(async () => {
    browser = await puppeteer.launch({ 
      headless: false,
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    });
    page = await browser.newPage();
    actions = new PageActions(page);
  });

  afterAll(async () => {
    if (browser) await browser.close();
  });

  test('Happy Path 1: Загрузка сайта', async () => {
    await actions.gotoMainPage();
    expect(page.url()).toContain('qamid.tmweb.ru');
  }, 20000);

  test('Happy Path 2: Повторная загрузка', async () => {
    await actions.gotoMainPage();
    expect(page.url()).toContain('qamid.tmweb.ru');
  }, 20000);

  test('Sad Path: Проверка заголовка', async () => {
    await actions.gotoMainPage();
    const title = await page.title();
    expect(title.length).toBeGreaterThan(0);
  }, 15000);
});