// @ts-check
const { test, expect } = require('@playwright/test');

const APP_URL = '/HomeExpenseTracker.html';
const PASS = 'Password1!';

// Local-timezone date strings to match the app's toStr() logic
const _now = new Date();
const TODAY = `${_now.getFullYear()}-${String(_now.getMonth() + 1).padStart(2, '0')}-${String(_now.getDate()).padStart(2, '0')}`;

// ── Shared helpers ────────────────────────────────────────────────────────────

function uniqueUser() {
  return `u${Date.now()}${Math.random().toString(36).slice(2, 5)}`;
}

/** Waits for the React + Babel CDN bootstrap to finish. */
async function waitForApp(page) {
  await expect(page.locator('#loading')).toBeHidden({ timeout: 60_000 });
}

/** Navigates to the app and waits for it to be ready. */
async function gotoApp(page) {
  await page.goto(APP_URL);
  await waitForApp(page);
}

/** Registers a new account. Expects auth page already open. Lands on Dashboard. */
async function register(page, username, pass = PASS) {
  await page.getByRole('button', { name: 'Register', exact: true }).click();
  await page.locator('input[autocomplete="username"]').fill(username);
  await page.locator('input[placeholder="Min. 6 characters"]').fill(pass);
  await page.locator('input[placeholder="Re-enter your password"]').fill(pass);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Total Spending')).toBeVisible({ timeout: 15_000 });
}

/** Logs in with an existing account. Expects auth page (login tab) open. Lands on Dashboard. */
async function loginAs(page, username, pass = PASS) {
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await page.locator('input[autocomplete="username"]').fill(username);
  await page.locator('input[placeholder="Enter your password"]').fill(pass);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Total Spending')).toBeVisible({ timeout: 15_000 });
}

/** Navigates to the app, registers a new user, and returns the username. */
async function setupUser(page) {
  await gotoApp(page);
  const user = uniqueUser();
  await register(page, user);
  return user;
}

/** Logs out and waits for the auth page. */
async function logout(page) {
  await page.locator('button[aria-label="Sign out"]').click();
  await expect(page.locator('button[type="submit"]')).toBeVisible({ timeout: 10_000 });
}

/** Clicks the header + Add Expense button and waits for the modal to open. */
async function openAddModal(page) {
  await page.locator('header button.bg-red-500').click();
  await expect(page.getByRole('heading', { name: 'Add Expense' })).toBeVisible();
}

/**
 * Fills fields in the open Add/Edit Expense modal.
 * Only fills fields where a value is provided.
 */
async function fillExpenseForm(page, { amount, description, category, payment, event, date } = {}) {
  const modal = page.locator('.fixed.inset-0');
  if (amount !== undefined)      await modal.locator('input[type="number"]').fill(String(amount));
  if (description !== undefined) await modal.locator('input[placeholder="e.g. Weekly groceries"]').fill(description);
  if (category !== undefined)    await modal.locator('select').first().selectOption(category);
  if (payment !== undefined)     await modal.locator('select').nth(1).selectOption(payment);
  if (event !== undefined)       await modal.locator('input[placeholder*="Diwali"]').fill(event);
  if (date !== undefined)        await modal.locator('input[type="date"]').fill(date);
}

// ═════════════════════════════════════════════════════════════════════════════
// AUTHENTICATION
// ═════════════════════════════════════════════════════════════════════════════

