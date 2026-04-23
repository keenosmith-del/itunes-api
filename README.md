# iTunes Demo Web App

## Overview

This is a fullstack demo web application that integrates with the iTunes Search API.  
The app allows users to search for music and media, interact with results, and manage a personal favourites collection.

---

## Features

### Search
- Search for artists, tracks, and media using the iTunes API
- Dynamic results displayed in a responsive grid
- Supports multiple media types (music, movies, podcasts, etc.)

### Favourites
- Add items to a personal favourites collection
- View saved items on the Favourites page
- Prevents duplicate entries

### Dashboard
- Displays curated categories and dynamically generated "Top Picks"
- Interactive tiles with play, save, and remove functionality

### Modal Player
- Clicking play opens a modal
- Simulates playback (UI only, no real audio streaming)
- Includes basic controls (play, rewind, fast forward)

### Analytics (Placeholder)
- Analytics page is currently a static/dummy page
- Intended for future implementation of user insights and activity tracking

---

## Tech Stack

- Frontend: React (Vite)
- Backend: Node.js / Express
- API: iTunes Search API
- Styling: Custom CSS (glassmorphism-inspired UI)

---

## Current Limitations / Known Issues

- Some sidebar icons are not yet functional
- Modal controls (fast forward / rewind) are not fully implemented
- Play functionality is simulated (no actual audio playback)
- Search does not fully handle accented characters (e.g. "Beyoncé")
- Analytics page is a placeholder with no real data
- Top Picks are randomly generated and not personalised

---

## Planned Improvements

- Fix non-functional sidebar icons and complete navigation
- Implement real playback functionality
- Improve search handling for accented characters
- Persist favourites across refresh (backend/local storage)
- Persist search state across refresh
- Enhance modal controls (fully working playback simulation)
- Replace Analytics placeholder with real usage data
- Improve recommendation logic for Top Picks
- duplicates on home.jsx
- modal fwd and rev clicks skip to next random on home.jsx
- on enter key search and favourites 
- change demosearch.jsx page to search.jsx (not critical)

---

## Notes

This project is intended as a demonstration of:
- Fullstack integration
- API consumption
- State management in React
- Interactive UI design

---

## Author

Developed as part of a university project.