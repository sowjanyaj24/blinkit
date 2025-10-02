# OnBlick Clone Backend

## Tech Stack
- Node.js + Express + TypeScript
- PostgreSQL (with Prisma ORM)
- JWT Authentication
- AWS S3 for file storage

## Setup

1. Clone this repo
2. Copy `.env.example` to `.env` and fill in values
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run database migrations (if using Prisma):
   ```bash
   npx prisma migrate dev --name init
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

## Docker
To run with Docker Compose:
```bash
docker-compose up --build
```

## Folder Structure
See `STRUCTURE.md` for details.

---