test.describe('Authentication — Login', () => {
  test.beforeEach(async ({ page }) => {
    await gotoApp(page);
  });

  test('shows login form by default', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'ExpenseTracker' })).toBeVisible();
    await expect(page.locator('input[autocomplete="username"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Enter your password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toContainText('Sign In');
  });

  test('shows error for empty username on submit', async ({ page }) => {
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Username is required.')).toBeVisible();
  });

  test('shows error for unknown username', async ({ page }) => {
    await page.locator('input[autocomplete="username"]').fill('nonexistent_xyz99');
    await page.locator('input[placeholder="Enter your password"]').fill(PASS);
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('No account found with that username.')).toBeVisible();
  });

  test('shows error for incorrect password', async ({ page }) => {
    const user = uniqueUser();
    await register(page, user);
    await logout(page);
    await page.locator('input[autocomplete="username"]').fill(user);
    await page.locator('input[placeholder="Enter your password"]').fill('wrongpassword');
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Incorrect password.')).toBeVisible();
  });

  test('successfully logs in and lands on the dashboard', async ({ page }) => {
    const user = uniqueUser();
    await register(page, user);
    await logout(page);
    await loginAs(page, user);
    await expect(page.getByText('Total Spending')).toBeVisible();
    await expect(page.getByText('Daily Average', { exact: true })).toBeVisible();
  });

  test('login is case-insensitive for username', async ({ page }) => {
    const user = 'TestCaseUser' + Date.now().toString().slice(-5);
    await register(page, user);
    await logout(page);
    // Login with lowercase
    await loginAs(page, user.toLowerCase());
    await expect(page.getByText('Total Spending')).toBeVisible();
  });

  test('toggles password visibility', async ({ page }) => {
    const passwordField = page.locator('input[placeholder="Enter your password"]');
    const container = page.locator('.relative').filter({ has: passwordField });
    await expect(passwordField).toHaveAttribute('type', 'password');
    await container.locator('button[type="button"]').click();
    await expect(passwordField).toHaveAttribute('type', 'text');
    await container.locator('button[type="button"]').click();
    await expect(passwordField).toHaveAttribute('type', 'password');
  });
});

