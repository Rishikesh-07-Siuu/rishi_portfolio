# GitHub Deployment Guide

## 📝 Steps to Push Your Portfolio to GitHub

### ✅ Step 1: Create Repository on GitHub
1. Go to: https://github.com/new (already opened in your browser)
2. Sign in to your GitHub account
3. Fill in the repository details:
   - **Repository name**: `portfolio` (or any name you prefer)
   - **Description**: "Modern portfolio website showcasing Data Science & AI projects and experience"
   - **Visibility**: **Public** (required for GitHub Pages hosting)
   - **DO NOT** check "Initialize this repository with a README"
4. Click **"Create repository"**

### ✅ Step 2: Connect Local Repository to GitHub
After creating the repository, run these commands in your terminal:

```bash
# Add the remote repository (replace 'portfolio' with your repo name if different)
git remote add origin https://github.com/Rishikesh-07-Siuu/portfolio.git

# Push your code to GitHub
git push -u origin main
```

### ✅ Step 3: Enable GitHub Pages (Optional - for Free Hosting)
1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select **main** branch
5. Click **Save**
6. Your website will be live at: `https://rishikesh-07-siuu.github.io/portfolio/`

## 🎯 Quick Commands Reference

```bash
# Check repository status
git status

# Add new changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push changes to GitHub
git push

# Pull latest changes
git pull
```

## 🌐 Your Portfolio URLs

- **GitHub Repository**: https://github.com/Rishikesh-07-Siuu/portfolio
- **Live Website** (after enabling GitHub Pages): https://rishikesh-07-siuu.github.io/portfolio/

## 📧 Need Help?

If you encounter any issues:
1. Check if you're signed in to GitHub
2. Verify the repository name matches
3. Ensure you have internet connection
4. Make sure Git credentials are configured

---

**Your portfolio is ready to be shared with the world! 🚀**
