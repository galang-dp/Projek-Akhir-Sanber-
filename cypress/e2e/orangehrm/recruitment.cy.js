import LoginPage from '../../support/pages/LoginPage'
import RecruitmentPage from '../../support/pages/RecruitmentPage'

beforeEach(() => {
  cy.fixture('loginData').then((loginData) => {
    LoginPage.bukaHalamanLogin()
    LoginPage.isiUsername(loginData.usernameValid)
    LoginPage.isiPassword(loginData.passwordValid)
    LoginPage.klikTombolLogin()
  })
})

describe('TS-01 - Cek tampilan awal menu Recruitment', () => {
  it('TC01 - Buka menu Recruitment dan cek tampilan awal tab Candidates', () => {
    RecruitmentPage.interceptDataCandidates()
    RecruitmentPage.bukaMenuRecruitment()
    RecruitmentPage.cekTampilanAwalCandidates()
  })
})

describe('TS-02 - Filter dan reset pencarian kandidat', () => {
  it('TC02 - Filter kandidat berdasarkan Status', () => {
    cy.fixture('recruitmentData').then((data) => {
      RecruitmentPage.interceptDataCandidates()
      RecruitmentPage.bukaMenuRecruitment()
      cy.wait('@dataCandidates')

      RecruitmentPage.pilihStatus(data.statusCandidate)
      RecruitmentPage.klikSearch()
      RecruitmentPage.cekHasilFilterCandidates()
    })
  })

  it('TC03 - Reset filter pencarian di halaman Candidates', () => {
    cy.fixture('recruitmentData').then((data) => {
      RecruitmentPage.interceptDataCandidates()
      RecruitmentPage.bukaMenuRecruitment()
      cy.wait('@dataCandidates')

      RecruitmentPage.pilihStatus(data.statusCandidate)
      RecruitmentPage.klikReset()
      RecruitmentPage.cekFilterKembaliKosong()
    })
  })
})

describe('TS-03 - Tambah data kandidat baru', () => {
  it('TC04 - Tambah kandidat baru dengan data yang benar', () => {
    cy.fixture('recruitmentData').then((data) => {
      RecruitmentPage.interceptDataCandidates()
      RecruitmentPage.interceptSimpanCandidate()
      RecruitmentPage.bukaMenuRecruitment()
      cy.wait('@dataCandidates')

      RecruitmentPage.klikTombolAdd()
      RecruitmentPage.isiFirstName(data.firstName)
      RecruitmentPage.isiLastName(data.lastName)
      RecruitmentPage.isiEmail(data.emailValid)
      RecruitmentPage.klikSave()
      RecruitmentPage.cekCandidateBerhasilDisimpan()
    })
  })

  it('TC05 - Gagal tambah kandidat karena kolom wajib masih kosong', () => {
    RecruitmentPage.interceptDataCandidates()
    RecruitmentPage.bukaMenuRecruitment()
    cy.wait('@dataCandidates')

    RecruitmentPage.klikTombolAdd()
    RecruitmentPage.klikSave()
    RecruitmentPage.cekPesanRequired()
  })

  it('TC06 - Gagal tambah kandidat karena format Email salah', () => {
    cy.fixture('recruitmentData').then((data) => {
      RecruitmentPage.interceptDataCandidates()
      RecruitmentPage.bukaMenuRecruitment()
      cy.wait('@dataCandidates')

      RecruitmentPage.klikTombolAdd()
      RecruitmentPage.isiFirstName(data.firstName)
      RecruitmentPage.isiLastName(data.lastName)
      RecruitmentPage.isiEmail(data.emailSalah)
      RecruitmentPage.klikSave()
      RecruitmentPage.cekPesanFormatEmailSalah()
    })
  })
})

describe('TS-04 - Cek dan validasi di tab Vacancies', () => {
  it('TC07 - Pindah ke tab Vacancies dan filter lowongan berdasarkan Status', () => {
    cy.fixture('recruitmentData').then((data) => {
      RecruitmentPage.interceptDataCandidates()
      RecruitmentPage.interceptDataVacancies()
      RecruitmentPage.bukaMenuRecruitment()
      cy.wait('@dataCandidates')

      RecruitmentPage.bukaTabVacancies()
      cy.wait('@dataVacancies')

      RecruitmentPage.pilihStatus(data.statusVacancy)
      RecruitmentPage.klikSearch()
      RecruitmentPage.cekTampilanVacancies()
    })
  })

  it('TC08 - Gagal tambah Vacancy baru karena kolom wajib masih kosong', () => {
    RecruitmentPage.interceptDataCandidates()
    RecruitmentPage.interceptDataVacancies()
    RecruitmentPage.bukaMenuRecruitment()
    cy.wait('@dataCandidates')

    RecruitmentPage.bukaTabVacancies()
    cy.wait('@dataVacancies')

    RecruitmentPage.klikTombolAdd()
    RecruitmentPage.klikSave()
    RecruitmentPage.cekPesanRequired()
  })
})
