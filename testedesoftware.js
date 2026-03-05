const { Builder, Browser, By, Key } = require('selenium-webdriver');

async function testeSoftware() {

    let driver = await new Builder().forBrowser(Browser.CHROME).build();

    try {

        // abrir dashboard
        await driver.get("http://localhost:8100/dashboard");

        // esperar a página carregar
        await driver.sleep(5000);

        // encontrar campo de data
        let campoData = await driver.findElement(By.css("input"));

        // clicar no campo
        await campoData.click();

        // apagar data atual
        await campoData.sendKeys(Key.CONTROL, "a");
        await campoData.sendKeys(Key.BACK_SPACE);

        // digitar nova data
        await campoData.sendKeys("11/10/2025");
        await campoData.sendKeys(Key.RETURN);

        console.log("Data alterada para 11/10/2025");

        // esperar dados carregarem
        await driver.sleep(8000);

    } catch (erro) {

        console.log("Erro:", erro);

    } finally {

        await driver.quit();

    }
}

testeSoftware();