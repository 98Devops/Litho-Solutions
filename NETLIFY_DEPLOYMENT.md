# Litho Solution - Netlify Deployment Guide

## 🚀 Quick Deployment Steps

### Option 1: Drag & Drop (Easiest)

1. **Locate the `out` folder**
   - Path: `C:\Users\Lenovo\Litho website\litho-solution\out`
   - This folder contains your complete static website

2. **Go to Netlify**
   - Visit: https://app.netlify.com/drop
   - You don't need to sign up initially

3. **Drag and Drop**
   - Simply drag the entire `out` folder onto the Netlify drop zone
   - Wait for upload to complete (usually 30-60 seconds)

4. **Get Your Live URL**
   - Netlify will give you a URL like: `https://random-name-123456.netlify.app`
   - Your website is now LIVE! 🎉

### Option 2: Netlify Dashboard (Recommended for Custom Domain)

1. **Sign up/Login to Netlify**
   - Visit: https://www.netlify.com
   - Sign up with GitHub, GitLab, or Email

2. **Deploy Site**
   - Click "Add new site" → "Deploy manually"
   - Drag the `out` folder to the upload area
   - Click "Deploy site"

3. **Configure (Optional)**
   - Click "Site settings" → "Change site name"
   - Choose a custom subdomain: `litho-solution.netlify.app`
   - Or add your own custom domain

### Option 3: Netlify CLI (Advanced)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy from the litho-solution folder
cd "C:\Users\Lenovo\Litho website\litho-solution"
netlify deploy --prod --dir=out
```

## 📁 What's in the `out` folder?

- `index.html` - Your main website page
- `_next/` - Optimized JavaScript and CSS
- `assets/` - All your images (team photos, minerals, tech equipment)
- All static files needed for your website

## ✅ What You Get

- ✨ **Free hosting** on Netlify
- 🌐 **HTTPS enabled** automatically
- ⚡ **CDN delivery** worldwide
- 📱 **Mobile optimized**
- 🔄 **Easy updates** - just drag new `out` folder

## 🔄 How to Update Your Website

1. Make changes to your code
2. Run: `npm run build`
3. Upload the new `out` folder to Netlify
   - Either drag & drop again
   - Or use "Deploys" → "Drag and drop your site output folder here"

## 🎨 Custom Domain (Optional)

1. Buy a domain (e.g., lithosolution.co.zw)
2. In Netlify: "Domain settings" → "Add custom domain"
3. Update your domain's DNS settings as instructed
4. Wait 24-48 hours for DNS propagation

## 📞 Support

If you need help:
- Netlify Docs: https://docs.netlify.com
- Netlify Support: https://www.netlify.com/support

---

**Your website is ready to go live! 🚀**
