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


{ "categories": ["Electronics", "Furniture", "Accessories"] }
GET /products/instock
Method: GET

Description: Returns products with inStock: true

Sample Response:

json
[
  {"id":1,"name":"Laptop","category":"Electronics","price":45000,"inStock":true}

]
Installation & Setup
Clone repo:


git clone <GITHUB_REPO_URL>
cd product-catalog-api
Install:
npm install
Run server:

node server.js
Open frontend:

Visit http://localhost:3000 in browser.

GitHub Repository
Link: https://github.com/adilshahan07-rgb/product-catalog-api

Author
Adil Shahan