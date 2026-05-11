# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home-expense-tracker.spec.js >> Add Expense — Form Validation >> shows error when amount is negative
- Location: tests\home-expense-tracker.spec.js:399:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Enter a valid amount > 0')
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for getByText('Enter a valid amount > 0')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e6]:
      - generic [ref=e7]:
        - generic [ref=e8]: $
        - generic [ref=e9]: ExpenseTracker
      - navigation [ref=e10]:
        - button "📊 Dashboard" [ref=e11] [cursor=pointer]:
          - generic [ref=e12]: 📊
          - generic [ref=e13]: Dashboard
        - button "📋 Expenses" [ref=e14] [cursor=pointer]:
          - generic [ref=e15]: 📋
          - generic [ref=e16]: Expenses
      - generic [ref=e17]:
        - button "+ Add Expense" [ref=e18] [cursor=pointer]:
          - generic [ref=e19]: +
          - generic [ref=e20]: Add Expense
        - generic [ref=e21]:
          - generic [ref=e22]: U
          - generic [ref=e23]: u17777141615405zf
          - button "Sign out" [ref=e24] [cursor=pointer]: ⏻
    - generic [ref=e26]:
      - generic [ref=e27]: 📅
      - generic [ref=e28]: Saturday, May 2, 2026
  - main [ref=e29]:
    - generic [ref=e30]:
      - generic [ref=e31]:
        - generic [ref=e33]:
          - button "‹" [ref=e34] [cursor=pointer]
          - generic [ref=e35]: May 2026
          - button "›" [ref=e36] [cursor=pointer]
        - paragraph [ref=e37]: 17 transactions
      - generic [ref=e38]:
        - generic [ref=e39]:
          - generic [ref=e40]: 💰
          - generic [ref=e41]:
            - paragraph [ref=e42]: Total Spending
            - paragraph [ref=e43]: ₹2,854
            - paragraph [ref=e44]: ▲ 17% vs last month
        - generic [ref=e45]:
          - generic [ref=e46]: 📅
          - generic [ref=e47]:
            - paragraph [ref=e48]: Daily Average
            - paragraph [ref=e49]: ₹1,427
            - paragraph [ref=e50]: Over 2 days
        - generic [ref=e51]:
          - generic [ref=e52]: 🧾
          - generic [ref=e53]:
            - paragraph [ref=e54]: Transactions
            - paragraph [ref=e55]: "17"
            - paragraph [ref=e56]: Avg ₹168 each
        - generic [ref=e57]:
          - generic [ref=e58]: 🏷️
          - generic [ref=e59]:
            - paragraph [ref=e60]: Top Category
            - paragraph [ref=e61]: Housing
            - paragraph [ref=e62]: ₹1,450 · 51%
      - generic [ref=e63]:
        - generic [ref=e64]:
          - heading "Spending by Category — May 2026" [level=3] [ref=e66]
          - paragraph [ref=e69]: Double-click a slice to see its monthly trend
          - generic [ref=e70]:
            - generic [ref=e71]:
              - generic [ref=e73]: Housing
              - generic [ref=e76]: ₹1,450
            - generic [ref=e77]:
              - generic [ref=e79]: Education
              - generic [ref=e82]: ₹340
            - generic [ref=e83]:
              - generic [ref=e85]: Food & Dining
              - generic [ref=e88]: ₹320
            - generic [ref=e89]:
              - generic [ref=e91]: Healthcare
              - generic [ref=e94]: ₹238
            - generic [ref=e95]:
              - generic [ref=e97]: Utilities
              - generic [ref=e100]: ₹127
            - generic [ref=e101]:
              - generic [ref=e103]: Entertainment
              - generic [ref=e106]: ₹120
            - generic [ref=e107]:
              - generic [ref=e109]: Shopping
              - generic [ref=e112]: ₹119
            - generic [ref=e113]:
              - generic [ref=e115]: Transportation
              - generic [ref=e118]: ₹80
        - generic [ref=e119]:
          - heading "Monthly Totals — Last 6 Months" [level=3] [ref=e121]
          - paragraph [ref=e124]: Click a bar to filter charts · Double-click to view its expenses
      - heading "Daily Spending — May 2026" [level=3] [ref=e127]
      - generic [ref=e130]:
        - heading "💡 Smart Insights" [level=3] [ref=e132]
        - generic [ref=e133]:
          - generic [ref=e134]:
            - generic [ref=e135]:
              - generic [ref=e136]: ↑
              - paragraph [ref=e137]: Spending increased
            - paragraph [ref=e138]: Total is 17% higher than last month (₹2,854 vs ₹2,442).
          - generic [ref=e139]:
            - generic [ref=e140]:
              - generic [ref=e141]: –
              - paragraph [ref=e142]: "Top: Housing"
            - paragraph [ref=e143]: Housing is 51% of spending (₹1,450).
          - generic [ref=e144]:
            - generic [ref=e145]:
              - generic [ref=e146]: –
              - paragraph [ref=e147]: Daily average
            - paragraph [ref=e148]: Averaging ₹1,427/day so far.
          - generic [ref=e149]:
            - generic [ref=e150]:
              - generic [ref=e151]: ↑
              - paragraph [ref=e152]: Food & Dining up 28%
            - paragraph [ref=e153]: Food & Dining rose by 28% vs last month.
          - generic [ref=e154]:
            - generic [ref=e155]:
              - generic [ref=e156]: ↑
              - paragraph [ref=e157]: Personal Care up 28%
            - paragraph [ref=e158]: Personal Care rose by 28% vs last month.
          - generic [ref=e159]:
            - generic [ref=e160]:
              - generic [ref=e161]: –
              - paragraph [ref=e162]: Discretionary spending
            - paragraph [ref=e163]: Non-essentials are 10% of total (₹299).
  - generic [ref=e165]:
    - generic [ref=e166]:
      - generic [ref=e167]:
        - heading "Add Expense" [level=2] [ref=e168]
        - paragraph [ref=e169]: Amount, description and date are required
      - button "✕" [ref=e170] [cursor=pointer]
    - generic [ref=e171]:
      - generic [ref=e172]:
        - generic [ref=e173]: Amount (₹)
        - spinbutton [active] [ref=e174]: "-50"
      - generic [ref=e175]:
        - generic [ref=e176]: Description
        - textbox "e.g. Weekly groceries" [ref=e177]: Test
      - generic [ref=e178]:
        - generic [ref=e179]:
          - generic [ref=e180]: Category
          - combobox [ref=e181]:
            - option "Housing"
            - option "Food & Dining" [selected]
            - option "Transportation"
            - option "Entertainment"
            - option "Utilities"
            - option "Healthcare"
            - option "Shopping"
            - option "Education"
            - option "Personal Care"
            - option "Other"
        - generic [ref=e182]:
          - generic [ref=e183]: Payment
          - combobox [ref=e184]:
            - option "Cash"
            - option "Credit Card" [selected]
            - option "Debit Card"
            - option "Bank Transfer"
            - option "UPI"
            - option "Other"
      - generic [ref=e185]:
        - generic [ref=e186]: Event (optional)
        - textbox "e.g. Diwali, Birthday Party, Vacation…" [ref=e187]
      - generic [ref=e188]:
        - generic [ref=e189]: Date
        - textbox [ref=e190]: 2026-05-02
      - generic [ref=e191]:
        - button "Cancel" [ref=e192] [cursor=pointer]
        - button "Add Expense" [ref=e193] [cursor=pointer]
