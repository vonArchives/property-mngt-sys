# Property Rental Management System

## Explanation of the Architecture
This backend application is a REST API built with **NestJS** and **TypeScript**. 
* **Database Layer:** Uses PostgreSQL and the Prisma ORM for strictly typed queries.
* **Data Structure:** Normalized into 5 relational tables (Users, Properties, Units, Agreements, Payments). A Property has many Units, and Units hold the Agreements.
* **Validation:** Uses `class-validator` globally to ensure all incoming data matches defined Data Transfer Objects (DTOs).

## Database Setup Instructions
1. Ensure PostgreSQL is installed and running locally.
2. Create a database named `rental_db`.
3. Create a `.env` file in the root folder and add your connection string:
   ```env
   DATABASE_URL="postgresql://YOUR_USERNAME@localhost:5432/rental_db?schema=public"
   ```
4. Push the schema to create the tables.
```bash
npx prisma generate
npx prisma db push
```
## Instructions to Run The Application
1. Install project dependencies.
```bash
npm install
```
2. Start the development server.
```bash
npm run start:dev
```

## Available API Endpoints
The API is documented using Swagger UI. When the server is running, visit http://localhost:3000/api to view the interactive documentation and test endpoints directly.

- Properties: GET /properties, POST /properties, PATCH /properties/:id, DELETE /properties/:id
- Units: GET /units, POST /units, PATCH /units/:id, DELETE /units/:id
- Users: GET /users, POST /users, PATCH /users/:id, DELETE /users/:id
- Agreements: GET /agreements, POST /agreements, PATCH /agreements/:id
- Payments: GET /payments, POST /payments, PATCH /payments/:id

## Known Limitations
- Authentication: Does not have a full JWT login system. Role-based access (Admin vs. Tenant) is currently simulated through a database enum.
- Test Suite: The auto-generated .spec.ts files currently fail when running npm run test because they lack the manual Prisma dependency injection mocks, which were omitted to prioritize core API functionality within the time limit.

## Improvements With More Time
- Integrate a JWT authentication system to enhance security.
- Configure the Prisma mock database to write comprehensive unit tests using Jest.
- Add the relevant components to handle tenant feedback and concerns.


## AI Usage
- AI Tool Used: Gemini
- Assisted in this backend application by helping me learn the framework used and a few minor bugs encountered. 
- AI Suggested building a JWT auth system, however I rejected to focus on the CRUD functionality within the time limit. I also omitted the delete endpoint for the Agreements and Payments APIs to audit these key records. 
- Review and Verification: All code was manually tested via Swagger UI endpoints, validated against server terminal logs, and confirmed by querying the local PostgreSQL database (via Prisma Studio) to ensure correct data insertion and type safety.