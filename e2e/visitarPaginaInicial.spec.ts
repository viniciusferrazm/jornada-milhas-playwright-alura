import test, { expect } from "@playwright/test";

test.describe("Pagina inicial", () => {
    test("Deve visitar a pagina inicial", async ({ page }) => {
        await page.goto("/");
        await expect(page).toHaveTitle("Jornada Milhas");

        // const tituloPassagens = page.getByRole('heading', { name: 'Passagens'});
        // const tituloPromocoes = page.getByRole('heading', { name: 'Promoções'});
        // const tituloDepoimentos = page.getByRole('heading', { name: 'Depoimentos'});

        // await expect(tituloPassagens).toBeVisible();
        // await expect(tituloPromocoes).toBeVisible();
        // await expect(tituloDepoimentos).toBeVisible();

        const tituloPassagens = page.getByTestId('titulo-passagens');
        await expect(tituloPassagens).toBeVisible();

        const tituloPromocoes = page.getByTestId('titulo-promocoes');
        await expect(tituloPromocoes).toBeVisible();

        const tituloDepoimentos = page.getByTestId('titulo-depoimentos');
        await expect(tituloDepoimentos).toBeVisible();
        
    });

});