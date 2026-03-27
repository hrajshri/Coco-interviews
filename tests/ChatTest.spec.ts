import { expect, test } from '../fixture/pageFixture';
require('dotenv').config();

test.describe('Basic test for login', () => {
  test.beforeEach(async ({ basePage }) => {
    await basePage.loginToApp();
  });

  // prettier-ignore
  test('Click on Search an entire database and select a database', { tag: ['@upload','@aiSkills', '@regression'] }, async ({ basePage }) => {
    await expect(await basePage.page.locator('#hermes-file-upload-button:not([disabled])')).toBeVisible()
    await basePage.page.locator('#hermes-file-upload-button:not([disabled])').click({delay: 2000})
    await basePage.page.locator('//div[contains(@class,"MuiList")]/span[contains(text(),"Search a database")]').click();
    await basePage.page.locator('#database-search-input').fill('Haridwar');
    await basePage.page.locator('[data-testid="search-field-button"]').click();
    await basePage.page.locator('//span[(contains(text(),"Haridwar"))]/parent::div/preceding-sibling::div/span/input').click();
    await basePage.page.locator('[data-testid="select-database-button"]').click();
    expect( basePage.page.locator('//span[contains(@class, "MuiTypo") and contains(text(),"Haridwar")]')).toBeVisible();
    
    // Click on Search and entire database and validate user displayed with dialog
    

    // Search for a database and validate the searched database is displayed

    // Select the radio button for db and click on select database button and validate selected database is staged

    basePage.page.pause();

  })

  // prettier-ignore
  test('Rename chat', { tag: ['@rename','@aiSkills', '@regression'] }, async ({ basePage }) => {

    // Click on 3 dots for first chat

    // Rename chat and save
    
  })

  // prettier-ignore
  test('Start a new chat', { tag: ['@aiSkills', '@regression'] }, async ({ basePage }) => {

    // Type below message in chat input
    const prompt = "What can you do when upload a file"

    // Validate the response received from the bot
    
  })
});
