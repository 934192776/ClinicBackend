const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage'); // ⭐ 引入我们刚才建的流水线

test('Patient can login successfully', async ({ page }) => {
  // 1. 初始化流水线
  const loginPage = new LoginPage(page);

  // 2. 使用流水线打开网页
  await loginPage.goto();

  // 3. 使用流水线执行登录（不需要写 locator 了，直接传账号密码）
  await loginPage.login('patient1', 'Clinic@2026');

  // 4. 依然是断言页面跳转
  await expect(page).toHaveURL('http://localhost:3000/');
  await expect(page.locator('text=My Appointments')).toBeVisible();
});