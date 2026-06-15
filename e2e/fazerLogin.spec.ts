import test from "@playwright/test";
import PaginaLogin from "./page-objects/PaginaLogin";

test.describe("Pagina de Login", () => {
    test("Deve conseguir fazer login com email e senha válidos", async ({ page }) => {
        const paginaLogin = new PaginaLogin(page);

        await paginaLogin.visitar();
        await paginaLogin.fazerLogin('vinicius_qa@test.com', '123456');
        await paginaLogin.loginFeitoComSucesso();
    });

    test('Nao deve conseguir fazer login com email invalido', async ({ page }) => {
        const paginaLogin = new PaginaLogin(page);


        await paginaLogin.visitar();
        await paginaLogin.fazerLogin('invalido_qa@test.com', '123456');
        await paginaLogin.estaMostrandoMensagemDeErro('Você não está autorizado a acessar este recurso');
    });
});