# iTunes Search Application

## Description

This project is a React and Node.js based application that allows users to search for different types of media using the iTunes Search API.

The application allows users to search for music, movies, podcasts, audiobooks, and other media types. The results are displayed with information such as the title, artist, artwork, and release date.

Users can also add items to a favorites list and remove them when they are no longer needed. Music and audiobook results also include a preview player that allows users to listen to available audio samples.

## Purpose

The purpose of this application is to create a simple media search platform that demonstrates the use of React for building user interfaces, Express for handling API requests, and JWT for securing API access.

The project also demonstrates how frontend and backend applications communicate with each other and how external APIs can be integrated into a web application.

## Key Features

- Search for media using the iTunes Search API
- Select different media types:
  - Music
  - Movies
  - Podcasts
  - Audiobooks
  - TVShows
  - Ebooks
  - Short Films
  - Software
  - All
- Display search results with:
  - Title
  - Artist
  - Album artwork
  - Release date
- Play audio previews for supported music and audiobook results
- Add items to a favorites list
- Remove items from the favorites list
- JWT authorization to secure API requests
- Responsive user interface

---

# Installation and Setup

## Requirements

Before running the application, make sure you have installed:

- Node.js
- npm
- Visual Studio Code (or another code editor)

---

# Backend Setup

1. Open the backend folder in your terminal.

2. Install the required dependencies:

```bash
npm install
```

3. Start the backend server:

```bash
node server.js
```

The backend server will run on:

```
http://localhost:3000
```

---

# Frontend Setup

1. Open a new terminal window.

2. Navigate to the frontend folder.

3. Install the required dependencies:

```bash
npm install
```

4. Start the React application:

```bash
npm run dev
```

5. Open the local development link shown in the terminal.

Example:

```
http://localhost:5173
```

---

# How To Use The Application

1. Enter a search term in the search bar.
2. Select the type of media you want to search for.
3. Press the search button or press Enter.
4. View the results displayed on the page.
5. Add items to favorites using the favorite button.
6. Remove items from favorites when needed.
7. For supported results, use the audio player to listen to previews.

---

# Technologies Used

## Frontend

- React
- JavaScript
- CSS
- Bootstrap

## Backend

- Node.js
- Express.js
- JWT
- Axios

## API

- iTunes Search API

---

# Notes

- Favorites are only stored while the application is running and are not saved permanently.
- No user accounts or database are required for this application.