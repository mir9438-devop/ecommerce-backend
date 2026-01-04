# E-Commerce Backend Task

This is a simple e-commerce backend built using Node.js, Express, and PostgreSQL. It features AES encryption for all API communication and JWT-based authentication.

**Prerequisites:**
- Node.js version: `18.20.2`
- PostgreSQL

## Getting Started

1. **Clone the repo**
2. **Setup environment variables:**
   ```bash
   cp .env.local .env
   ```
   *Note: Open `.env` and set your local database credentials.*

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Setup Database:**
   ```bash
   npx sequelize db:create
   npx sequelize db:migrate
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

## Key Features
- **Security**: All request/response payloads are AES-256 encrypted using a shared secret key.
- **Auth**: JWT-based login and registration.
- **Media**: Secure multipart image uploads for products.
- **Structure**: Clean separation of concerns with Models, Services, and Controllers.
- **Naming**: Consistent Hungarian naming convention across the database (e.g., `iProductId`, `vProductName`).

## Environment Variables
Create a `.env` file in the root folder and configure the following:
- `PORT`
- `BASE_URL`
- `DB_NAME`
- `DB_USER`
- `DB_PASS`
- `DB_HOST`
- `DB_DIALECT`
- `JWT_SECRET`
- `AES_SECRET_KEY`

## API Usage
Endpoints expect and return encrypted data:
```json
{
  "data": "iv:encrypted_string"
}
```
*Note: A Postman API collection is attached in the root folder for easy testing.*

To enable global encryption for responses, uncomment the `app.use(encryptMw)` line in `src/app.js`.
