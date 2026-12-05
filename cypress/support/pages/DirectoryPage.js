class DirectoryPage {
  // Identifikasi Elemen
  menuDirectory = '.oxd-main-menu-item'
  judulHalaman = '.oxd-topbar-header-breadcrumb h6'
  inputEmployeeName = 'input[placeholder="Type for hints..."]'
  opsiAutocomplete = '.oxd-autocomplete-dropdown .oxd-autocomplete-option'
  dropdownInputGroup = '.oxd-input-group'
  dropdownSelect = '.oxd-select-text'
  opsiDropdown = '.oxd-select-dropdown .oxd-select-option'
  tombolSearch = 'button[type="submit"]'
  tombolReset = 'button[type="reset"]'
  kartuKaryawan = '.orangehrm-directory-card'
  panelDetailKaryawan = '.orangehrm-corporate-directory-sidebar'
  pesanError = '.oxd-input-field-error-message'
  teksJumlahData = '.orangehrm-horizontal-padding .oxd-text--span'

  // Intercept
  interceptDataDirectory() {
    cy.intercept('GET', '**/api/v2/directory/employees*').as('dataDirectory')
  }

  // Metode Aksi
  bukaMenuDirectory() {
    cy.contains(this.menuDirectory, 'Directory').click()
  }

  ketikDanPilihNama(nama) {
    cy.get(this.inputEmployeeName).type(nama)
    cy.get(this.opsiAutocomplete).contains(nama).click()
    cy.intercept('GET', '**/api/v2/directory/employees*').as('hasilCariDirectory')
  }

  ketikNamaSaja(nama) {
    cy.get(this.inputEmployeeName).type(nama)
  }

  pilihJobTitle(jobTitle) {
    cy.contains(this.dropdownInputGroup, 'Job Title').find(this.dropdownSelect).click()
    cy.get(this.opsiDropdown).contains(jobTitle).click()
  }

  pilihLocation(location) {
    cy.contains(this.dropdownInputGroup, 'Location').find(this.dropdownSelect).click()
    cy.get(this.opsiDropdown).contains(location).click()
  }

  klikSearch() {
    cy.get(this.tombolSearch).click()
  }

  klikReset() {
    cy.get(this.tombolReset).click()
  }

  klikKartuPertama() {
    cy.get(this.kartuKaryawan).first().click()
  }

  // Validasi (Assertion)
  cekTampilanAwalDirectory() {
    cy.wait('@dataDirectory').its('response.statusCode').should('eq', 200)
    cy.url().should('include', 'directory/viewDirectory')
    cy.get(this.judulHalaman).should('contain.text', 'Directory')
    cy.get(this.inputEmployeeName).should('be.visible')
    cy.get(this.kartuKaryawan).should('be.visible')
  }

  cekHasilCariNama(nama) {
    cy.wait('@hasilCariDirectory').its('response.statusCode').should('eq', 200)
    cy.get(this.kartuKaryawan).first().should('contain.text', nama)
  }

  cekHasilCariFilter() {
    cy.wait('@dataDirectory').its('response.statusCode').should('eq', 200)
    cy.get(this.teksJumlahData).should('be.visible')
  }

  cekPesanInvalidNama() {
    cy.get(this.pesanError).should('be.visible').and('contain.text', 'Invalid')
  }

  cekDataKosong() {
    cy.wait('@dataDirectory').its('response.statusCode').should('eq', 200)
    cy.get(this.teksJumlahData).should('contain.text', 'No Records Found')
  }

  cekFilterKembaliKosong() {
    cy.wait('@dataDirectory').its('response.statusCode').should('eq', 200)
    cy.get(this.inputEmployeeName).should('have.value', '')
    cy.contains(this.dropdownInputGroup, 'Job Title').find(this.dropdownSelect).should('contain.text', '-- Select --')
    cy.contains(this.dropdownInputGroup, 'Location').find(this.dropdownSelect).should('contain.text', '-- Select --')
    cy.get(this.kartuKaryawan).should('be.visible')
  }

  cekDetailKaryawanTampil() {
    cy.get(this.panelDetailKaryawan).should('be.visible')
  }
}

export default new DirectoryPage()
