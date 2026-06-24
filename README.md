# Kiddo Assignment

## Overview

This project is a React Native application built as part of the Kiddo technical assignment.

The application demonstrates a JSON-driven UI architecture where the homepage is rendered dynamically based on backend configuration. It also includes campaign-based theme injection, state management, dynamic component rendering, and action dispatching.

---

## Features

### JSON Driven UI

* Homepage content is rendered from JSON configuration.
* Components are generated dynamically based on block types.

### Dynamic Component Registry

* Registry pattern used to map JSON block types to React Native components.
* Easily extensible for future component additions.

### Campaign Theme Injection

Supports multiple campaigns:

* Back To School
* Summer Playhouse
* Mystery Gift Carnival

Themes can be switched through configuration without changing UI code.

### Product Components

* Banner Hero
* Product Grid (2x2)
* Dynamic Collection

### State Management

* Zustand used for cart management.
* Cart counter updates in real time.

### Action Dispatcher

Supports:

* Navigation actions
* Add to Cart actions
* URL actions

### Additional Features

* Loading State
* Error State
* Product Detail Screen
* Reusable Components
* Theme Context

---

## Tech Stack

* React Native
* Expo
* TypeScript
* Zustand

---

## Project Structure

src/
├── actions/
├── campaigns/
├── components/
├── data/
├── registry/
├── screens/
├── store/
├── theme/
└── types/

---

## How to Run

1. Install dependencies

npm install

2. Start Expo

npx expo start

3. Run on Android Emulator or Expo Go

---

## Author

Yuvraj Singh

GitHub:
https://github.com/Yuvraj-Singh-bot/Kiddo-Assingment 