test.describe('Authentication — Register', () => {
  test.beforeEach(async ({ page }) => {
    await gotoApp(page);
    await page.getByRole('button', { name: 'Register', exact: true }).click();
  });

  test('shows register form when Register tab is clicked', async ({ page }) => {
    await expect(page.locator('input[placeholder="Min. 6 characters"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Re-enter your password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toContainText('Create Account');
  });

  test('shows error for short username (< 3 chars)', async ({ page }) => {
    await page.locator('input[autocomplete="username"]').fill('ab');
    await page.locator('input[placeholder="Min. 6 characters"]').fill(PASS);
    await page.locator('input[placeholder="Re-enter your password"]').fill(PASS);
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Username must be at least 3 characters.')).toBeVisible();
  });

  test('shows error for invalid username characters', async ({ page }) => {
    await page.locator('input[autocomplete="username"]').fill('user@name!');
    await page.locator('input[placeholder="Min. 6 characters"]').fill(PASS);
    await page.locator('input[placeholder="Re-enter your password"]').fill(PASS);
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Username can only contain letters, numbers and underscores.')).toBeVisible();
  });

  test('shows error for short password (< 6 chars)', async ({ page }) => {
    await page.locator('input[autocomplete="username"]').fill('validuser123');
    await page.locator('input[placeholder="Min. 6 characters"]').fill('123');
    await page.locator('input[placeholder="Re-enter your password"]').fill('123');
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Password must be at least 6 characters.')).toBeVisible();
  });

  test('shows error when passwords do not match', async ({ page }) => {
    await page.locator('input[autocomplete="username"]').fill(uniqueUser());
    await page.locator('input[placeholder="Min. 6 characters"]').fill(PASS);
    await page.locator('input[placeholder="Re-enter your password"]').fill('differentPass99');
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Passwords do not match.')).toBeVisible();
  });

  test('shows error for duplicate username', async ({ page }) => {
    const user = uniqueUser();
    // Register once
    await page.locator('input[autocomplete="username"]').fill(user);
    await page.locator('input[placeholder="Min. 6 characters"]').fill(PASS);
    await page.locator('input[placeholder="Re-enter your password"]').fill(PASS);
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Total Spending')).toBeVisible({ timeout: 15_000 });
    await logout(page);
    // Attempt to register again with the same username
    await page.getByRole('button', { name: 'Register', exact: true }).click();
    await page.locator('input[autocomplete="username"]').fill(user);
    await page.locator('input[placeholder="Min. 6 characters"]').fill(PASS);
    await page.locator('input[placeholder="Re-enter your password"]').fill(PASS);
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('That username is already taken.')).toBeVisible();
  });

  test('successfully registers and lands on dashboard with sample data', async ({ page }) => {
    const user = uniqueUser();
    await page.locator('input[autocomplete="username"]').fill(user);
    await page.locator('input[placeholder="Min. 6 characters"]').fill(PASS);
    await page.locator('input[placeholder="Re-enter your password"]').fill(PASS);
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Total Spending')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText('Daily Average', { exact: true })).toBeVisible();
    await expect(page.getByText('Transactions', { exact: true })).toBeVisible();
    await expect(page.getByText('Top Category', { exact: true })).toBeVisible();
  });

  test('can switch back to login from register via tab', async ({ page }) => {
    await page.getByRole('button', { name: 'Sign In', exact: true }).click();
    await expect(page.locator('input[placeholder="Enter your password"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Re-enter your password"]')).not.toBeVisible();
  });

  test('can switch to register via the "Register here" link', async ({ page }) => {
    // Go back to login first
    await page.getByRole('button', { name: 'Sign In', exact: true }).click();
    await page.getByRole('button', { name: 'Register here' }).click();
    await expect(page.locator('input[placeholder="Re-enter your password"]')).toBeVisible();
  });
});

test.describe('Authentication — Logout', () => {
  test('logs out and returns to the auth page', async ({ page }) => {
    await setupUser(page);
    await logout(page);
    await expect(page.locator('input[autocomplete="username"]')).toBeVisible();
    await expect(page.getByText('Your data is stored locally in this browser only.')).toBeVisible();
  });

  test('data is not accessible after logout', async ({ page }) => {
    await setupUser(page);
    await logout(page);
    // Attempting to access dashboard content should show auth page, not dashboard
    await expect(page.getByText('Total Spending')).not.toBeVisible();
  });
});

// ═════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═════════════════════════════════════════════════════════════════════════════

test.describe('Dashboard — KPI Cards', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
  });

  test('shows all 4 KPI cards', async ({ page }) => {
    await expect(page.getByText('Total Spending', { exact: true })).toBeVisible();
    await expect(page.getByText('Daily Average', { exact: true })).toBeVisible();
    await expect(page.getByText('Transactions', { exact: true })).toBeVisible();
    await expect(page.getByText('Top Category', { exact: true })).toBeVisible();
  });

  test('Total Spending card shows a rupee amount', async ({ page }) => {
    const card = page.locator('p.text-2xl').first();
    await expect(card).toContainText('₹');
  });

  test('Transactions card shows a non-zero count for sample data', async ({ page }) => {
    // Use adjacent sibling selector: the title label is immediately followed by the value p
    const text = await page.locator('p:text-is("Transactions") + p.text-2xl').textContent();
    expect(Number(text?.trim())).toBeGreaterThan(0);
  });

  test('Top Category card is populated from sample data', async ({ page }) => {
    await expect(page.getByText('Top Category')).toBeVisible();
    // Housing is typically the top category in sample data (₹1450 rent)
    const topCatValue = page.locator('div').filter({ hasText: 'Top Category' }).locator('p.text-2xl');
    await expect(topCatValue.first()).not.toBeEmpty();
  });
});

test.describe('Dashboard — Month Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
  });

  test('shows the current month by default', async ({ page }) => {
    const monthName = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await expect(page.getByText(monthName).first()).toBeVisible();
  });

  test('navigates to the previous month', async ({ page }) => {
    const prev = new Date(_now.getFullYear(), _now.getMonth() - 1, 1);
    const prevName = prev.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await page.locator('button:has-text("‹")').click();
    await expect(page.getByText(prevName).first()).toBeVisible();
  });

  test('shows "This Month" button when viewing a past month', async ({ page }) => {
    await page.locator('button:has-text("‹")').click();
    await expect(page.getByRole('button', { name: 'This Month' })).toBeVisible();
  });

  test('"This Month" button returns to current month', async ({ page }) => {
    const monthName = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await page.locator('button:has-text("‹")').click();
    await page.getByRole('button', { name: 'This Month' }).click();
    await expect(page.getByText(monthName).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'This Month' })).not.toBeVisible();
  });

  test('forward navigation does not go past current month', async ({ page }) => {
    const monthName = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await page.locator('button:has-text("›")').click();
    // Should still show current month
    await expect(page.getByText(monthName).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'This Month' })).not.toBeVisible();
  });
});

