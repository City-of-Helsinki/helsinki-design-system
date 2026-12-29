import { test, expect, Page, TestInfo } from '@playwright/test';
import { gotoStorybookUrlByName, createScreenshotFileName, scanAccessibility } from '../../../utils/playwright.util';

const componentName = 'header';
const storybook = 'react';

test.describe(`Testing ${storybook} Header navigation dropdowns`, () => {
  // Small screens have the mobile menu instead of dropdowns
  test.skip(({ hasTouch }) => hasTouch, 'Dropdowns are shown only on large screens');

  const getNavigation = (page: Page) => page.locator('header nav').first();
  // Only visible buttons have a role, so buttons of closed dropdowns are not included
  const getDropdownButton = (page: Page, label: string) =>
    getNavigation(page)
      .locator('span', { has: page.getByRole('link', { name: label, exact: true }) })
      .last()
      .getByRole('button')
      .first();
  const getLink = (page: Page, label: string) => getNavigation(page).getByText(label, { exact: true });

  const takeScreenshot = async (page: Page, testInfo: TestInfo) => {
    // Hovered elements have different styles
    await page.mouse.move(0, 700);
    // Wait for the chevron and the hover transitions
    await page.waitForTimeout(300);
    await expect(page).toHaveScreenshot(createScreenshotFileName(testInfo, false), { fullPage: true });
    await scanAccessibility(page, page.locator('header').first());
  };

  test('Navigation third level open', async ({ page }, testInfo) => {
    await gotoStorybookUrlByName(page, 'With Full Features', componentName, storybook);
    await getDropdownButton(page, 'Kasvatus ja koulutus').press('Enter');
    await getDropdownButton(page, 'Koulutus').press('Enter');
    await expect(getLink(page, 'Lukiokoulutus')).toBeVisible();
    await takeScreenshot(page, testInfo);
  });

  test('Navigation current page shown when opened', async ({ page }, testInfo) => {
    await gotoStorybookUrlByName(page, 'With Full Features', componentName, storybook);
    await getDropdownButton(page, 'Kasvatus ja koulutus').click();
    await getDropdownButton(page, 'Koulutus').click();
    await getLink(page, 'Lukiokoulutus').click();
    await getDropdownButton(page, 'Kasvatus ja koulutus').click();
    await expect(getLink(page, 'Lukiokoulutus')).toBeHidden();
    await getDropdownButton(page, 'Kasvatus ja koulutus').click();
    await expect(getLink(page, 'Lukiokoulutus')).toBeVisible();
    await takeScreenshot(page, testInfo);
  });

  test('Navigation third level open with custom theme', async ({ page }, testInfo) => {
    await gotoStorybookUrlByName(page, 'With Full Features Custom Theme', componentName, storybook);
    await getDropdownButton(page, 'Kasvatus ja koulutus').press('Enter');
    await getDropdownButton(page, 'Koulutus').press('Enter');
    await expect(getLink(page, 'Lukiokoulutus')).toBeVisible();
    await takeScreenshot(page, testInfo);
  });

  test('Navigation item can be clicked when a nested dropdown is open above it', async ({ page }) => {
    await gotoStorybookUrlByName(page, 'With Full Features', componentName, storybook);
    await getDropdownButton(page, 'Yritykset ja työ').click();
    await getDropdownButton(page, 'Työnantajat').click();
    await expect(getLink(page, 'Yrittäjät')).toBeVisible();
    await getDropdownButton(page, 'Työnhakijat').click();
    await expect(getLink(page, 'Avoimet työpaikat')).toBeVisible();
    await expect(getLink(page, 'Yrittäjät')).toBeHidden();
  });

  test('Navigation dropdown stays inside the window at the right edge', async ({ page }) => {
    await gotoStorybookUrlByName(page, 'With Full Features', componentName, storybook);
    // The links of the story are not wide enough to reach the right edge
    await page.addStyleTag({ content: 'header nav > ul { justify-content: flex-end; }' });
    await getDropdownButton(page, 'Yritykset ja työ').click();
    await getDropdownButton(page, 'Työnantajat').click();
    await expect(getLink(page, 'Yrittäjät')).toBeVisible();

    const button = await getDropdownButton(page, 'Yritykset ja työ').boundingBox();
    const dropdown = await getNavigation(page).locator('li > span ul:visible').first().boundingBox();
    const dropdownRight = dropdown.x + dropdown.width;
    // Aligned with the right edge of the main link's button
    expect(Math.abs(dropdownRight - (button.x + button.width))).toBeLessThanOrEqual(1);
    expect(dropdownRight).toBeLessThanOrEqual(page.viewportSize().width);
  });

  test('Navigation third level is readable with dark buttons in a custom theme', async ({ page }) => {
    await gotoStorybookUrlByName(page, 'With Full Features', componentName, storybook);
    await page.addStyleTag({
      content: `header {
        --nav-button-background-color: var(--color-black-80) !important;
        --nav-drop-down-icon-color: var(--color-white) !important;
      }`,
    });
    await getDropdownButton(page, 'Yritykset ja työ').click();
    await getDropdownButton(page, 'Työnantajat').click();
    await expect(getLink(page, 'Yrittäjät')).toBeVisible();
    // Includes the color contrast. Axe does not report text that has exactly the same color as its background,
    // so the button color above differs a little from the link color.
    await scanAccessibility(page, page.locator('header').first());
  });

  test('Navigation third level long word stays inside the dropdown', async ({ page }) => {
    await gotoStorybookUrlByName(page, 'With Full Features', componentName, storybook);
    await getDropdownButton(page, 'Yritykset ja työ').click();
    const dropdown = getNavigation(page).locator('li > span ul:visible').first();
    const link = getLink(page, 'Yrittäjät');
    await link.evaluate((element) => {
      element.textContent = 'Lentokonesuihkuturbiinimoottoriapumekaanikkoaliupseerioppilas';
    });
    await getDropdownButton(page, 'Työnantajat').click();
    await expect(getLink(page, 'Yritykset')).toBeVisible();
    const linkBox = await getNavigation(page).getByText('Lentokonesuihkuturbiini').boundingBox();
    const dropdownBox = await dropdown.boundingBox();
    expect(linkBox.x + linkBox.width).toBeLessThanOrEqual(dropdownBox.x + dropdownBox.width);
  });
});
