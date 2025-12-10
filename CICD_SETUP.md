# GitHub Actions CI/CD Setup Guide

## Prerequisites

Before setting up the CI/CD pipeline, ensure you have:

1. **GitHub Account** - With a repository
2. **GitHub Repository** - For this project
3. **Docker Knowledge** - Basic understanding of containers

## Step-by-Step Setup

### 1. Push Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Add Node.js app with CI/CD pipeline"

# Add remote (replace with your repository URL)
git remote add origin https://github.com/YOUR_USERNAME/ci-cd-demo.git

# Push to main branch
git branch -M main
git push -u origin main
```

### 2. GitHub Actions Workflow

The CI/CD pipeline is defined in `.github/workflows/ci.yaml` and includes:

**Test Job:**
- Runs on: Every push and pull request
- Steps:
  - Checkout code
  - Setup Node.js 20
  - Install dependencies
  - Run ESLint
  - Run Jest tests

**Build & Push Job:**
- Runs on: Every push (not pull requests)
- Requirements: Tests must pass first
- Steps:
  - Build Docker image
  - Login to GitHub Container Registry (GHCR)
  - Push image with multiple tags

### 3. GHCR Permissions

GitHub automatically creates `GITHUB_TOKEN` secret, but you need to verify package permissions:

1. Go to your repository on GitHub
2. Click **Settings**
3. Go to **Actions** → **General**
4. Under "Workflow permissions", select:
   - ✓ Read and write permissions
   - ✓ Allow GitHub Actions to create and approve pull requests
5. Click **Save**

### 4. First Pipeline Run

When you push to GitHub:

1. GitHub Actions automatically triggers
2. The **test** job runs first
3. If tests pass, the **build-and-push** job runs
4. Docker image is built and pushed to GHCR

### 5. Verify Image in GHCR

After the workflow completes:

1. Go to your GitHub profile
2. Click **Packages**
3. Find **ci-cd-demo** package
4. Copy the image URL

Example URL format:
```
ghcr.io/YOUR_USERNAME/ci-cd-demo:latest
```

### 6. Pull and Run Published Image

```bash
# Login to GHCR
docker login ghcr.io

# Pull the latest image
docker pull ghcr.io/YOUR_USERNAME/ci-cd-demo:latest

# Run the container
docker run -p 3000:3000 ghcr.io/YOUR_USERNAME/ci-cd-demo:latest

# Test the API
curl http://localhost:3000
```

## Image Tagging Strategy

The workflow automatically creates these tags for each push:

| Trigger | Tags |
|---------|------|
| Push to main | `latest`, `main`, `main-abc123...` |
| Push to other branch | `branchname`, `branchname-abc123...` |
| Push tag v1.0.0 | `v1.0.0`, `1.0`, `1` |

## Environment Variables

No additional setup needed - the workflow uses:
- `secrets.GITHUB_TOKEN` - Automatically provided by GitHub
- `github.actor` - Your GitHub username
- `github.repository` - Your repo name

## Troubleshooting

### Build fails with "permission denied"

**Solution:** Check workflow permissions in repository Settings

### Image not appearing in GHCR

**Solution:** 
1. Check workflow logs in Actions tab
2. Verify push was to main branch
3. Ensure package permissions are set

### Tests failing in CI but passing locally

**Solution:**
1. Run `npm install` locally to match CI environment
2. Check Node.js version (CI uses 20)
3. Verify environment variables

## Next Steps

1. **Add Environment Variables:**
   - Go to Settings → Secrets and variables → Actions
   - Add any custom environment variables needed

2. **Customize Tagging:**
   - Edit `.github/workflows/ci.yaml`
   - Modify the `tags:` section in metadata action

3. **Add Status Badge:**
   - Add to README.md:
   ```markdown
   ![CI/CD Pipeline](https://github.com/YOUR_USERNAME/ci-cd-demo/actions/workflows/ci.yaml/badge.svg)
   ```

4. **Monitor Deployments:**
   - Go to Actions tab to view workflow runs
   - Check Packages tab for published images

## Security Best Practices

✓ Using `GITHUB_TOKEN` (scoped per workflow)
✓ Non-root user in Docker container
✓ Multi-stage build reduces image size
✓ Health checks for container monitoring
✓ Alpine base image minimizes vulnerabilities

## Example Commands After Setup

```bash
# Pull specific version
docker pull ghcr.io/YOUR_USERNAME/ci-cd-demo:v1.0.0

# Pull by branch
docker pull ghcr.io/YOUR_USERNAME/ci-cd-demo:main

# Pull with SHA
docker pull ghcr.io/YOUR_USERNAME/ci-cd-demo:main-abc123def456

# Run with environment variables
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  ghcr.io/YOUR_USERNAME/ci-cd-demo:latest
```

## References

- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Container Registry Docs](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
