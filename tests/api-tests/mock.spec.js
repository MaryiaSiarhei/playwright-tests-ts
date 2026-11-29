import { test, expect } from '@playwright/test';

test('Mock test', async ({page}) => {
    await page.route('https://demo.playwright.dev/api-mocking/api/v1/fruits', async (route) => {
        const fruits = [
            {
                name: "Apricot",
                id: 1
            },
            {
                name: "Coconut",
                id: 2
            },
            {
                name: "Tangerine",
                id: 3
            }
        ]
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            json: fruits
        })
    })
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('Apricot')).toBeVisible();
    await expect(page.getByText('Coconut')).toBeVisible();
    await expect(page.getByText('Tangerine')).toBeVisible();
})