# Product CRUD API

A RESTful Product API built with Node.js and Express.js. This project implements the Create, Read, Update and Delete (CRUD) operations using in-memory storage.

## Technologies Used

- Node.js
- Express.js
- Thunder Client (API testing)

## Features

- Create a new product.
- Retrieve all products.
- Retrieve a product by its ID.
- Update an existing product.
- Delete a product.
- Store products temporarily in memory.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate into the project directory:

   ```bash
   cd product-crud-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

The server runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint        | Description              |
| ------ | --------------- | ------------------------ |
| POST   | `/products`     | Create a product         |
| GET    | `/products`     | Retrieve all products    |
| GET    | `/products/:id` | Retrieve a product by ID |
| PUT    | `/products/:id` | Update a product         |
| DELETE | `/products/:id` | Delete a product         |

## Example Request

### Create a Product

**POST** `/products`

Request body:

```json
{
  "name": "Laptop",
  "price": 350000
}
```

## Storage

This project uses an in-memory JavaScript array to store products. Data is temporary and resets whenever the server restarts.

## API Testing

All five CRUD operations were tested successfully using Thunder Client.