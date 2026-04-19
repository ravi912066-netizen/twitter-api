# Twitter Public API

Ready to deploy on Render.

## Local run
npm install
npm start

## Endpoints
- GET /users
- GET /users/:id
- GET /posts
- GET /posts/:id
- GET /posts?userId=1
- POST /posts
- PATCH /posts/:id
- DELETE /posts/:id

## Deploy on Render
1. Push these files to your GitHub repo.
2. On Render, create a new Web Service from that repo.
3. Build Command: `npm install`
4. Start Command: `npm start`