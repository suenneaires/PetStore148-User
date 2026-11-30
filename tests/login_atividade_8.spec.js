import { test, expect } from '@playwright/test';

test('Exibe "419 Page Expired"', async ({ page }) => {
  // Abre o BlazeDemo e navega até a página de login
  await page.goto('https://blazedemo.com/login');

  // Preencher o e-mail e a senha com dados fictícios
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="password"]', 'password123');

  // Clica no botão que envia o formulário
  await page.click('button[type="submit"]');

  // Verifica se "419 Page Expired" está visível
  await expect(page.getByText('419 Page Expired')).toBeVisible();
});