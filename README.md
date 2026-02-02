# Stock Database Web Application

A full-stack web application for managing stock portfolios built with ASP.NET Core Web API and React.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete stocks
- **Modern UI**: Beautiful and responsive user interface
- **Real-time Updates**: See changes immediately after operations
- **Data Validation**: Form validation for data integrity
- **RESTful API**: Clean API design following REST principles

## Tech Stack

### Backend
- ASP.NET Core 8.0 Web API
- Entity Framework Core
- SQL Server (LocalDB)
- Swagger/OpenAPI

### Frontend
- React 18
- Axios for API calls
- Modern CSS with responsive design

## Prerequisites

- .NET 8.0 SDK
- Node.js (v14 or higher)
- npm or yarn
- SQL Server LocalDB (included with Visual Studio)

## Getting Started

### Backend Setup

1. Navigate to the API directory:
   ```bash
   cd StockDb.Api
   ```

2. Restore packages:
   ```bash
   dotnet restore
   ```

3. Run the API:
   ```bash
   dotnet run
   ```

The API will be available at `http://localhost:5000` and Swagger UI at `http://localhost:5000/swagger`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React app:
   ```bash
   npm start
   ```

The React app will open at `http://localhost:3000`

## API Endpoints

- `GET /api/stocks` - Get all stocks
- `GET /api/stocks/{id}` - Get a specific stock
- `POST /api/stocks` - Create a new stock
- `PUT /api/stocks/{id}` - Update a stock
- `DELETE /api/stocks/{id}` - Delete a stock

## Database

The application uses Entity Framework Core with SQL Server LocalDB. The database is automatically created when you first run the application, and it includes seed data with sample stocks (AAPL, MSFT, GOOGL).

## Project Structure

```
stock-db/
├── StockDb.Api/          # ASP.NET Core Web API
│   ├── Controllers/      # API controllers
│   ├── Data/            # DbContext and database configuration
│   ├── Models/          # Data models
│   └── Program.cs       # Application entry point
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   └── App.js       # Main app component
│   └── public/          # Static files
└── README.md
```

## Development

### Running Both Applications

1. Start the backend API in one terminal:
   ```bash
   cd StockDb.Api
   dotnet run
   ```

2. Start the React app in another terminal:
   ```bash
   cd client
   npm start
   ```

The React app is configured to proxy API requests to `http://localhost:5000`.

## CI/CD

This project includes GitHub Actions workflows for continuous integration and deployment:

### Workflows

1. **Backend CI** (`.github/workflows/backend-ci.yml`)
   - Runs on pushes and pull requests to `main`/`develop` branches
   - Builds and tests the ASP.NET Core backend
   - Triggers only when backend files change

2. **Frontend CI** (`.github/workflows/frontend-ci.yml`)
   - Runs on pushes and pull requests to `main`/`develop` branches
   - Builds the React frontend
   - Triggers only when frontend files change

3. **Full CI/CD** (`.github/workflows/full-ci.yml`)
   - Runs on all pushes to `main` and pull requests
   - Builds and tests both backend and frontend
   - Uploads frontend build artifacts
   - Includes commented deployment jobs for easy configuration

### Setting Up Deployment

To enable deployment, uncomment and configure the deployment jobs in `.github/workflows/full-ci.yml`. Examples:

#### Azure App Service (Backend)
```yaml
- name: Deploy to Azure
  uses: azure/webapps-deploy@v2
  with:
    app-name: 'your-app-name'
    publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
```

#### Vercel (Frontend)
```yaml
- name: Deploy to Vercel
  uses: amondnet/vercel-action@v25
  with:
    vercel-token: ${{ secrets.VERCEL_TOKEN }}
    vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
    vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

#### Netlify (Frontend)
```yaml
- name: Deploy to Netlify
  uses: netlify/actions/cli@master
  with:
    args: deploy --prod --dir=client/build
  env:
    NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
    NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### GitHub Secrets

For deployment, add the following secrets to your GitHub repository (Settings → Secrets and variables → Actions):
- `AZURE_WEBAPP_PUBLISH_PROFILE` (for Azure)
- `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` (for Vercel)
- `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID` (for Netlify)

## License

This project is open source and available under the MIT License.

