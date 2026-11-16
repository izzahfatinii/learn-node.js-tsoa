# Express.js & TSOA Microservice Template

This is a template for creating new microservices with Express.js and TypeScript.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- TSOA
- Prisma ORM
- Jest
- ESLint

## NodeJS Configuration

- NodeJS Version: 20.17.0 (LTS)
- NPM Version: 10.8.2

## Features

- TypeScript setup for type safety
- Express server with middleware configuration
- RESTful API development with TSOA
- Prisma ORM for database access
- Environment variable management with dotenv
- Centralized error handling
- Rate limiting
- Helmet for security headers
- Logging with Morgan
- Jest for testing
- ESLint for code linting
- Service-agnostic setup

## Project Structure

```
.
├── src/
│   ├── config/
│   │   ├── index.ts
│   │   └── logger.ts
│   ├── controllers/
│   │   └── baseController.ts
│   ├── middlewares/
│   │   ├── errorHandler.ts
│   ├── utils/
│   │   └── responseHandler.ts
│   ├── _tests_/
│   │   └── ...
│   ├── app.ts
│   └── server.ts
├── .eslintrc.js
├── .gitignore
├── jest.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Installation

1. Clone the repository from sourcetree

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Rename `.env.example` to `.env` and fill in your environment variables.

### Connecting to Prisma Database

With the schema already given to you, you will just need to connect the database to Prisma.

1. Map the data model to the database schema

   ```
   npx prisma migrate dev --name init
   ```

2. Generate the Prisma Client

   ```
   npx prisma generate
   ```

3. Start Prisma Studio

   ```
   npx prisma studio
   ```

   > Note: Prisma Studio is a tabular interface that allows you to check the data of your local database and check if your app is working correctly (a parallel to SequelAce)

### Development

Run the application in development mode:

```
npm run dev
```
or in Windows
```
npm run dev:cross
```

To run the application in development mode with live reload:

```
npm run dev:watch
```

### Building and Running in Production

1. Build the application:

   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm run start
   ```

### Testing the API

You can test the API using postman or curl.

Here is an example of how to test the API using curl:

```zsh
curl http://localhost:3000/api/v1/health
```

And you should see the following response:

```json
{
  "message": "Health Check OK!"
}
```

## Configuration

The application configuration is managed in `src/config/index.ts`. It uses environment variables with fallback values:

- `PORT`: The port on which the server will run (default: 3000)
- `NODE_ENV`: The environment mode (default: 'development')

## API Routes

- Always run the tsoa script before building and starting the server to ensure the latest changes of routes in your controllers are reflected in the documentation.
  The base routes are defined in `src/routes/routes.ts`:

- GET `/api`: Welcome message
- GET `/api/health`: Health check endpoint

> **Note:** The routes are automatically generated with tsoa, so do not modify the routes file manually.
> **Note:** The route.ts file is gitignored so that there will be no conflicts when generating the routes file, especially when multiple people are working on the file. Please generate the file before running the application on your branch

## Middleware

The application uses several middleware for enhanced functionality and security:

- Helmet: Adds various HTTP headers for security
- Rate Limiting: Limits requests to 100 per 15 minutes window per IP
- CORS: Enables Cross-Origin Resource Sharing
- Body Parsing: Parses incoming JSON payloads
- Error Handling: Centralized error handling middleware

## Error Handling

Centralized error handling is implemented in `src/middlewares/errorHandler.ts`. It catches any errors thrown in the application and sends a standardized error response.

## Logging

In development mode, the application uses Morgan for HTTP request logging. This is configured in `src/config/logger.ts`.

## Testing

### Local Testing

Tests are written using Jest and are located in the `src/_tests_/` directory. To run tests locally:

1. Ensure all dependencies are installed:
   `npm install`

2. Run the tests:
   `npm run test`

3. Start the server locally:
   `npm run dev`

4. Test the health check endpoint:
   `curl http://localhost:3000/api/v1/health`

5. Test the welcome message:
   `curl http://localhost:3000/api/v1`

## Linting

ESLint is configured for code linting. Run the linter with:

```bash
npm run lint
```

## API Documentation with tsoa

This project uses tsoa to automatically generate OpenAPI (Swagger) documentation and route definitions from TypeScript annotations.

### Generating API Documentation

To generate the API documentation and routes:

1. Run the tsoa script:

   ```
   npm run tsoa
   ```

2. Build the project:
   ```
   npm run build
   ```

### Accessing API Documentation

Once the server is running, you can access the Swagger UI at:

```
http://localhost:3000/docs
```

This will display the interactive API documentation, allowing you to explore and test the API endpoints.

### Important Notes

- The order of middleware in `app.ts` is crucial. Ensure that `RegisterRoutes(app)` and the Swagger UI setup are placed before any catch-all error handling middleware.
- When adding new controllers or modifying existing ones, make sure they are properly decorated with tsoa decorators for accurate documentation generation.

## API Versioning

This project uses URL versioning for the API. Currently, there are two versions:

- V1: Accessible via `/api/v1`
- V2: Accessible via `/api/v2`

When making changes to the API, consider whether they are backwards-compatible. If not, implement the changes in a new version.
