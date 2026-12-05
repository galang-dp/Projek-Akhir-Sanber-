import LoginPage from '../../support/pages/LoginPage'
import DirectoryPage from '../../support/pages/DirectoryPage'

beforeEach(() => {
  cy.fixture('loginData').then((loginData) => {
    LoginPage.bukaHalamanLogin()
    LoginPage.isiUsername(loginData.usernameValid)
    LoginPage.isiPassword(loginData.passwordValid)
    LoginPage.klikTombolLogin()
  })
})

describe('TS-01 - Cek tampilan awal menu Directory', () => {
  it('TC01 - Buka menu Directory dan cek kelengkapan halamannya', () => {
    DirectoryPage.interceptDataDirectory()
    DirectoryPage.bukaMenuDirectory()
    DirectoryPage.cekTampilanAwalDirectory()
  })
})

describe('TS-02 - Cari data karyawan di menu Directory', () => {
  it('TC02 - Cari karyawan berdasarkan Employee Name yang ada', () => {
    cy.fixture('directoryData').then((data) => {
      DirectoryPage.interceptDataDirectory()
      DirectoryPage.bukaMenuDirectory()
      cy.wait('@dataDirectory')

      DirectoryPage.ketikDanPilihNama(data.namaValid)
      DirectoryPage.klikSearch()
      DirectoryPage.cekHasilCariNama(data.namaValid)
    })
  })

  it('TC03 - Cari karyawan berdasarkan filter Job Title', () => {
    cy.fixture('directoryData').then((data) => {
      DirectoryPage.interceptDataDirectory()
      DirectoryPage.bukaMenuDirectory()
      cy.wait('@dataDirectory')

      DirectoryPage.pilihJobTitle(data.jobTitleValid)
      DirectoryPage.klikSearch()
      DirectoryPage.cekHasilCariFilter()
    })
  })

  it('TC04 - Cari karyawan berdasarkan filter Location', () => {
    cy.fixture('directoryData').then((data) => {
      DirectoryPage.interceptDataDirectory()
      DirectoryPage.bukaMenuDirectory()
      cy.wait('@dataDirectory')

      DirectoryPage.pilihLocation(data.locationValid)
      DirectoryPage.klikSearch()
      DirectoryPage.cekHasilCariFilter()
    })
  })
})

describe('TS-03 - Pencarian data karyawan yang tidak ada', () => {
  it('TC05 - Cari karyawan pakai nama yang tidak terdaftar', () => {
    cy.fixture('directoryData').then((data) => {
      DirectoryPage.interceptDataDirectory()
      DirectoryPage.bukaMenuDirectory()
      cy.wait('@dataDirectory')

      DirectoryPage.ketikNamaSaja(data.namaTidakTerdaftar)
      DirectoryPage.klikSearch()
      DirectoryPage.cekPesanInvalidNama()
    })
  })

  it('TC06 - Cari karyawan dengan gabungan filter yang datanya kosong', () => {
    cy.fixture('directoryData').then((data) => {
      DirectoryPage.interceptDataDirectory()
      DirectoryPage.bukaMenuDirectory()
      cy.wait('@dataDirectory')

      DirectoryPage.pilihJobTitle(data.jobTitleKosong)
      DirectoryPage.pilihLocation(data.locationKosong)
      DirectoryPage.klikSearch()
      DirectoryPage.cekDataKosong()
    })
  })
})

describe('TS-04 - Reset filter dan lihat detail kartu karyawan', () => {
  it('TC07 - Klik tombol Reset untuk mengembalikan daftar karyawan', () => {
    cy.fixture('directoryData').then((data) => {
      DirectoryPage.interceptDataDirectory()
      DirectoryPage.bukaMenuDirectory()
      cy.wait('@dataDirectory')

      DirectoryPage.pilihJobTitle(data.jobTitleValid)
      DirectoryPage.klikReset()
      DirectoryPage.cekFilterKembaliKosong()
    })
  })

  it('TC08 - Klik salah satu kartu karyawan untuk melihat detailnya', () => {
    DirectoryPage.interceptDataDirectory()
    DirectoryPage.bukaMenuDirectory()
    cy.wait('@dataDirectory')

    DirectoryPage.klikKartuPertama()
    DirectoryPage.cekDetailKaryawanTampil()
  })
})
