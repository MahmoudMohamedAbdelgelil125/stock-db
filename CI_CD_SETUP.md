# CI/CD Setup Summary

This document provides a quick overview of the CI/CD setup for the Stock Database application.

## Workflow Files

### Continuous Integration

1. **`.github/workflows/backend-ci.yml`**
   - Builds and tests the ASP.NET Core backend
   - Triggers on changes to `StockDb.Api/**`
   - Runs on pushes and pull requests to `main`/`develop`

2. **`.github/workflows/frontend-ci.yml`**
   - Builds the React frontend
   - Triggers on changes to `client/**`
   - Runs on pushes and pull requests to `main`/`develop`

3. **`.github/workflows/full-ci.yml`**
   - Comprehensive CI for both backend and frontend
   - Runs on all pushes to `main` and pull requests
   - Uploads frontend build artifacts

### Continuous Deployment

4. **`.github/workflows/deploy-azure.yml`**
   - Deploys backend to Azure App Service
   - Requires: `AZURE_WEBAPP_PUBLISH_PROFILE` secret
   - Update `AZURE_WEBAPP_NAME` in the workflow file

5. **`.github/workflows/deploy-vercel.yml`**
   - Deploys frontend to Vercel
   - Requires: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` secrets

6. **`.github/workflows/deploy-netlify.yml`**
   - Deploys frontend to Netlify
   - Requires: `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID` secrets

7. **`.github/workflows/deploy-azure-frontend.yml`**
   - Deploys frontend to Azure Static Web Apps
   - Requires: `AZURE_STATIC_WEB_APPS_API_TOKEN` secret

## Quick Start

### 1. Enable Workflows

All workflows are ready to use. They will automatically run when you push to GitHub.

### 2. Configure Secrets (for deployment)

Go to your GitHub repository → Settings → Secrets and variables → Actions → New repository secret

**For Azure Backend:**
- `AZURE_WEBAPP_PUBLISH_PROFILE` - Get from Azure Portal → App Service → Get publish profile

**For Vercel:**
- `VERCEL_TOKEN` - Create in Vercel Dashboard → Settings → Tokens
- `VERCEL_ORG_ID` - Found in Vercel Dashboard → Settings → General
- `VERCEL_PROJECT_ID` - Found in Vercel Dashboard → Project Settings → General

**For Netlify:**
- `NETLIFY_AUTH_TOKEN` - Create in Netlify Dashboard → User settings → Applications
- `NETLIFY_SITE_ID` - Found in Netlify Dashboard → Site settings → General

**For Azure Static Web Apps:**
- `AZURE_STATIC_WEB_APPS_API_TOKEN` - Get from Azure Portal → Static Web App → Manage deployment token

### 3. Update Workflow Files

Edit the deployment workflow files to match your configuration:
- Update app/service names
- Update paths if needed
- Uncomment deployment jobs in `full-ci.yml` if desired

### 4. Configure Environment Variables

**Backend:**
- Set connection strings in Azure App Service → Configuration → Connection strings

**Frontend:**
- Set `REACT_APP_API_URL` in your hosting platform's environment variables
- Or create `.env.production` file with: `REACT_APP_API_URL=https://your-api-url/api`

## Workflow Status

View workflow runs at: `https://github.com/YOUR_USERNAME/YOUR_REPO/actions`

## Testing CI/CD Locally

### Test Backend Build
```bash
cd StockDb.Api
dotnet restore
dotnet build -c Release
```

### Test Frontend Build
```bash
cd client
npm ci
npm run build
```

## Troubleshooting

### Workflows Not Running
- Check that workflows are in `.github/workflows/` directory
- Verify branch names match (`main` vs `master`)
- Check workflow file syntax (YAML)

### Build Failures
- Check workflow logs in GitHub Actions
- Verify all dependencies are in `package.json` or `.csproj`
- Ensure Node.js/.NET versions match

### Deployment Failures
- Verify secrets are set correctly
- Check deployment token/permissions
- Review hosting platform logs

## Next Steps

1. Push code to GitHub
2. Watch workflows run automatically
3. Configure deployment secrets
4. Enable deployment workflows
5. Monitor deployments

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)


