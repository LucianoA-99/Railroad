import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator; 
    readonly registerLink: Locator; 
    readonly registerNameInput: Locator;
    readonly registerEmailInput: Locator;
    readonly registerPasswordInput: Locator;
    readonly registerButton: Locator;
    readonly passwordMessage: Locator;
    readonly passwordResetCloseButton: Locator;
    readonly errorMessage: Locator;
    readonly resetModal: Locator;
    readonly loginPageRoot: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByTestId('login-input-email');
        this.passwordInput = page.getByTestId('login-input-password');
        this.loginButton = page.getByTestId('login-submit');
        this.forgotPasswordLink = page.getByTestId('login-forgot-password');
        this.registerLink = page.getByTestId('login-go-register');
        this.registerNameInput = page.getByTestId('register-input-nombre');
        this.registerEmailInput = page.getByTestId('register-input-email');
        this.registerPasswordInput = page.getByTestId('register-input-password');
        this.registerButton = page.getByTestId('register-submit');
        this.passwordMessage = page.getByTestId('login-reset-password-value');
        this.passwordResetCloseButton = page.getByTestId('login-reset-close');
        this.errorMessage = page.getByTestId('login-error');
        this.resetModal = page.getByTestId('login-reset-modal');
        this.loginPageRoot = page.getByTestId('login-page');
    }

    async goto() {
        await this.page.goto('/login');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async register(username: string, email: string, password: string){
        await this.registerLink.click();
        await this.registerNameInput.fill(username);
        await this.registerEmailInput.fill(email);
        await this.registerPasswordInput.fill(password);
        await this.registerButton.click();
    }

    async forgotPassword(username: string){
        await this.usernameInput.fill(username);
        await this.forgotPasswordLink.click();
        await expect(this.passwordMessage).toBeVisible();
        const newPassword = await this.passwordMessage.textContent();
        await this.passwordResetCloseButton.click();
        return newPassword;
    }
}