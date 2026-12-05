describe('TS-01 - Cek tampilan awal login',()=>{
    it('TC01 - Cek kelengkapan awal login',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.contains('Login').should('be.visible')
        cy.get('input[name="username"]').should('be.visible')
        cy.get('input[name="password"]').should('be.visible')
        cy.get('button[type="submit"]').should('be.visible')
        cy.contains('Forgot your password?').should('be.visible')
    })
    it('TC02 - Cek kolom Password menyembunyikan teks yang diketik',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="password"]').type('admin123')
        cy.get('input[name="password"][type="password"]').should('be.visible')
        cy.get('input[name="password"]').should('have.value', 'admin123')
    })
})
describe('TS-02 - Login pakai akun yang benar',()=>{
    it('TC03 - Login berhasil pakai akun yang benar lewat tombol login',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()
        cy.url().should('include', 'dashboard')
    })
    it('TC04 - Login berhasil pakai akun yang benar lewat tombol enter',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123{enter}')
        cy.url().should('include', 'dashboard')
    })
})
describe('TS-03 - Login pakai akun atau password yang salah',()=>{
    it('TC05 - Login gagal karena huruf besar-kecil Password salah',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('ADMIN123')
        cy.get('button[type="submit"]').click()
        cy.contains('Invalid credentials').should('be.visible')
    })
    it('TC06 - Login gagal karena Password salah',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('wrongpass')
        cy.get('button[type="submit"]').click()
        cy.contains('Invalid credentials').should('be.visible')
    })
    it('TC07 - Login gagal karena Username tidak terdaftar',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('UserBaru')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()
        cy.contains('Invalid credentials').should('be.visible')
    })
    it('TC08 - Login gagal karena Username dan Password sama-sama salah',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('salah123')
        cy.get('input[name="password"]').type('ngawur123')
        cy.get('button[type="submit"]').click()
        cy.contains('Invalid credentials').should('be.visible')
    })
})
describe('TS-04 - Cek error kalau kolom Login masih kosong',()=>{
    it('TC09 - Klik Login saat Username dan Password masih kosong',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('button[type="submit"]').click()
        cy.contains('Required').should('be.visible')
    })
    it('TC10 - Klik Login saat hanya Username yang diisi',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="username"]').type('Admin')
        cy.get('button[type="submit"]').click()
        cy.contains('Required').should('be.visible')
    })
    it('TC11 - Klik Login saat hanya Password yang diisi',()=>{
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('input[name="password"]').type('admin123')
        cy.get('button[type="submit"]').click()
        cy.contains('Required').should('be.visible')
    })
})
describe('TS-05 - Cek klik link Forgot your password?',()=>{
    it('TC12 - Cek klik link Forgot your password?',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.contains('Forgot your password?').click()
    cy.url().should('include', 'requestPasswordResetCode')
    })
})