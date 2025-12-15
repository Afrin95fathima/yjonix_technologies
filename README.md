# YJONIX Technologies Website

A modern, responsive website for YJONIX Technologies showcasing services, leadership, careers, and contact information with stunning orange and purple gradient design.

## ✨ Features

- **Responsive Design**: Seamless experience on desktop, tablet, and mobile devices
- **Leadership Section**: Showcases founder Mr. Mohamed Asif with animated design
- **Service Offerings**: Comprehensive technology solutions with hover effects
- **Career Portal**: Interactive job listings with filtering (8 positions available)
- **Contact Form**: Email integration for inquiries
- **Modern UI**: Orange and purple gradient theme with advanced animations
- **Advanced CSS**: Gradient borders, glowing effects, and smooth transitions

## 🎨 Design Highlights

- Orange (#ff6b35) and Purple (#6366f1) gradient color scheme
- Animated gradient borders and glowing hover effects
- Floating logo animation on leadership card
- Pulse animations on statistics
- Glass morphism and backdrop blur effects
- Parallax and scroll-triggered animations

## 🛠 Technologies Used

- HTML5
- CSS3 (Advanced animations, gradients, transforms)
- Vanilla JavaScript
- Font Awesome Icons
- SVG graphics for logo

## 📂 Project Structure

```
YJonix/
├── index.html              # Main HTML file
├── styles.css              # Global styling
├── leadership.css          # Leadership section styles
├── script.js               # JavaScript functionality
├── vercel.json            # Vercel deployment config
├── .gitignore             # Git ignore file
├── README.md              # This file
└── DEPLOYMENT_GUIDE.md    # Detailed deployment steps
```

## 🚀 Quick Start - Local Development

1. **Download/Clone** this repository
2. **Open** `index.html` in your web browser
3. **That's it!** No build process required - pure HTML, CSS, and JavaScript

## 🌐 Deploy to Vercel - 3 Easy Methods

### ⚡ Method 1: Instant Deploy (Fastest - 2 minutes)

1. Go to [vercel.com](https://vercel.com)
2. Sign up (it's free!)
3. Click **"New Project"**
4. Drag and drop the `YJonix` folder
5. Click **"Deploy"**
6. ✅ Done! Your site is live!

### 💻 Method 2: Using CLI (Developer Preferred)

```powershell
# Install Vercel CLI
npm install -g vercel

# Navigate to project
cd "c:\Users\afrin\OneDrive\Desktop\YJonix"

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

### 🔄 Method 3: GitHub Integration (Auto-Deploy)

1. **Create GitHub repository**
2. **Push code** to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
3. **Connect to Vercel**: Import from GitHub
4. **Auto-deploy** on every push!

📘 **See DEPLOYMENT_GUIDE.md for detailed step-by-step instructions**

## 🎯 After Deployment

- Your site will be live at: `https://your-project.vercel.app`
- Add custom domain in Vercel dashboard (optional)
- Share your URL with the world! 🌍

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;    /* Purple */
    --orange: #ff6b35;            /* Orange */
    --orange-light: #ff8c61;      /* Light Orange */
    /* Customize as needed */
}
```

### Update Contact Email
In `script.js`, replace `mohdasi1213@gmail.com` with your email:
- Line with `applyForJob()` function
- Contact form submission handler

### Add/Edit Jobs
Modify the `jobs` array in `script.js`:
```javascript
const jobs = [
    {
        id: 1,
        title: "Your Job Title",
        category: "Category",
        location: "Location",
        // ... more fields
    }
];
```

### Update Founder Information
Edit the leadership section in `index.html` (search for "MR. MOHAMED ASIF")

## ✅ Features Checklist

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Leadership section with founder info
- ✅ 8 job listings with filtering
- ✅ Email integration for applications
- ✅ Contact form with email link
- ✅ Advanced CSS animations
- ✅ Orange and purple gradient theme
- ✅ Smooth scroll navigation
- ✅ Interactive hover effects
- ✅ Modal for job details
- ✅ Mobile hamburger menu

## 🧪 Testing Your Site

Visit your deployed URL and test:
1. ✅ All navigation links work
2. ✅ Career filters (category & location)
3. ✅ Click job → Modal opens
4. ✅ "Apply Now" → Email opens
5. ✅ Contact form → Email opens
6. ✅ Resize browser → Responsive design
7. ✅ Mobile menu works

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📞 Contact Information

- **General Inquiries**: mohdasi1213@gmail.com
- **India Office**: +91 6369033240
- **US Office**: +1 303 997 3240

## 📄 License

© 2025 YJONIX Technologies Private Limited. All rights reserved.

---

## 🎉 Success! Your website is ready to deploy!

**Deployment time**: 2-3 minutes  
**Your URL**: `https://yjonix.vercel.app` (or custom domain)

Need help? Check **DEPLOYMENT_GUIDE.md** for detailed instructions!
