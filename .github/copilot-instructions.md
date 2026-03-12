# Copilot Instructions - Rick & Morty App

This is an Angular project for consuming the Rick and Morty public API.

## Project Overview

- **Framework**: Angular 18+
- **Language**: TypeScript
- **Styling**: SCSS
- **API**: Rick and Morty API (https://rickandmortyapi.com/api/character)

## Key Files and Directories

- `/src/app/services/character.service.ts` - API service using HttpClient
- `/src/app/components/character-list/` - Main list component with search and pagination
- `/src/app/components/character-card/` - Character card component

## Development Commands

- `npm install` - Install dependencies
- `npm start` - Start development server (http://localhost:4200)
- `npm run build` - Build for production
- `npm test` - Run tests

## Architecture Notes

- Uses Angular standalone components
- HttpClient for API calls
- Reactive component framework
- SCSS for styling
- Responsive design with mobile-first approach

## Important Features

1. **CharacterService**: Handles all API communication
2. **Search**: Find characters by name
3. **Pagination**: Navigate through character pages
4. **Loading State**: Shows "Cargando..." while fetching
5. **Error Handling**: Displays user-friendly error messages
6. **Status Colors**: Visual indicator for character status (Alive/Dead/Unknown)

## Dependencies

Core:
- @angular/core
- @angular/common
- @angular/platform-browser
- rxjs

HTTP:
- @angular/common/http

Forms:
- @angular/forms (for ngModel in search)

## Styling

- Global styles in `/src/styles.scss`
- Component-specific SCSS files
- Gradient purple background
- Material design-inspired cards
- Mobile responsive grid layout
