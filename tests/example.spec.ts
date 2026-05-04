import {test,expect} from "@playwright/test";

// test('check that fields Username, email & button Place your order are visible ', async ({ page }) => {
//   await page.goto(`file://${process.cwd()}/html/dummy-order.html`);
//   const username = page.getByTestId("username")
//   const email =  page.getByTestId("email")
//   const btn =  page.getByTestId("submit-order");
//   await expect(username).toBeVisible();
//   await expect(email).toBeVisible();
//   await expect(btn).toBeVisible();
//   await expect(btn).toBeDisabled();
//   })
//   test('check that fields username, email has placeholder ', async ({page}) => {
//     await page.goto('http://localhost:63342/playwright-intro/html/dummy-order.html?_ijt=i83fant35ichn1c0ojngg0npqh');
//     const usernamePlaceholder = page.locator("[id=username]");
//     const emailPlaceholder = page.locator("[id=email]");
//     await expect(usernamePlaceholder).toHaveAttribute("placeholder", "Enter your username");
//     await expect(emailPlaceholder).toHaveAttribute("placeholder" ,"Enter your email");
//   })
//
// test('check that the button is enabled when username and email are filled with valid data', async ({ page }) => {
//   await page.goto('http://localhost:63342/playwright-intro/html/dummy-order.html?_ijt=i83fant35ichn1c0ojngg0npqh');
//   const username = page.locator("[data-testid =username]");
//   const email = page.locator("[data-testid=email]");
//   const btn = page.locator("[data-testid=submit-order]");
//   await username.fill("inna");
//   await email.fill("inna@gmail.com");
//   await expect(btn).toBeEnabled();
// })
//
//   test('check that the button is disabled when username and email are empty', async ({ page }) => {
//     await page.goto('http://localhost:63342/playwright-intro/html/dummy-order.html?_ijt=i83fant35ichn1c0ojngg0npqh');
//     const username = page.locator("[data-testid =username]");
//     const email = page.locator("[data-testid=email]");
//     const btn = page.locator("[data-testid=submit-order]");
//     await username.fill("");
//     await email.fill("");
//     await expect(btn).toBeDisabled();
//
//   })
// test('check that the button is disabled when username is empty and email filled valid data', async ({page}) => {
//   await page.goto('http://localhost:63342/playwright-intro/html/dummy-order.html?_ijt=i83fant35ichn1c0ojngg0npqh');
//   const username = page.locator("[data-testid =username]");
//   const email = page.locator("[data-testid=email]");
//   const btn = page.locator("[data-testid=submit-order]");
//   await username.fill("");
//   await email.fill("inna@gmail.com");
//   await expect(btn).toBeDisabled();
// })
// test('check that the button is disabled when username is filled valid data and email is empty  ', async ({ page }) => {
//   await page.goto('http://localhost:63342/playwright-intro/html/dummy-order.html?_ijt=i83fant35ichn1c0ojngg0npqh');
//   const username = page.locator("[data-testid =username]");
//   const email = page.locator("[data-testid=email]");
//   const btn = page.locator("[data-testid=submit-order]");
//   await username.fill("inna");
//   await email.fill("inna#gmail.com");
//   await expect(btn).toBeDisabled();
// })
// test('check that the button is disabled when username and email include Cyrillic letters  ', async ({ page }) => {
//   await page.goto('http://localhost:63342/playwright-intro/html/dummy-order.html?_ijt=i83fant35ichn1c0ojngg0npqh');
//   const username = page.getByTestId("username");
//   const email = page.getByTestId("email");
//   const btn = page.getByTestId("submit-order");
//   await username.fill("Инна");
//   await email.fill("вава@gmail.com");
//   await expect(btn).toBeDisabled();

// });
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const link =page.getByRole('link', { name: 'get started' })
  await link.click();

  const heading  = page.getByRole('heading', { name: 'Installation'})
  await expect(heading).toBeVisible();
});
test("check that the button GitHub is visible", async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const gitHub =page.getByLabel("GitHub repository")
  await expect(gitHub).toBeVisible();
});

test("check that the button discord is visible", async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const discord = page.getByLabel("Discord server");
  await expect(discord).toBeVisible()
});
test("check that the button change color  ", async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const buttonSwitchColor = page.getByTitle("system mode");
  await expect(buttonSwitchColor).toBeVisible()

});