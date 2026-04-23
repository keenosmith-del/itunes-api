# iTunes Search App

## Description

This is a full-stack web application built using React (frontend) and Express (backend). The application allows users to search for media content from the iTunes Store and Apple Books using the iTunes Search API.

## Purpose

The purpose of this application is to demonstrate full-stack development skills, including API integration, frontend-backend communication, and basic authentication using JSON Web Tokens (JWT).

## Features

* Search for media (music, movies, podcasts, etc.)
* Select media type from a dropdown
* View search results including:

  * Album name
  * Artist name
  * Album artwork
  * Release date
* Add items to a favourites list
* Remove items from favourites
* Responsive UI using Bootstrap
* Secure API requests using JWT

## Technologies Used

* Frontend: React (Vite)
* Backend: Node.js, Express
* API: iTunes Search API
* Styling: Bootstrap
* Authentication: JSON Web Tokens (JWT)

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd functional
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Run backend server

```bash
npm run dev
```

Server runs on:

```
http://localhost:5050
```

### 4. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 5. Run frontend

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

## Notes

* JWT is used to secure API routes
* No database is used
* Favourites are stored temporarily in React state

## Optional

Wireframes can be included as a PDF if created using draw.io
