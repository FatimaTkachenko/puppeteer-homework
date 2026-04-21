const puppeteer = require('puppeteer');

class PageActions {
  constructor(page) {
    this.page = page;
  }

  async gotoMainPage() {
    await this.page.goto('http://qamid.tmweb.ru/client/index.php');
    await new Promise(r => setTimeout(r, 3000));
  }

  async selectMovie(movieName) {
    await this.page.click(`text="${movieName}"`);
  }

  async bookSeat(seatNumber) {
    await new Promise(r => setTimeout(r, 1000));
    await this.page.click(`text="${seatNumber}"`);
  }

  async fillForm(name, email) {
    await this.page.type('#name', name);
    await this.page.type('#email', email);
  }

  async submitBooking() {
    await this.page.click('button[type="submit"]');
  }
}

module.exports = PageActions;