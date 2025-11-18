# Product Catalog API

## Project Description
Simple Node.js + Express API that serves product data and a static frontend.

## Technologies
- Node.js
- Express
- HTML, JavaScript (fetch)

## Project Structure
product-catalog-api/
├─ server.js
├─ package.json
├─ .gitignore
├─ README.md
└─ public/
└─ index.html

bash
Copy code

## API Documentation

### GET /products
- Method: GET
- Description: Returns all products
- Sample Response:
```json
[
  {"id":1,"name":"Laptop","category":"Electronics","price":45000,"inStock":true},
  {"id":2,"name":"Smartphone","category":"Electronics","price":25000,"inStock":true}
]
GET /products/categories
Method: GET

Description: Returns unique categories

Sample Response:

json
Copy code
{ "categories": ["Electronics", "Furniture", "Accessories"] }
GET /products/instock
Method: GET

Description: Returns products with inStock: true

Sample Response:

json
Copy code
[
  {"id":1,"name":"Laptop","category":"Electronics","price":45000,"inStock":true}
]
Installation & Setup
Clone repo:

bash
Copy code
git clone <GITHUB_REPO_URL>
cd product-catalog-api
Install:

bash
Copy code
npm install
Run server:

bash
Copy code
node server.js
Open frontend:

Visit http://localhost:3000 in browser.

GitHub Repository
Link: <GITHUB_REPO_URL>

Author
<YOUR NAME>