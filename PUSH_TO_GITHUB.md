# Push QR Frontend to GitHub

## Steps:

### 1. Create GitHub Repository
- Go to https://github.com/new
- Name: `qr-frontend`
- Description: "QR Access System Frontend - React + TypeScript with Vercel backend"
- Visibility: Public (or Private)
- **DO NOT** check "Initialize this repository with a README"
- Click "Create repository"

### 2. Connect and Push

After creating the repository on GitHub, run these commands:

```bash
cd d:\Development\QR-Project\qr-frontend

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/qr-frontend.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### 3. Verify

Your repository should now be live at:
```
https://github.com/YOUR_USERNAME/qr-frontend
```

## What's Already Done ✅

- ✅ Git initialized
- ✅ All files added
- ✅ Initial commit created
- ✅ Ready to push

## Repository Contents

- React + TypeScript frontend
- Vite build system
- API integration with Vercel backend
- Authentication system
- Team management features
- Games system
- QR code generation

## Next Steps After Push

1. **Deploy to Vercel**:
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click Deploy

2. **Update Backend CORS**:
   - Add your Vercel frontend URL to backend CORS settings (already configured for `*.vercel.app`)

3. **Environment Variables on Vercel**:
   - Go to Project Settings → Environment Variables
   - Add: `VITE_API_BASE_URL=https://qr-backend-rho.vercel.app/api`
