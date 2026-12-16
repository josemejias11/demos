import { test, expect, Page } from '@playwright/test';
import { authHandler } from '../utils/authRateLimitHandler';

/**
 * Rate-limit handling demo, fully mocked.
 *
 * The login page is loaded from the live site (a normal page view), but every
 * non-GET request the page sends (the login submission) is intercepted and
 * answered locally with an HTTP 429. No credentials ever reach Testlio's
 * authentication service, so this demo never adds load to a real login
 * endpoint while still exercising the detection and fallback logic.
 */
async function mockRateLimitedAuth(page: Page): Promise<string[]> {
  const intercepted: string[] = [];
  await page.route('**/*', async (route) => {
    const request = route.request();
    if (request.method() === 'GET') {
      return route.continue();
    }
    intercepted.push(`${request.method()} ${request.url()}`);
    return route.fulfill({
      status: 429,
      headers: { 'retry-after': '60', 'x-ratelimit-remaining': '0' },
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Too many requests (mocked)' }),
    });
  });
  return intercepted;
}

test.describe('Authentication Rate Limiting Protection Demo (mocked)', () => {

  test.beforeEach(() => {
    authHandler.resetRateLimit();
  });

  test.afterEach(() => {
    // Leave no shared state behind for other auth specs in the same worker.
    authHandler.resetRateLimit();
  });

  test('DEMO: rate limiting is detected and handled @demo @rate-limiting', async ({ page }) => {
    const intercepted = await mockRateLimitedAuth(page);

    await test.step('Navigate to login page', async () => {
      await page.goto('https://platform.testlio.com/login');
      await expect(page.getByRole('button', { name: /log in/i })).toBeVisible();
    });

    await test.step('Submit once against a mocked 429 response', async () => {
      const result = await authHandler.safeLoginAttempt(
        page,
        'demo@example.com',
        'not-a-real-password'
      );

      expect(intercepted.length, 'login submission should be intercepted locally').toBeGreaterThan(0);
      expect(result.rateLimited).toBe(true);
      expect(authHandler.getStatus().rateLimitDetected).toBe(true);
    });

    await test.step('Fall back to UI-only validation', async () => {
      const uiValid = await authHandler.validateAuthUI(page);
      expect(uiValid).toBe(true);
    });
  });

  test('Reset rate limit context for clean slate @utility', async () => {
    authHandler.resetRateLimit();
    const status = authHandler.getStatus();
    expect(status.rateLimitDetected).toBe(false);
    expect(status.failedAttempts).toBe(0);
  });
});
