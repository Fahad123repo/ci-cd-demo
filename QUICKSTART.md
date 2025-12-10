# Quick Start Guide

## 5-Minute Setup

### Step 1: Push to GitHub (2 minutes)

```powershell
cd "c:\Users\Fahad\Downloads\cicd demo"

# Initialize git if needed
git init

# Stage all files
git add .

# Commit
git commit -m "Add CI/CD pipeline and Docker support"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/ci-cd-demo.git

# Push to main
git branch -M main
git push -u origin main
```

### Step 2: Check GitHub Actions (2 minutes)

1. Go to: `https://github.com/YOUR_USERNAME/ci-cd-demo`
2. Click **Actions** tab
3. Watch the workflow run
4. See ✓ for each step

### Step 3: Find Your Image (1 minute)

Once workflow completes:

1. Go to your GitHub profile
2. Click **Packages**
3. Click **ci-cd-demo**
4. Copy the image URL

## Your GHCR URL

```
ghcr.io/YOUR_USERNAME/ci-cd-demo:latest
```

**Replace `YOUR_USERNAME` with your GitHub username.**

## What Just Happened

✓ Code pushed to GitHub  
✓ GitHub Actions triggered automatically  
✓ Tests ran and passed  
✓ Docker image built  
✓ Image pushed to GitHub Container Registry  

## Verify It Works

```powershell
# Login to GHCR
docker login ghcr.io

# Pull the image
docker pull ghcr.io/YOUR_USERNAME/ci-cd-demo:latest

# Run it
docker run -p 3000:3000 ghcr.io/YOUR_USERNAME/ci-cd-demo:latest

# Test it
curl http://localhost:3000
```

Expected response:
```json
{"message":"CI/CD Demo Working!"}
```

## That's It!

You now have:
- ✓ Automated testing
- ✓ Docker containerization
- ✓ CI/CD pipeline
- ✓ Published Docker image on GHCR

See `DEPLOYMENT_SUMMARY.md` for the image URL format to submit for your semester project.
