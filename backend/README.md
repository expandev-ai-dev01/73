# School Transport Management System - Backend

## Overview
Backend API for managing school transport operations, including vehicles, drivers, schools, and students.

## Technology Stack
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: Microsoft SQL Server
- **Validation**: Zod

## Project Structure
```
src/
├── api/                    # API controllers
│   └── v1/                 # API Version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
│   └── v1/                 # Version 1 routes
├── middleware/             # Express middleware
├── services/               # Business logic
├── utils/                  # Utility functions
├── constants/              # Application constants
├── instances/              # Service instances
├── config/                 # Configuration
├── tests/                  # Global test utilities
└── server.ts               # Application entry point
```

## Getting Started

### Prerequisites
- Node.js 18+
- SQL Server
- npm or yarn

### Installation
```bash
npm install
```

### Environment Setup
1. Copy `.env.example` to `.env`
2. Configure database connection
3. Set appropriate environment variables

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Production
```bash
npm start
```

### Testing
```bash
npm test
npm run test:watch
```

### Linting
```bash
npm run lint
npm run lint:fix
```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### API Versioning
All API endpoints are versioned:
- `/api/v1/external/...` - Public endpoints
- `/api/v1/internal/...` - Authenticated endpoints

## Features
- Multi-tenancy support
- RESTful API design
- Request validation with Zod
- Error handling middleware
- Database transaction support
- Comprehensive logging
- CORS configuration
- Security headers with Helmet

## Development Guidelines
- Follow TypeScript strict mode
- Use ESLint for code quality
- Write tests for all features
- Document API endpoints
- Follow REST conventions
- Implement proper error handling

## License
ISC