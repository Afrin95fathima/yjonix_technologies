# Step-by-Step Deployment Guide for Vercel

## Prerequisites
- A Vercel account (free) - Sign up at https://vercel.com
- Your website files ready in the YJonix folder

## Option 1: Deploy Using Vercel CLI (Command Line) ⭐ RECOMMENDED

### Step 1: Install Node.js (if not already installed)
1. Download from https://nodejs.org
2. Install the LTS version
3. Verify installation by opening PowerShell and typing:
   ```powershell
   node --version
   npm --version
   ```

### Step 2: Install Vercel CLI
Open PowerShell and run:
```powershell
npm install -g vercel
```

### Step 3: Navigate to Your Project
```powershell
cd "c:\Users\afrin\OneDrive\Desktop\YJonix"
```

### Step 4: Login to Vercel
```powershell
vercel login
```
- Choose your preferred login method (GitHub, GitLab, Bitbucket, or Email)
- Complete the authentication in your browser

### Step 5: Deploy to Vercel
```powershell
vercel
```

You'll be asked several questions:
- **Set up and deploy?** → Press Enter (Yes)
- **Which scope?** → Select your account
- **Link to existing project?** → N (for new project)
- **What's your project's name?** → Press Enter or type a name
- **In which directory is your code located?** → Press Enter (./)
- **Want to override the settings?** → N

Wait for deployment to complete. You'll get a URL like: `https://yjonix-xxx.vercel.app`

### Step 6: Deploy to Production
```powershell
vercel --prod
```

Your site is now live! 🎉

---

## Option 2: Deploy Using Vercel Website (No Coding Required) 🌐 EASIEST

### Method A: With GitHub (Recommended for Auto-Updates)

#### Step 1: Create GitHub Account
1. Go to https://github.com
2. Sign up for a free account

#### Step 2: Create a New Repository
1. Click the "+" icon → "New repository"
2. Name it "yjonix-website"
3. Keep it Public
4. Click "Create repository"

#### Step 3: Upload Your Files to GitHub
1. On your repository page, click "uploading an existing file"
2. Drag and drop ALL files from your YJonix folder:
   - index.html
   - styles.css
   - script.js
   - vercel.json
   - README.md
3. Click "Commit changes"

#### Step 4: Connect to Vercel
1. Go to https://vercel.com
2. Click "Sign Up" and choose "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. Click "New Project"
5. Import your "yjonix-website" repository
6. Click "Deploy"

Done! Every time you update files on GitHub, Vercel will auto-deploy! 🚀

### Method B: Direct Upload (Quick & Simple)

#### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up with Email, GitHub, GitLab, or Bitbucket

#### Step 2: Deploy
1. Click "Add New..." → "Project"
2. Look for "Or, deploy a new project from a template"
3. Instead, scroll down and click "Browse" or drag your folder
4. Navigate to `C:\Users\afrin\OneDrive\Desktop\YJonix`
5. Select all files and upload
6. Click "Deploy"

Your site will be live in seconds! 🎊

---

## Option 3: Using Vercel Desktop App (Visual Interface)

### Step 1: Download Vercel Desktop
1. Go to https://vercel.com/download
2. Download for Windows
3. Install the application

### Step 2: Login
1. Open Vercel Desktop
2. Sign in with your account

### Step 3: Deploy
1. Click "New Project"
2. Browse to your YJonix folder
3. Click "Deploy"

---

## After Deployment - Important Steps

### 1. Get Your Website URL
After deployment, you'll receive a URL like:
- `https://yjonix.vercel.app`
- or `https://yjonix-xxx.vercel.app`

### 2. Add a Custom Domain (Optional)
1. Go to your project in Vercel Dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., www.yjonix.com)
4. Follow the DNS configuration instructions

### 3. Test Your Website
Visit your URL and test:
- ✅ All sections load correctly
- ✅ Navigation works
- ✅ Career section shows jobs
- ✅ Filters work in careers
- ✅ Clicking a job opens modal
- ✅ "Apply Now" opens email with correct address
- ✅ Contact form opens email
- ✅ Mobile responsive design works

### 4. Share Your Website
Your website is now live and accessible worldwide! Share the URL with anyone.

---

## Updating Your Website

### If Deployed with GitHub:
1. Make changes to your local files
2. Go to your GitHub repository
3. Click "Add file" → "Upload files"
4. Upload the changed files
5. Commit changes
6. Vercel will automatically deploy the updates!

### If Deployed with CLI:
1. Make changes to your local files
2. Open PowerShell in your project folder
3. Run: `vercel --prod`
4. Updates will be deployed immediately

### If Deployed via Direct Upload:
1. Make changes to your local files
2. Go to Vercel Dashboard
3. Click on your project
4. Click "Deployments" → "Redeploy"
5. Or upload files again

---

## Troubleshooting

### Problem: "vercel: command not found"
**Solution**: Restart PowerShell after installing Vercel CLI

### Problem: Deployment fails
**Solution**: 
1. Check all files are in the folder
2. Ensure vercel.json is present
3. Try redeploying

### Problem: Email links don't work
**Solution**: 
1. Make sure you have a default email client set up (Outlook, Gmail app, etc.)
2. Or users can manually copy the email: mohdasi1213@gmail.com

### Problem: Website doesn't look right
**Solution**: 
1. Clear browser cache (Ctrl + Shift + Delete)
2. Try in incognito mode
3. Check if all CSS/JS files uploaded

---

## Quick Reference Commands

```powershell
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (development)
vercel

# Deploy (production)
vercel --prod

# Check deployment status
vercel ls

# Open project in browser
vercel --prod --open
```

---

## Support

If you need help:
1. Check Vercel documentation: https://vercel.com/docs
2. Visit Vercel Support: https://vercel.com/support
3. Check the README.md file in your project

---

## Summary - Fastest Method

**For absolute beginners:**
1. Go to https://vercel.com
2. Sign up
3. Click "New Project"
4. Drag and drop your YJonix folder
5. Click "Deploy"
6. Done! ✅

**Time required:** 2-3 minutes

Your website will be live with a URL like: `https://your-project.vercel.app`

---

## Success Checklist ✅

- [ ] Account created on Vercel
- [ ] Project deployed successfully
- [ ] Received deployment URL
- [ ] Website opens in browser
- [ ] All sections work correctly
- [ ] Jobs can be filtered
- [ ] Apply buttons open email
- [ ] Contact form works
- [ ] Mobile version looks good
- [ ] Shared URL with others

Congratulations! Your YJONIX Technologies website is now live! 🎉
