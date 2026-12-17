# 🚀 Deployment Guide

Panduan lengkap untuk menyimpan proyek ini ke GitHub dan deploy menggunakan GitHub Pages.

## 📋 Prerequisites

- [x] GitHub Desktop sudah terinstall
- [x] Memiliki akun GitHub
- [x] Proyek sudah siap di local: `C:\Users\dzakyzidane\OneDrive\Documents\GitHub\CodingCamp-14 Desember-Dzaky`

## 🔧 Setup Git Repository

### Step 1: Copy Project Files

1. Buka File Explorer
2. Navigate ke: `C:\Users\dzakyzidane\OneDrive\Documents\GitHub\CodingCamp-14 Desember-Dzaky`
3. Copy semua file dari `D:\latihan html+css\Mini Project_Code Camp` ke folder repository

Atau gunakan PowerShell:

```powershell
# Copy all files to GitHub folder
Copy-Item -Path "D:\latihan html+css\Mini Project_Code Camp\*" -Destination "C:\Users\dzakyzidane\OneDrive\Documents\GitHub\CodingCamp-14 Desember-Dzaky\" -Recurse -Force
```

### Step 2: GitHub Desktop Setup

1. Buka **GitHub Desktop**
2. Jika belum ada repository, klik **"Add"** → **"Add Existing Repository"**
3. Browse ke: `C:\Users\dzakyzidane\OneDrive\Documents\GitHub\CodingCamp-14 Desember-Dzaky`
4. Klik **"Add Repository"**

### Step 3: Initial Commit

1. Di GitHub Desktop, kamu akan melihat semua changes
2. Di bagian bawah kiri, buat commit message:
   - **Summary**: `Initial commit: To-Do List Life Dashboard`
   - **Description**: 
     ```
     - Add HTML, CSS, and JavaScript files
     - Implement clock & greeting feature
     - Implement Pomodoro timer
     - Implement To-Do list with CRUD operations
     - Implement Quick Links feature
     - Add Kiro documentation and specs
     - Add README and project documentation
     ```
3. Klik tombol **"Commit to main"** (atau "Commit to master")

### Step 4: Publish to GitHub

1. Klik tombol **"Publish repository"** di toolbar atas
2. Isi detail repository:
   - **Name**: `CodingCamp-14 Desember-Dzaky` (atau sesuai keinginan)
   - **Description**: "To-Do List Life Dashboard - Mini Project Coding Camp"
   - Pilih **Public** (agar bisa deploy ke GitHub Pages gratis)
   - Uncheck "Keep this code private" (jika ingin public)
3. Klik **"Publish Repository"**

## 🌐 Deploy ke GitHub Pages

### Method 1: Via GitHub Website

1. Buka browser dan login ke GitHub
2. Pergi ke repository kamu: `https://github.com/[username]/CodingCamp-14 Desember-Dzaky`
3. Klik tab **"Settings"**
4. Di sidebar kiri, klik **"Pages"**
5. Di bagian **"Source"**:
   - Branch: Pilih `main` (atau `master`)
   - Folder: Pilih `/ (root)`
6. Klik **"Save"**
7. Wait 1-2 menit untuk deployment selesai
8. Refresh halaman, akan muncul link: `https://[username].github.io/CodingCamp-14 Desember-Dzaky/`

### Method 2: Via GitHub Desktop (Push ke existing repo)

Jika repository sudah ada di GitHub:

1. Di GitHub Desktop, klik **"Push origin"** untuk upload changes
2. Lanjut dengan Method 1 untuk enable GitHub Pages

## ✅ Verification

### Check Local
- [x] Aplikasi berjalan normal di local (`index.html`)
- [x] Semua fitur berfungsi (clock, timer, todo, links)
- [x] Data tersimpan di Local Storage
- [x] Responsive design berfungsi

### Check GitHub
- [x] Repository terlihat di GitHub account
- [x] Semua file ter-upload
- [x] README.md tampil dengan baik

### Check GitHub Pages
- [x] Site sudah live di `https://[username].github.io/CodingCamp-14 Desember-Dzaky/`
- [x] Aplikasi berjalan normal
- [x] Tidak ada console errors
- [x] Semua fitur berfungsi

## 🔄 Update & Maintenance

Jika ada perubahan di masa depan:

### Using GitHub Desktop

1. Buat perubahan di file lokal
2. Buka GitHub Desktop
3. Changes akan muncul otomatis
4. Tulis commit message yang jelas
5. Klik **"Commit to main"**
6. Klik **"Push origin"** untuk upload ke GitHub
7. GitHub Pages akan auto-update dalam beberapa menit

### Using Command Line (Alternative)

```powershell
# Check status
git status

# Add all changes
git add .

# Commit changes
git commit -m "Update: description of changes"

# Push to GitHub
git push origin main
```

## 🐛 Troubleshooting

### Issue: Repository not found in GitHub Desktop
**Solution**: 
- Initialize repository: `git init` in project folder
- Or create new repository in GitHub Desktop

### Issue: GitHub Pages tidak tampil
**Solution**:
- Check branch name (main vs master)
- Pastikan `index.html` ada di root folder
- Wait 5-10 menit untuk propagation
- Check repository settings → Pages

### Issue: Changes tidak ter-push
**Solution**:
- Pull latest changes: `git pull origin main`
- Resolve conflicts jika ada
- Push kembali: `git push origin main`

### Issue: Local Storage tidak berfungsi di GitHub Pages
**Solution**:
- Pastikan menggunakan HTTPS (bukan HTTP)
- Check browser console untuk errors
- Clear browser cache dan reload

## 📝 Best Practices

### Commit Messages
- Use clear, descriptive messages
- Format: `Type: Description`
  - `Feature: Add dark mode toggle`
  - `Fix: Resolve timer reset bug`
  - `Update: Improve responsive design`
  - `Docs: Update README with screenshots`

### Branch Strategy (Future)
Untuk pengembangan lebih lanjut:
- `main` - Production-ready code
- `develop` - Development branch
- `feature/name` - Feature branches

### Before Pushing
- [x] Test locally
- [x] Check for console errors
- [x] Verify responsive design
- [x] Review changes in GitHub Desktop
- [x] Write meaningful commit message

## 🎯 Next Steps

1. ✅ Initial deployment complete
2. ⏳ Share link with others for feedback
3. ⏳ Test on different browsers and devices
4. ⏳ Consider adding future enhancements:
   - Custom name in greeting
   - Custom Pomodoro duration
   - Prevent duplicate tasks
   - Dark mode
   - Export/Import data

## 📞 Support

Jika menemui masalah:
- Check [GitHub Pages Documentation](https://docs.github.com/en/pages)
- Check [GitHub Desktop Documentation](https://docs.github.com/en/desktop)
- Review project's GitHub Issues

---

Happy Deploying! 🚀✨
