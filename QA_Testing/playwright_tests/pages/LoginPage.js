class LoginPage {
    constructor(page) {
        this.page = page;
        // 把找元素的动作封装在这里
        this.usernameInput = page.locator('input[type="text"]');
        this.passwordInput = page.locator('input[type="password"]');
        this.submitButton = page.locator('button[type="submit"]');
    }

    // 封装“打开网页”的动作
    async goto() {
        await this.page.goto('http://localhost:3000/login');
    }

    // 封装“输入账号密码并点击”的动作
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
}

// 把这个类导出，让别的文件能用
module.exports = { LoginPage };