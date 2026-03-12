# 🔀 Rick and Morty Character Explorer

A modern Angular application that consumes the Rick and Morty API to display a list of characters with detailed information.

## 🌟 Features

- **API Integration**: Consumes the public Rick and Morty API
- **Character Display**: Shows characters in beautiful card format
- **Character Information**: Displays image, name, status, and species
- **Search Functionality**: Search characters by name
- **Pagination**: Navigate through pages of characters
- **Responsive Design**: Works perfectly on mobile and desktop
- **Loading States**: User-friendly loading indicators
- **Error Handling**: Graceful error messages

## 📋 Requirements Met

✅ Character Service (`character.service.ts`) using `HttpClient`
✅ Character Cards displaying image, name, status, and species
✅ `*ngFor` for looping through characters
✅ `{{ }}` interpolation for displaying data
✅ Loading state with "Cargando..." message
✅ API endpoint: `https://rickandmortyapi.com/api/character`
✅ Responsive grid layout
✅ Additional features: search, pagination, error handling

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Angular CLI

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rick-morty-app
```

2. Install dependencies:
```bash
npm install
```

### Development Server

Run the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you change any of the source files.

### Build

Build the project for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📁 Project Structure

```
rick-morty-app/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── character-card/
│   │   │   │   ├── character-card.component.ts
│   │   │   │   ├── character-card.component.html
│   │   │   │   └── character-card.component.scss
│   │   │   └── character-list/
│   │   │       ├── character-list.component.ts
│   │   │       ├── character-list.component.html
│   │   │       └── character-list.component.scss
│   │   ├── services/
│   │   │   └── character.service.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.component.scss
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── tsconfig.json
├── package.json
└── README.md
```

## 🔧 Key Components

### CharacterService
Handles all API calls to the Rick and Morty API:
- `getCharacters(page)`: Fetch paginated character list
- `getCharacterById(id)`: Fetch specific character
- `searchCharacters(name)`: Search by character name

### CharacterListComponent
Main component that:
- Fetches and displays character list
- Manages search functionality
- Handles pagination
- Shows loading and error states

### CharacterCardComponent
Displays individual character information in a card format with status indicator

## 🎨 Styling

- Beautiful gradient background
- Responsive grid layout
- Hover effects on cards
- Status-based color coding (Alive, Dead, Unknown)
- Mobile-friendly design

## 🌐 API Reference

The application uses the Rick and Morty API:
- **Base URL**: `https://rickandmortyapi.com/api/character`
- **Documentation**: https://rickandmortyapi.com/documentation

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 🖥️ Desktop screens (1024px and up)
- 🖥️ Large screens (1400px and up)

## 🚀 Deployment

To deploy to GitHub Pages or any other hosting service:

1. Build the project:
```bash
npm run build
```

2. Push the code to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for any improvements.

## 📧 Support

For questions or issues, please open an issue on the GitHub repository.

---

**Made with ❤️ using Angular**