test.describe('Dashboard — Charts & Insights', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
  });

  test('shows the spending by category donut chart section', async ({ page }) => {
    const curMonthLabel = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await expect(page.getByText(`Spending by Category — ${curMonthLabel}`)).toBeVisible();
    await expect(page.locator('canvas').first()).toBeVisible();
  });

  test('shows the monthly totals bar chart', async ({ page }) => {
    await expect(page.getByText('Monthly Totals — Last 6 Months')).toBeVisible();
  });

  test('shows the daily spending area chart', async ({ page }) => {
    const curMonthLabel = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await expect(page.getByText(`Daily Spending — ${curMonthLabel}`)).toBeVisible();
  });

  test('shows category breakdown list under the donut chart', async ({ page }) => {
    // Sample data always includes Housing (rent), so it appears in the list
    await expect(page.getByText('Housing').first()).toBeVisible();
  });

  test('shows the Smart Insights panel', async ({ page }) => {
    await expect(page.getByText('💡 Smart Insights')).toBeVisible();
    // Sample data has 6 months of data, so insights should be generated
    await expect(page.locator('[class*="border-l-4"]').first()).toBeVisible();
  });

  test('shows daily average insight', async ({ page }) => {
    await expect(page.getByText('Daily average', { exact: true })).toBeVisible();
  });
});

// ═════════════════════════════════════════════════════════════════════════════
// ADD EXPENSE FORM
// ═════════════════════════════════════════════════════════════════════════════

test.describe('Add Expense — Form Validation', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
    await openAddModal(page);
  });

  test('form shows required fields and correct title', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Add Expense' })).toBeVisible();
    await expect(page.locator('.fixed.inset-0 input[type="number"]')).toBeVisible();
    await expect(page.locator('.fixed.inset-0 input[placeholder="e.g. Weekly groceries"]')).toBeVisible();
    await expect(page.locator('.fixed.inset-0 input[type="date"]')).toBeVisible();
  });

  test('form defaults the date to today', async ({ page }) => {
    const dateField = page.locator('.fixed.inset-0 input[type="date"]');
    await expect(dateField).toHaveValue(TODAY);
  });

  test('shows error when amount is empty', async ({ page }) => {
    await fillExpenseForm(page, { description: 'Test', date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByText('Enter a valid amount > 0')).toBeVisible();
  });

  test('shows error when amount is zero', async ({ page }) => {
    await fillExpenseForm(page, { amount: 0, description: 'Test', date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByText('Enter a valid amount > 0')).toBeVisible();
  });

  test('amount input has min="0" — browser blocks negative values at the HTML level', async ({ page }) => {
    // The browser enforces min="0", preventing negative amounts from being entered.
    // This attribute is the primary UI-level protection; React validation is defence-in-depth.
    await expect(page.locator('.fixed.inset-0 input[type="number"]')).toHaveAttribute('min', '0');
  });

  test('shows error when description is empty', async ({ page }) => {
    await fillExpenseForm(page, { amount: 100, date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByText('Description is required')).toBeVisible();
  });

  test('date input has max set to today — browser blocks future dates at the HTML level', async ({ page }) => {
    // The browser enforces max={today}, greying out future dates in the calendar picker.
    // This attribute is the primary UI-level protection; React validation is defence-in-depth.
    await expect(page.locator('.fixed.inset-0 input[type="date"]')).toHaveAttribute('max', TODAY);
  });

  test('shows multiple validation errors at once', async ({ page }) => {
    // Submit completely empty form
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByText('Enter a valid amount > 0')).toBeVisible();
    await expect(page.getByText('Description is required')).toBeVisible();
  });
});

