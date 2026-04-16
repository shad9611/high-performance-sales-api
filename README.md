# Sales API

A high-performance API for processing sales batches using hexagonal architecture and Sequelize ORM.

## Features

- Process sales batches with accumulation for duplicate entries
- Optimized for millions of records with chunked processing
- Hexagonal architecture for maintainability
- TypeScript support
- MSSQL database integration

## Setup

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Configure environment variables in `.env`:

   ```
   DB_NAME=your_db
   DB_USER=your_user
   DB_PASS=your_pass
   DB_HOST=your_host
   DB_PORT=1433
   ```

3. Run migrations:

   ```bash
   npx sequelize-cli db:migrate
   ```

4. Start the server:
   ```bash
   yarn dev
   ```

## API Endpoints

- `POST /api/v1/sale/process` - Process a batch of sales

## Architecture

- **Domain**: Business entities and repositories
- **Application**: Use cases
- **Infrastructure**: Database models and repositories
- **Interfaces**: HTTP controllers and routes

## Performance Optimizations

- Chunked processing for large batches
- Database indexes on unique constraints
- Asynchronous operations with Promise.all
