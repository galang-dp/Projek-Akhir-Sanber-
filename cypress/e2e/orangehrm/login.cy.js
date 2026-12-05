import LoginPage from '../../support/pages/LoginPage'

describe('TS-01 - Cek tampilan awal halaman Login', () => {
  it('TC01 - Cek kelengkapan tampilan halaman Login', () => {
    LoginPage.interceptHalamanLogin()
    LoginPage.bukaHalamanLogin()
    LoginPage.cekTampilanAwalLogin()
  })
})

describe('TS-02 - Login pakai akun yang benar', () => {
  it('TC02 - Login berhasil pakai akun yang benar lewat tombol Login', () => {
    cy.fixture('loginData').then((data) => {
      LoginPage.interceptProsesLogin()
      LoginPage.bukaHalamanLogin()
      LoginPage.isiUsername(data.usernameValid)
      LoginPage.isiPassword(data.passwordValid)
      LoginPage.klikTombolLogin()
      LoginPage.cekBerhasilMasukDashboard()
    })
  })

  it('TC03 - Login berhasil pakai akun yang benar lewat tombol Enter', () => {
    cy.fixture('loginData').then((data) => {
      LoginPage.interceptProsesLogin()
      LoginPage.bukaHalamanLogin()
      LoginPage.isiUsername(data.usernameValid)
      LoginPage.isiPasswordDanEnter(data.passwordValid)
      LoginPage.cekBerhasilMasukDashboard()
    })
  })
})

describe('TS-03 - Login pakai akun atau password yang salah', () => {
  it('TC04 - Login gagal karena huruf besar-kecil Password salah', () => {
    cy.fixture('loginData').then((data) => {
      LoginPage.interceptProsesLogin()
      LoginPage.bukaHalamanLogin()
      LoginPage.isiUsername(data.usernameValid)
      LoginPage.isiPassword(data.passwordKapital)
      LoginPage.klikTombolLogin()
      LoginPage.cekPesanInvalidCredentials()
    })
  })

  it('TC05 - Login gagal karena Password salah', () => {
    cy.fixture('loginData').then((data) => {
      LoginPage.interceptProsesLogin()
      LoginPage.bukaHalamanLogin()
      LoginPage.isiUsername(data.usernameValid)
      LoginPage.isiPassword(data.passwordSalah)
      LoginPage.klikTombolLogin()
      LoginPage.cekPesanInvalidCredentials()
    })
  })

  it('TC06 - Login gagal karena Username tidak terdaftar', () => {
    cy.fixture('loginData').then((data) => {
      LoginPage.interceptProsesLogin()
      LoginPage.bukaHalamanLogin()
      LoginPage.isiUsername(data.usernameTidakTerdaftar)
      LoginPage.isiPassword(data.passwordValid)
      LoginPage.klikTombolLogin()
      LoginPage.cekPesanInvalidCredentials()
    })
  })
})

describe('TS-04 - Cek error kalau kolom Login masih kosong', () => {
  it('TC07 - Klik Login saat Username dan Password masih kosong', () => {
    LoginPage.bukaHalamanLogin()
    LoginPage.klikTombolLogin()
    LoginPage.cekPesanRequiredKosong()
  })
})

describe('TS-05 - Cek menu lupa password (Forgot your password?)', () => {
  it('TC08 - Cek klik link Forgot your password?', () => {
    LoginPage.interceptLupaPassword()
    LoginPage.bukaHalamanLogin()
    LoginPage.klikLupaPassword()
    LoginPage.cekPindahKeLupaPassword()
  })
})
