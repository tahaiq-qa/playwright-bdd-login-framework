import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "@playwright/test";
import assert from "assert";
import { LoginPage } from "../pages/loginPage";
import { loginData } from "../test-data/loginData";

let browser: Browser;
let page: Page;
let loginPage: LoginPage;

Given("user opens SauceDemo login page", async function () {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  page = await context.newPage();

  loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When("user enters valid username and password", async function () {
  await loginPage.enterUsername(loginData.validUser.username);
  await loginPage.enterPassword(loginData.validUser.password);
  await loginPage.clickLogin();
});

Then("user should be redirected to inventory page", async function () {
  const url = page.url();
  assert(url.includes("inventory"));
  await browser.close();
});

When("user enters valid username and invalid password", async function () {
  await loginPage.enterUsername(loginData.validUser.username);
  await loginPage.enterPassword(loginData.invalidUser.password);
  await loginPage.clickLogin();
});

Then("error message should be displayed", async function () {
  const error = await loginPage.getErrorMessage();
  assert(error !== null, "Error message not found");
  assert(error.includes("Username and password do not match any user in this service"));
  await browser.close();
});


When("user clicks login without credentials", async function () {
  await loginPage.enterUsername(loginData.emptyUser.username);
  await loginPage.enterPassword(loginData.emptyUser.password);
  await loginPage.clickLogin();
});

Then("login validation error should appear", async function () {
  const error = await loginPage.getErrorMessage();
  assert(error !== null, "Error message not found");
  assert(
    error.includes("Username is required") || error.includes("Password is required")
  );
  await browser.close();
});