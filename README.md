# CI/CD Demo - Node.js Application

This project demonstrates a complete CI/CD pipeline with Docker containerization and GitHub Container Registry (GHCR) publishing.

## Features

- **Node.js Express Server** - Simple REST API
- **Automated Testing** - Jest test suite with unit tests
- **Code Linting** - ESLint for code quality
- **Docker Support** - Multi-stage Docker build for optimized images
- **GitHub Actions CI/CD** - Automated build, test, and push to GHCR
- **Semantic Versioning** - Auto-tagging with version and latest tags

## Local Development

### Prerequisites
- Node.js 20+
- npm or yarn
- Docker (for containerized testing)

### Setup

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run linter
npm run lint

# Start development server
npm run dev

# Start production server
npm start
```

## Docker

### Build Locally

```bash
# Build Docker image
docker build -t cicd-demo:latest .

# Run container
docker run -p 3000:3000 cicd-demo:latest
```

### Using Docker Compose

```bash
# Build and start services
docker-compose up --build

# Stop services
docker-compose down
```

## CI/CD Pipeline

The GitHub Actions workflow:

1. **Test Job** - Runs on every push and pull request
   - Checks out code
   - Sets up Node.js 20
   - Installs dependencies
   - Runs ESLint
   - Runs Jest tests

2. **Build & Push Job** - Runs only on pushes (not PRs)
   - Builds multi-stage Docker image
   - Logs into GitHub Container Registry
   - Pushes with tags:
     - Branch name (e.g., `main`)
     - Semantic versions (e.g., `v1.0.0`)
     - Git SHA prefix (e.g., `main-abc123`)
     - `latest` tag for main branch

## Publishing to GHCR

The workflow automatically publishes images when you:

1. Push to the `main` branch
2. Push version tags (e.g., `v1.0.0`)

### Example Image URLs

```
ghcr.io/YOUR_GITHUB_USERNAME/ci-cd-demo:latest
ghcr.io/YOUR_GITHUB_USERNAME/ci-cd-demo:main
ghcr.io/YOUR_GITHUB_USERNAME/ci-cd-demo:v1.0.0
ghcr.io/YOUR_GITHUB_USERNAME/ci-cd-demo:main-abc123def456
```

### Pulling Published Images

```bash
# Login to GHCR
echo $CR_PAT | docker login ghcr.io -u USERNAME --password-stdin

# Pull and run
docker pull ghcr.io/YOUR_GITHUB_USERNAME/ci-cd-demo:latest
docker run -p 3000:3000 ghcr.io/YOUR_GITHUB_USERNAME/ci-cd-demo:latest
```

## API Endpoints

### GET /

Returns a JSON response:

```json
{
  "message": "CI/CD Demo Working!"
}
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

## Testing

The test suite includes:

- **GET / endpoint test** - Verifies response status and message

Run tests with:

```bash
npm test
```

## Project Structure

```
.
├── .github/workflows/      # GitHub Actions workflows
│   └── ci.yaml            # CI/CD pipeline definition
├── tests/                 # Test files
│   ├── app.test.js       # API tests
│   └── test.config.js    # Jest configuration
├── app.js                # Express app configuration
├── server.js             # Server entry point
├── Dockerfile            # Multi-stage Docker build
├── docker-compose.yml    # Docker Compose configuration
├── package.json          # Project dependencies
└── README.md            # This file
```

## Security

- Multi-stage Docker build reduces image size and attack surface
- Non-root user in container
- Health checks for container monitoring
- Minimal alpine base image

## Resources

- [GitHub Actions Documentation](https://docs.github.com/actions)
- [GitHub Container Registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)
- [Docker Documentation](https://docs.docker.com/)
- [Node.js Best Practices](https://nodejs.org/en/docs/guides/)
