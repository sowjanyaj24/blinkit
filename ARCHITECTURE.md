```mermaid
flowchart TD
  subgraph Frontend [onblick-clone-frontend (React)]
    F1[Login Page]
    F2[Dashboard]
    F3[Case Management UI]
    F4[Document Upload UI]
    F5[Admin Panel]
  end

  subgraph Backend [onblick-clone-backend (Node.js/Express)]
    B1[REST API]
    B2[Auth Service]
    B3[User Service]
    B4[Case Management Service]
    B5[Document Service]
    B6[PostgreSQL DB]
    B7[AWS S3]
  end

  F1-->|REST API (JWT Auth)|B1
  F2-->|REST API|B1
  F3-->|REST API|B1
  F4-->|REST API|B1
  F5-->|REST API|B1

  B1-->|CRUD Users|B3
  B1-->|CRUD Cases|B4
  B1-->|CRUD Documents|B5
  B1-->|Auth|B2
  B1-->|DB Ops|B6
  B5-->|File Upload|B7
```