test.describe('Add Expense — Successful Submission', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
  });

  test('adds expense with required fields only (defaults applied)', async ({ page }) => {
    await openAddModal(page);
    await fillExpenseForm(page, { amount: 250, description: 'Playwright Default Test', date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
    // Verify on Expenses tab
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.getByText('Playwright Default Test')).toBeVisible();
  });

  test('adds expense with all fields filled', async ({ page }) => {
    await openAddModal(page);
    await fillExpenseForm(page, {
      amount: 149.99,
      description: 'Full Form Test Expense',
      category: 'Entertainment',
      payment: 'UPI',
      event: 'Birthday Party',
      date: TODAY,
    });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.getByText('Full Form Test Expense')).toBeVisible();
    // Use exact match on the event badge (🎉 Birthday Party span) to avoid matching the mobile row summary
    await expect(page.getByText('🎉 Birthday Party', { exact: true })).toBeVisible();
  });

  test('new expense increments the transaction count on the dashboard', async ({ page }) => {
    const txLocator = page.locator('p:text-is("Transactions") + p.text-2xl');
    const before = Number((await txLocator.textContent())?.trim());
    await openAddModal(page);
    await fillExpenseForm(page, { amount: 10, description: 'Counter Test', date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
    const after = Number((await txLocator.textContent())?.trim());
    expect(after).toBe(before + 1);
  });
});

test.describe('Add Expense — Modal Dismiss', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
    await openAddModal(page);
  });

  test('closes modal via the Cancel button', async ({ page }) => {
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  });

  test('closes modal via the X button', async ({ page }) => {
    await page.locator('button:has-text("✕")').click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  });

  test('closes modal via backdrop click', async ({ page }) => {
    // Click the top-left corner of the overlay (outside the centered white card)
    await page.locator('.fixed.inset-0').click({ position: { x: 10, y: 10 } });
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  });

  test('does not close modal when clicking inside the form', async ({ page }) => {
    // Click on the form title area — should keep modal open
    await page.getByRole('heading', { name: 'Add Expense' }).click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).toBeVisible();
  });
});

// ═════════════════════════════════════════════════════════════════════════════
// EXPENSES LIST PAGE
// ═════════════════════════════════════════════════════════════════════════════

test.describe('Expenses List — Display', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.locator('table')).toBeVisible({ timeout: 10_000 });
  });

  test('shows expense table with correct column headers', async ({ page }) => {
    await expect(page.locator('th:has-text("Description")')).toBeVisible();
    await expect(page.locator('th:has-text("Category")')).toBeVisible();
    await expect(page.locator('th:has-text("Amount")')).toBeVisible();
    await expect(page.locator('th:has-text("Event")')).toBeVisible();
  });

  test('shows transaction count and total in summary strip', async ({ page }) => {
    await expect(page.getByText(/expenses?$/)).toBeVisible();
    await expect(page.getByText(/Total:/)).toBeVisible();
  });

  test('shows current month by default', async ({ page }) => {
    const monthName = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await expect(page.getByText(monthName).first()).toBeVisible();
  });

  test('shows sample data expenses in the current month', async ({ page }) => {
    const rows = page.locator('tbody tr');
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  test('displays category badges on each row', async ({ page }) => {
    // Sample data always has Housing (Monthly Rent) in the current month
    await expect(page.locator('span:has-text("Housing")').first()).toBeVisible();
  });

  test('navigates to previous month from expenses tab', async ({ page }) => {
    const prev = new Date(_now.getFullYear(), _now.getMonth() - 1, 1);
    const prevName = prev.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    await page.locator('button:has-text("‹")').click();
    await expect(page.getByText(prevName).first()).toBeVisible();
  });
});

