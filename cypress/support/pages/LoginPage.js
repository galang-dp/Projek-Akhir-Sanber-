class LoginPage {
  // Identifikasi Elemen
  usernameInput = 'input[name="username"]'
  passwordInput = 'input[name="password"]'
  loginButton = 'button[type="submit"]'
  errorMessage = '.oxd-alert-content-text'
  requiredMessage = '.oxd-input-field-error-message'

  // Intercept
  interceptHalamanLogin() {
    cy.intercept('GET', '**/auth/login').as('halamanLogin')
  }

  interceptProsesLogin() {
    cy.intercept('POST', '**/auth/validate').as('prosesLogin')
  }

  interceptLupaPassword() {
    cy.intercept('GET', '**/auth/requestPasswordResetCode').as('lupaPassword')
  }

  // Metode Aksi
  bukaHalamanLogin() {
    cy.visit('/web/index.php/auth/login')
  }

  isiUsername(username) {
    cy.get(this.usernameInput).type(username)
  }

  isiPassword(password) {
    cy.get(this.passwordInput).type(password)
  }

  isiPasswordDanEnter(password) {
    cy.get(this.passwordInput).type(`${password}{enter}`)
  }

  klikTombolLogin() {
    cy.get(this.loginButton).click()
  }

  klikLupaPassword() {
    cy.contains('Forgot your password?').click()
  }

  // Validasi (Assertion)
  cekTampilanAwalLogin() {
    cy.wait('@halamanLogin').its('response.statusCode').should('eq', 200)
    cy.contains('Login').should('be.visible')
    cy.get(this.usernameInput).should('be.visible')
    cy.get(this.passwordInput).should('be.visible')
    cy.get(this.loginButton).should('be.visible')
    cy.contains('Forgot your password?').should('be.visible')
  }

  cekBerhasilMasukDashboard() {
    cy.wait('@prosesLogin').its('response.statusCode').should('eq', 302)
    cy.url().should('include', 'dashboard')
  }

  cekPesanInvalidCredentials() {
    cy.wait('@prosesLogin').its('response.statusCode').should('eq', 302)
    cy.contains('Invalid credentials').should('be.visible')
  }

  cekPesanRequiredKosong() {
    cy.get(this.requiredMessage).should('have.length', 2)
    cy.contains('Required').should('be.visible')
  }

  cekPindahKeLupaPassword() {
    cy.wait('@lupaPassword').its('response.statusCode').should('eq', 200)
    cy.url().should('include', 'requestPasswordResetCode')
  }
}

export default new LoginPage()
