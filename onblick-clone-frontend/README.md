# OnBlick Clone Frontend

## Tech Stack
- React.js (with TypeScript)
- React Router
- Axios (for API calls)
- Tailwind CSS (optional)

## Setup

1. Clone this repo
2. Copy `.env.example` to `.env` and fill in values (API base URL, etc.)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the app:
   ```bash
   npm run dev
   ```

## Docker
To run with Docker:
```bash
docker build -t onblick-clone-frontend .
docker run -p 3000:3000 onblick-clone-frontend
```

## Folder Structure
See `STRUCTURE.md` for details.