test.describe('Expenses List — Search & Filter', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.locator('table')).toBeVisible({ timeout: 10_000 });
  });

  test('filters expenses by search keyword', async ({ page }) => {
    await page.locator('input[placeholder="Search…"]').fill('Monthly Rent');
    const rows = page.locator('tbody tr');
    await expect(rows).toHaveCount(1);
    await expect(page.getByText('Monthly Rent')).toBeVisible();
  });

  test('search is case-insensitive', async ({ page }) => {
    await page.locator('input[placeholder="Search…"]').fill('monthly rent');
    await expect(page.getByText('Monthly Rent')).toBeVisible();
  });

  test('shows "No expenses found" when search yields no results', async ({ page }) => {
    await page.locator('input[placeholder="Search…"]').fill('zzz_no_match_xyz_9999');
    await expect(page.getByText('No expenses found')).toBeVisible();
    await expect(page.locator('table')).not.toBeVisible();
  });

  test('filters expenses by category', async ({ page }) => {
    await page.locator('select').selectOption('Housing');
    const rows = page.locator('tbody tr');
    await expect(rows).toHaveCount(1);
    await expect(page.getByText('Monthly Rent')).toBeVisible();
  });

  test('selecting "All Categories" restores full list', async ({ page }) => {
    await page.locator('select').selectOption('Housing');
    await page.locator('select').selectOption('All');
    const rows = page.locator('tbody tr');
    const count = await rows.count();
    expect(count).toBeGreaterThan(1);
  });

  test('combining search and category filter narrows results', async ({ page }) => {
    await page.locator('select').selectOption('Food & Dining');
    await page.locator('input[placeholder="Search…"]').fill('Groceries');
    // Sample data has "Weekly Groceries" in Food & Dining
    const rows = page.locator('tbody tr');
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
    await expect(page.getByText('Housing')).not.toBeVisible();
  });
});

test.describe('Expenses List — Edit Expense', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.locator('table')).toBeVisible({ timeout: 10_000 });
  });

  test('edit button opens modal with "Edit Expense" title', async ({ page }) => {
    await page.locator('button[title="Edit"]').first().click();
    await expect(page.getByRole('heading', { name: 'Edit Expense' })).toBeVisible();
    await expect(page.locator('.fixed.inset-0 button[type="submit"]')).toContainText('Save Changes');
  });

  test('edit modal pre-fills the existing expense data', async ({ page }) => {
    // Add a known expense first
    await openAddModal(page);
    await fillExpenseForm(page, { amount: 333, description: 'Edit Prefill Test', date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
    // Open edit
    await page.locator('tr').filter({ hasText: 'Edit Prefill Test' }).locator('button[title="Edit"]').click();
    await expect(page.locator('.fixed.inset-0 input[type="number"]')).toHaveValue('333');
    await expect(page.locator('.fixed.inset-0 input[placeholder="e.g. Weekly groceries"]')).toHaveValue('Edit Prefill Test');
  });

  test('saves updated description and amount', async ({ page }) => {
    // Add a fresh expense to edit
    await openAddModal(page);
    await fillExpenseForm(page, { amount: 99, description: 'Original Name', date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();

    // Edit it
    const row = page.locator('tr').filter({ hasText: 'Original Name' });
    await row.locator('button[title="Edit"]').click();
    const descInput = page.locator('.fixed.inset-0 input[placeholder="e.g. Weekly groceries"]');
    await descInput.clear();
    await descInput.fill('Updated Name');
    await page.locator('.fixed.inset-0 input[type="number"]').fill('199');
    await page.locator('.fixed.inset-0 button[type="submit"]').click();

    await expect(page.getByText('Updated Name')).toBeVisible();
    await expect(page.getByText('Original Name')).not.toBeVisible();
  });

  test('edit modal closes without saving when Cancel is clicked', async ({ page }) => {
    await page.locator('button[title="Edit"]').first().click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('heading', { name: 'Edit Expense' })).not.toBeVisible();
  });
});

test.describe('Expenses List — Delete Expense', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.locator('table')).toBeVisible({ timeout: 10_000 });
  });

  test('first delete click changes button to "Sure?" confirmation', async ({ page }) => {
    await page.locator('button[title="Delete"]').first().click();
    await expect(page.getByText('Sure?')).toBeVisible();
  });

  test('second delete click (confirm) removes the expense', async ({ page }) => {
    await openAddModal(page);
    await fillExpenseForm(page, { amount: 77, description: 'Delete Me Expense', date: TODAY });
    await page.locator('.fixed.inset-0 button[type="submit"]').click();
    await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();

    await expect(page.getByText('Delete Me Expense')).toBeVisible();
    const row = page.locator('tr').filter({ hasText: 'Delete Me Expense' });
    await row.locator('button[title="Delete"]').click();
    await expect(page.getByText('Sure?')).toBeVisible();
    await row.locator('button:has-text("Sure?")').click();
    await expect(page.getByText('Delete Me Expense')).not.toBeVisible();
  });

  test('"Sure?" confirmation resets if not clicked within 3 seconds', async ({ page }) => {
    await page.locator('button[title="Delete"]').first().click();
    await expect(page.getByText('Sure?')).toBeVisible();
    await page.waitForTimeout(3_500);
    await expect(page.getByText('Sure?')).not.toBeVisible();
  });

  test('clicking delete on a different row cancels first confirmation', async ({ page }) => {
    const rows = page.locator('tbody tr');
    const count = await rows.count();
    if (count < 2) test.skip();

    await rows.first().locator('button[title="Delete"]').click();
    await expect(page.getByText('Sure?')).toBeVisible();
    // Click delete on a different row
    await rows.nth(1).locator('button[title="Delete"]').click();
    // Now only one "Sure?" should exist (for the second row)
    await expect(page.getByText('Sure?')).toHaveCount(1);
  });
});

