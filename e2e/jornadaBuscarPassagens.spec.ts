import test from "@playwright/test";
import PaginaPrincipal from "./page-objects/paginaPrincipal";

test.describe('Buscar Passagens', () => {
    test('Deve buscar passagem - somente ida', async ({ page }) => {
        const paginaPrincipal = new PaginaPrincipal(page);

        await paginaPrincipal.visitar();
        await paginaPrincipal.definirSomenteIda();

        await paginaPrincipal.abrirModalPassageiros();
        await paginaPrincipal.definirPassageirosAdultos(3);
        await paginaPrincipal.definirPassageirosCriancas(1);
        await paginaPrincipal.definirPassageirosBebes(1);
        await paginaPrincipal.fecharModalPassageiros();

        await paginaPrincipal.definirOrigemDestino('minas gerais', 'rio de janeiro');

        await paginaPrincipal.definirOrigemDestino('minas gerais', 'rio de janeiro');
        await paginaPrincipal.definirData(new Date());
        await paginaPrincipal.buscarPassagens();
    
        await paginaPrincipal.estaMostrandoPassagem('Somente ida', 'Minas Gerais', 'Rio de Janeiro');
        
    });
});