```

# Test source

```ts
  303 |     await page.locator('button:has-text("‹")').click();
  304 |     await expect(page.getByText(prevName).first()).toBeVisible();
  305 |   });
  306 | 
  307 |   test('shows "This Month" button when viewing a past month', async ({ page }) => {
  308 |     await page.locator('button:has-text("‹")').click();
  309 |     await expect(page.getByRole('button', { name: 'This Month' })).toBeVisible();
  310 |   });
  311 | 
  312 |   test('"This Month" button returns to current month', async ({ page }) => {
  313 |     const monthName = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  314 |     await page.locator('button:has-text("‹")').click();
  315 |     await page.getByRole('button', { name: 'This Month' }).click();
  316 |     await expect(page.getByText(monthName).first()).toBeVisible();
  317 |     await expect(page.getByRole('button', { name: 'This Month' })).not.toBeVisible();
  318 |   });
  319 | 
  320 |   test('forward navigation does not go past current month', async ({ page }) => {
  321 |     const monthName = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  322 |     await page.locator('button:has-text("›")').click();
  323 |     // Should still show current month
  324 |     await expect(page.getByText(monthName).first()).toBeVisible();
  325 |     await expect(page.getByRole('button', { name: 'This Month' })).not.toBeVisible();
  326 |   });
  327 | });
  328 | 
  329 | test.describe('Dashboard — Charts & Insights', () => {
  330 |   test.beforeEach(async ({ page }) => {
  331 |     await setupUser(page);
  332 |   });
  333 | 
  334 |   test('shows the spending by category donut chart section', async ({ page }) => {
  335 |     const curMonthLabel = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  336 |     await expect(page.getByText(`Spending by Category — ${curMonthLabel}`)).toBeVisible();
  337 |     await expect(page.locator('canvas').first()).toBeVisible();
  338 |   });
  339 | 
  340 |   test('shows the monthly totals bar chart', async ({ page }) => {
  341 |     await expect(page.getByText('Monthly Totals — Last 6 Months')).toBeVisible();
  342 |   });
  343 | 
  344 |   test('shows the daily spending area chart', async ({ page }) => {
  345 |     const curMonthLabel = _now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  346 |     await expect(page.getByText(`Daily Spending — ${curMonthLabel}`)).toBeVisible();
  347 |   });
  348 | 
  349 |   test('shows category breakdown list under the donut chart', async ({ page }) => {
  350 |     // Sample data always includes Housing (rent), so it appears in the list
  351 |     await expect(page.getByText('Housing').first()).toBeVisible();
  352 |   });
  353 | 
  354 |   test('shows the Smart Insights panel', async ({ page }) => {
  355 |     await expect(page.getByText('💡 Smart Insights')).toBeVisible();
  356 |     // Sample data has 6 months of data, so insights should be generated
  357 |     await expect(page.locator('[class*="border-l-4"]').first()).toBeVisible();
  358 |   });
  359 | 
  360 |   test('shows daily average insight', async ({ page }) => {
  361 |     await expect(page.getByText('Daily average')).toBeVisible();
  362 |   });
  363 | });
  364 | 
  365 | // ═════════════════════════════════════════════════════════════════════════════
  366 | // ADD EXPENSE FORM
  367 | // ═════════════════════════════════════════════════════════════════════════════
  368 | 
  369 | test.describe('Add Expense — Form Validation', () => {
  370 |   test.beforeEach(async ({ page }) => {
  371 |     await setupUser(page);
  372 |     await openAddModal(page);
  373 |   });
  374 | 
  375 |   test('form shows required fields and correct title', async ({ page }) => {
  376 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).toBeVisible();
  377 |     await expect(page.locator('.fixed.inset-0 input[type="number"]')).toBeVisible();
  378 |     await expect(page.locator('.fixed.inset-0 input[placeholder="e.g. Weekly groceries"]')).toBeVisible();
  379 |     await expect(page.locator('.fixed.inset-0 input[type="date"]')).toBeVisible();
  380 |   });
  381 | 
  382 |   test('form defaults the date to today', async ({ page }) => {
  383 |     const dateField = page.locator('.fixed.inset-0 input[type="date"]');
  384 |     await expect(dateField).toHaveValue(TODAY);
  385 |   });
  386 | 
  387 |   test('shows error when amount is empty', async ({ page }) => {
  388 |     await fillExpenseForm(page, { description: 'Test', date: TODAY });
  389 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  390 |     await expect(page.getByText('Enter a valid amount > 0')).toBeVisible();
  391 |   });
  392 | 
  393 |   test('shows error when amount is zero', async ({ page }) => {
  394 |     await fillExpenseForm(page, { amount: 0, description: 'Test', date: TODAY });
  395 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  396 |     await expect(page.getByText('Enter a valid amount > 0')).toBeVisible();
  397 |   });
  398 | 
  399 |   test('shows error when amount is negative', async ({ page }) => {
  400 |     await page.locator('.fixed.inset-0 input[type="number"]').fill('-50');
  401 |     await fillExpenseForm(page, { description: 'Test', date: TODAY });
  402 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
> 403 |     await expect(page.getByText('Enter a valid amount > 0')).toBeVisible();
      |                                                              ^ Error: expect(locator).toBeVisible() failed
  404 |   });
  405 | 
  406 |   test('shows error when description is empty', async ({ page }) => {
  407 |     await fillExpenseForm(page, { amount: 100, date: TODAY });
  408 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  409 |     await expect(page.getByText('Description is required')).toBeVisible();
  410 |   });
  411 | 
  412 |   test('shows error when date is in the future', async ({ page }) => {
  413 |     await fillExpenseForm(page, { amount: 100, description: 'Test', date: FUTURE_DATE });
  414 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  415 |     await expect(page.getByText('Date cannot be in the future')).toBeVisible();
  416 |   });
  417 | 
  418 |   test('shows multiple validation errors at once', async ({ page }) => {
  419 |     // Submit completely empty form
  420 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  421 |     await expect(page.getByText('Enter a valid amount > 0')).toBeVisible();
  422 |     await expect(page.getByText('Description is required')).toBeVisible();
  423 |   });
  424 | });
  425 | 
  426 | test.describe('Add Expense — Successful Submission', () => {
  427 |   test.beforeEach(async ({ page }) => {
  428 |     await setupUser(page);
  429 |   });
  430 | 
  431 |   test('adds expense with required fields only (defaults applied)', async ({ page }) => {
  432 |     await openAddModal(page);
  433 |     await fillExpenseForm(page, { amount: 250, description: 'Playwright Default Test', date: TODAY });
  434 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  435 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  436 |     // Verify on Expenses tab
  437 |     await page.locator('nav button:has-text("Expenses")').click();
  438 |     await expect(page.getByText('Playwright Default Test')).toBeVisible();
  439 |   });
  440 | 
  441 |   test('adds expense with all fields filled', async ({ page }) => {
  442 |     await openAddModal(page);
  443 |     await fillExpenseForm(page, {
  444 |       amount: 149.99,
  445 |       description: 'Full Form Test Expense',
  446 |       category: 'Entertainment',
  447 |       payment: 'UPI',
  448 |       event: 'Birthday Party',
  449 |       date: TODAY,
  450 |     });
  451 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  452 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  453 |     await page.locator('nav button:has-text("Expenses")').click();
  454 |     await expect(page.getByText('Full Form Test Expense')).toBeVisible();
  455 |     await expect(page.getByText('Birthday Party')).toBeVisible();
  456 |   });
  457 | 
  458 |   test('new expense increments the transaction count on the dashboard', async ({ page }) => {
  459 |     const txCard = page.locator('div').filter({ hasText: 'Transactions' }).locator('p.text-2xl');
  460 |     const before = Number((await txCard.first().textContent())?.trim());
  461 |     await openAddModal(page);
  462 |     await fillExpenseForm(page, { amount: 10, description: 'Counter Test', date: TODAY });
  463 |     await page.locator('.fixed.inset-0 button[type="submit"]').click();
  464 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  465 |     const after = Number((await txCard.first().textContent())?.trim());
  466 |     expect(after).toBe(before + 1);
  467 |   });
  468 | });
  469 | 
  470 | test.describe('Add Expense — Modal Dismiss', () => {
  471 |   test.beforeEach(async ({ page }) => {
  472 |     await setupUser(page);
  473 |     await openAddModal(page);
  474 |   });
  475 | 
  476 |   test('closes modal via the Cancel button', async ({ page }) => {
  477 |     await page.getByRole('button', { name: 'Cancel' }).click();
  478 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  479 |   });
  480 | 
  481 |   test('closes modal via the X button', async ({ page }) => {
  482 |     await page.locator('button:has-text("✕")').click();
  483 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  484 |   });
  485 | 
  486 |   test('closes modal via backdrop click', async ({ page }) => {
  487 |     // Click the top-left corner of the overlay (outside the centered white card)
  488 |     await page.locator('.fixed.inset-0').click({ position: { x: 10, y: 10 } });
  489 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).not.toBeVisible();
  490 |   });
  491 | 
  492 |   test('does not close modal when clicking inside the form', async ({ page }) => {
  493 |     // Click on the form title area — should keep modal open
  494 |     await page.getByRole('heading', { name: 'Add Expense' }).click();
  495 |     await expect(page.getByRole('heading', { name: 'Add Expense' })).toBeVisible();
  496 |   });
  497 | });
  498 | 
  499 | // ═════════════════════════════════════════════════════════════════════════════
  500 | // EXPENSES LIST PAGE
  501 | // ═════════════════════════════════════════════════════════════════════════════
  502 | 
  503 | test.describe('Expenses List — Display', () => {
```