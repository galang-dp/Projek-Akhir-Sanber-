class RecruitmentPage {
  // Identifikasi Elemen
  menuRecruitment = '.oxd-main-menu-item'
  judulHalaman = '.oxd-topbar-header-breadcrumb h6'
  tabMenu = '.oxd-topbar-body-nav-tab-item'
  dropdownInputGroup = '.oxd-input-group'
  dropdownSelect = '.oxd-select-text'
  opsiDropdown = '.oxd-select-dropdown .oxd-select-option'
  tombolSearch = 'button[type="submit"]'
  tombolReset = 'button[type="reset"]'
  tombolSave = 'button[type="submit"]'
  teksJumlahData = '.orangehrm-horizontal-padding .oxd-text--span'
  tabelBody = '.oxd-table-body'
  inputFirstName = 'input[name="firstName"]'
  inputLastName = 'input[name="lastName"]'
  notifikasiToast = '.oxd-toast-content'
  pesanError = '.oxd-input-field-error-message'

  // Intercept
  interceptDataCandidates() {
    cy.intercept('GET', '**/api/v2/recruitment/candidates*').as('dataCandidates')
  }

  interceptSimpanCandidate() {
    cy.intercept('POST', '**/api/v2/recruitment/candidates').as('simpanCandidate')
  }

  interceptDataVacancies() {
    cy.intercept('GET', '**/api/v2/recruitment/vacancies*').as('dataVacancies')
  }

  // Metode Aksi
  bukaMenuRecruitment() {
    cy.contains(this.menuRecruitment, 'Recruitment').click()
  }

  bukaTabVacancies() {
    cy.contains(this.tabMenu, 'Vacancies').click()
  }

  pilihStatus(status) {
    cy.contains(this.dropdownInputGroup, 'Status').find(this.dropdownSelect).click()
    cy.get(this.opsiDropdown).contains(status).click()
  }

  klikSearch() {
    cy.get(this.tombolSearch).click()
  }

  klikReset() {
    cy.get(this.tombolReset).click()
  }

  klikTombolAdd() {
    cy.contains('button', 'Add').click()
  }

  isiFirstName(firstName) {
    cy.get(this.inputFirstName).type(firstName)
  }

  isiLastName(lastName) {
    cy.get(this.inputLastName).type(lastName)
  }

  isiEmail(email) {
    cy.contains(this.dropdownInputGroup, 'Email').find('input').type(email)
  }

  klikSave() {
    cy.get(this.tombolSave).click()
  }

  // Validasi (Assertion)
  cekTampilanAwalCandidates() {
    cy.wait('@dataCandidates').its('response.statusCode').should('eq', 200)
    cy.url().should('include', 'recruitment/viewCandidates')
    cy.get(this.judulHalaman).should('contain.text', 'Recruitment')
    cy.contains(this.tabMenu, 'Candidates').should('be.visible')
    cy.contains('button', 'Add').should('be.visible')
    cy.get(this.tabelBody).should('exist')
  }

  cekHasilFilterCandidates() {
    cy.wait('@dataCandidates').its('response.statusCode').should('eq', 200)
    cy.get(this.teksJumlahData).should('be.visible')
  }

  cekFilterKembaliKosong() {
    cy.wait('@dataCandidates').its('response.statusCode').should('eq', 200)
    cy.contains(this.dropdownInputGroup, 'Status').find(this.dropdownSelect).should('contain.text', '-- Select --')
  }

  cekCandidateBerhasilDisimpan() {
    cy.wait('@simpanCandidate').its('response.statusCode').should('eq', 200)
    cy.get(this.notifikasiToast).should('be.visible').and('contain.text', 'Successfully Saved')
    cy.url().should('include', 'recruitment/addCandidate/')
  }

  cekPesanRequired() {
    cy.get(this.pesanError).should('be.visible').and('contain.text', 'Required')
  }

  cekPesanFormatEmailSalah() {
    cy.get(this.pesanError).should('be.visible').and('contain.text', 'Expected format: admin@example.com')
  }

  cekTampilanVacancies() {
    cy.wait('@dataVacancies').its('response.statusCode').should('eq', 200)
    cy.url().should('include', 'recruitment/viewJobVacancy')
    cy.get(this.teksJumlahData).should('be.visible')
  }
}

export default new RecruitmentPage()
