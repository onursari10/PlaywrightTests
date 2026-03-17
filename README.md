# 🚀 SauceDemo E2E Test Automation Framework

![Playwright Tests](https://github.com/senin-kullanici-adin/repo-adi/actions/workflows/playwright.yml/badge.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)

Bu proje, modern web otomasyon aracı **Playwright** ve **TypeScript** kullanılarak SauceDemo E-ticaret sitesi için geliştirilmiş Uçtan Uca (E2E) test otomasyon mimarisidir. 

Testler, sürdürülebilirliği ve tekrar kullanılabilirliği artırmak amacıyla **Page Object Model (POM)** mimarisine göre dizayn edilmiş ve **GitHub Actions** üzerinden CI/CD pipeline'ına entegre edilmiştir.

## 🏗️ Mimari ve Teknolojiler

* **Framework:** Playwright
* **Dil:** TypeScript
* **Tasarım Deseni:** Page Object Model (POM)
* **CI/CD:** GitHub Actions
* **Raporlama:** Playwright HTML Reporter

## 📂 Proje Yapısı

\`\`\`bash
tests/
  ├── e2e/
  │   └── login_and_cart.spec.ts     # E2E Senaryolarımız (Bunu 5. haftada yazıyoruz!)
pages/
  ├── loginPage.ts                   # Login sayfası element ve metotları (6. Hafta!)
  ├── cartPage.ts                    # Sepet sayfası element ve metotları (6. Hafta!)
.github/workflows/
  └── playwright.yml                 # CI/CD Pipeline ayarları (7. Hafta!)
\`\`\`

## ⚙️ Kurulum (Local Execution)

Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1. Repoyu klonlayın:
   \`git clone https://github.com/senin-kullanici-adin/repo-adi.git\`
2. Bağımlılıkları yükleyin:
   \`npm install\`
3. Playwright tarayıcılarını kurun:
   \`npx playwright install\`

## ▶️ Testleri Çalıştırma

Tüm testleri arka planda (headless) çalıştırmak için:
\`npx playwright test\`

Testleri arayüzlü (UI) bir şekilde, adım adım izleyerek çalıştırmak için:
\`npx playwright test --ui\`

## 📊 Raporlama

Test koşumu tamamlandıktan sonra detaylı HTML raporunu görüntülemek için:
\`npx playwright show-report\`