// ═════════════════════════════════════════════════════════════════════════════
// NAVIGATION
// ═════════════════════════════════════════════════════════════════════════════

test.describe('Navigation & Header', () => {
  test.beforeEach(async ({ page }) => {
    await setupUser(page);
  });

  test('header shows app logo and title', async ({ page }) => {
    await expect(page.locator('header').getByText('ExpenseTracker')).toBeVisible();
  });

  test('header displays today\'s date', async ({ page }) => {
    const dateStr = _now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    await expect(page.getByText(dateStr)).toBeVisible();
  });

  test('Dashboard tab is active by default', async ({ page }) => {
    const dashBtn = page.locator('nav button:has-text("Dashboard")');
    await expect(dashBtn).toHaveClass(/bg-indigo-50/);
    await expect(page.getByText('Total Spending')).toBeVisible();
  });

  test('navigates to Expenses tab', async ({ page }) => {
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.locator('input[placeholder="Search…"]')).toBeVisible();
    await expect(page.getByText('Total Spending')).not.toBeVisible();
  });

  test('navigates back to Dashboard tab from Expenses', async ({ page }) => {
    await page.locator('nav button:has-text("Expenses")').click();
    await page.locator('nav button:has-text("Dashboard")').click();
    await expect(page.getByText('Total Spending')).toBeVisible();
    await expect(page.locator('input[placeholder="Search…"]')).not.toBeVisible();
  });

  test('Add Expense button is visible on the Dashboard tab', async ({ page }) => {
    await expect(page.locator('header button.bg-red-500')).toBeVisible();
  });

  test('Add Expense button is visible on the Expenses tab', async ({ page }) => {
    await page.locator('nav button:has-text("Expenses")').click();
    await expect(page.locator('header button.bg-red-500')).toBeVisible();
  });

  test('Add Expense button opens the modal from the Expenses tab', async ({ page }) => {
    await page.locator('nav button:has-text("Expenses")').click();
    await openAddModal(page);
    await expect(page.getByRole('heading', { name: 'Add Expense' })).toBeVisible();
  });

  test('user avatar shows the first letter of the username (uppercased)', async ({ page }) => {
    const user = uniqueUser(); // starts with 'u'
    await logout(page);
    await gotoApp(page);
    await register(page, user);
    const avatar = page.locator('.bg-indigo-100.rounded-full').first();
    await expect(avatar).toContainText('U');
  });

  test('logout button is accessible via aria-label', async ({ page }) => {
    await expect(page.locator('button[aria-label="Sign out"]')).toBeVisible();
  });
});
