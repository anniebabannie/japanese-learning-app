import { test, expect } from '@playwright/test';

test.describe('Japanese Learning Chat App', () => {
  test('should load the chat page with initial greeting', async ({ page }) => {
    await page.goto('/');

    // Check page title
    await expect(page.locator('h1')).toContainText('日本語学習チャット');

    // Check for initial assistant message
    await expect(page.locator('text=こんにちは')).toBeVisible();
  });

  test('should allow sending a message and receive a response', async ({ page }) => {
    await page.goto('/');

    // Wait for initial message to load
    await expect(page.locator('text=こんにちは')).toBeVisible();

    // Type a message
    const input = page.locator('input[type="text"]');
    await input.fill('Hello, I want to learn Japanese');

    // Click send button
    const sendButton = page.locator('button[type="submit"]');
    await sendButton.click();

    // Check that user message appears
    await expect(page.locator('text=Hello, I want to learn Japanese')).toBeVisible();

    // Wait for AI response (check that we now have 3 messages: initial + user + AI response)
    const messages = page.locator('div.rounded-lg.px-4.py-3');
    await expect(messages).toHaveCount(3, { timeout: 20000 }); // initial + user + AI response
  });

  test('should disable send button when input is empty', async ({ page }) => {
    await page.goto('/');

    const sendButton = page.locator('button[type="submit"]');

    // Button should be disabled when input is empty
    await expect(sendButton).toBeDisabled();

    // Type something
    const input = page.locator('input[type="text"]');
    await input.fill('test');

    // Button should be enabled
    await expect(sendButton).toBeEnabled();
  });

  test('should have proper styling and layout', async ({ page }) => {
    await page.goto('/');

    // Check header exists
    await expect(page.locator('h1')).toBeVisible();

    // Check input field exists
    await expect(page.locator('input[placeholder*="メッセージ"]')).toBeVisible();

    // Check send button exists
    await expect(page.locator('button:has-text("送信")')).toBeVisible();
  });
});
