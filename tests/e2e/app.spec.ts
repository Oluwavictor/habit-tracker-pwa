import { test, expect, Page } from "@playwright/test";

// Helpers
async function clearStorage(page: Page) {
  await page.evaluate(() => localStorage.clear());
}

async function seedUser(
  page: Page,
  email: string,
  password: string
): Promise<string> {
  return page.evaluate(
    ({ email, password }) => {
      const users = JSON.parse(
        localStorage.getItem("habit-tracker-users") || "[]"
      );
      const id = `user-${Date.now()}`;
      users.push({
        id,
        email,
        password,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("habit-tracker-users", JSON.stringify(users));
      return id;
    },
    { email, password }
  );
}

async function seedSession(page: Page, userId: string, email: string) {
  await page.evaluate(
    ({ userId, email }) => {
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId, email })
      );
    },
    { userId, email }
  );
}

async function seedHabit(page: Page, userId: string, name: string) {
  await page.evaluate(
    ({ userId, name }) => {
      const habits = JSON.parse(
        localStorage.getItem("habit-tracker-habits") || "[]"
      );
      habits.push({
        id: `habit-${Date.now()}`,
        userId,
        name,
        description: "",
        frequency: "daily",
        createdAt: new Date().toISOString(),
        completions: [],
      });
      localStorage.setItem("habit-tracker-habits", JSON.stringify(habits));
    },
    { userId, name }
  );
}

test.describe("Habit Tracker app", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await clearStorage(page);
  });

  test("shows the splash screen and redirects unauthenticated users to /login", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("splash-screen")).toBeVisible();
    await page.waitForURL("**/login", { timeout: 5000 });
    expect(page.url()).toContain("/login");
  });

  test("redirects authenticated users from / to /dashboard", async ({
    page,
  }) => {
    await page.goto("/");
    const userId = await seedUser(page, "auth@test.com", "password123");
    await seedSession(page, userId, "auth@test.com");
    await page.goto("/");
    await page.waitForURL("**/dashboard", { timeout: 5000 });
    expect(page.url()).toContain("/dashboard");
  });

  test("prevents unauthenticated access to /dashboard", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForURL("**/login", { timeout: 5000 });
    expect(page.url()).toContain("/login");
  });

  test("signs up a new user and lands on the dashboard", async ({ page }) => {
    await page.goto("/signup");

    await page.getByTestId("auth-signup-email").fill("newuser@test.com");
    await page.getByTestId("auth-signup-password").fill("securepass123");
    await page.getByTestId("auth-signup-submit").click();

    await page.waitForURL("**/dashboard", { timeout: 8000 });
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
    await expect(page.getByTestId("empty-state")).toBeVisible();
  });

  test("logs in an existing user and loads only that user's habits", async ({
    page,
  }) => {
    // Seed two users
    await page.goto("/");
    const userId1 = await seedUser(page, "user1@test.com", "password123");
    const userId2 = await seedUser(page, "user2@test.com", "password123");
    await seedHabit(page, userId1, "User1 Habit");
    await seedHabit(page, userId2, "User2 Habit");

    await page.goto("/login");
    await page.getByTestId("auth-login-email").fill("user1@test.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();

    await page.waitForURL("**/dashboard", { timeout: 8000 });

    // Only user1's habit should be visible
    await expect(page.getByTestId("habit-card-user1-habit")).toBeVisible();
    await expect(
      page.getByTestId("habit-card-user2-habit")
    ).not.toBeVisible();
  });

  test("creates a habit from the dashboard", async ({ page }) => {
    await page.goto("/");
    const userId = await seedUser(page, "creator@test.com", "password123");
    await seedSession(page, userId, "creator@test.com");
    await page.goto("/dashboard");
    await page.waitForURL("**/dashboard", { timeout: 5000 });

    await page.getByTestId("create-habit-button").click();
    await expect(page.getByTestId("habit-form")).toBeVisible();

    await page.getByTestId("habit-name-input").fill("Drink Water");
    await page.getByTestId("habit-description-input").fill("8 glasses a day");
    await page.getByTestId("habit-save-button").click();

    await expect(page.getByTestId("habit-card-drink-water")).toBeVisible();
  });

  test("completes a habit for today and updates the streak", async ({
    page,
  }) => {
    await page.goto("/");
    const userId = await seedUser(page, "streak@test.com", "password123");
    await seedSession(page, userId, "streak@test.com");
    await seedHabit(page, userId, "Morning Run");
    await page.goto("/dashboard");
    await page.waitForURL("**/dashboard", { timeout: 5000 });

    const streakEl = page.getByTestId("habit-streak-morning-run");
    await expect(streakEl).toContainText("0");

    await page.getByTestId("habit-complete-morning-run").click();

    await expect(streakEl).toContainText("1");
  });

  test("persists session and habits after page reload", async ({ page }) => {
    await page.goto("/");
    const userId = await seedUser(page, "persist@test.com", "password123");
    await seedSession(page, userId, "persist@test.com");
    await seedHabit(page, userId, "Journaling");
    await page.goto("/dashboard");
    await page.waitForURL("**/dashboard", { timeout: 5000 });

    await expect(page.getByTestId("habit-card-journaling")).toBeVisible();

    // Reload the page
    await page.reload();
    await page.waitForURL("**/dashboard", { timeout: 5000 });

    await expect(page.getByTestId("dashboard-page")).toBeVisible();
    await expect(page.getByTestId("habit-card-journaling")).toBeVisible();
  });

  test("logs out and redirects to /login", async ({ page }) => {
    await page.goto("/");
    const userId = await seedUser(page, "logout@test.com", "password123");
    await seedSession(page, userId, "logout@test.com");
    await page.goto("/dashboard");
    await page.waitForURL("**/dashboard", { timeout: 5000 });

    await page.getByTestId("auth-logout-button").click();

    // Confirm the logout dialog
    await expect(page.getByTestId("confirm-logout-button")).toBeVisible();
    await page.getByTestId("confirm-logout-button").click();

    await page.waitForURL("**/login", { timeout: 5000 });
    expect(page.url()).toContain("/login");
  });

  test("loads the cached app shell when offline after the app has been loaded once", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    const userId = await seedUser(page, "offline@test.com", "password123");
    await seedSession(page, userId, "offline@test.com");
    await page.goto("/dashboard");
    await page.waitForURL("**/dashboard", { timeout: 5000 });

    // Wait for service worker to be registered and cached
    await page.waitForTimeout(2000);

    // Go offline
    await context.setOffline(true);

    // Try to navigate — app shell should load from cache
    await page.goto("/");

    // Should not hard crash — splash or some content should be visible
    const body = await page.locator("body").textContent();
    expect(body).not.toBe("");

    // Go back online
    await context.setOffline(false);
  });
});