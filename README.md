# NIC Detail Application

A React application that allows users to extract and display details from Sri Lankan National Identity Card (NIC) numbers using the lanka-nic package.

## Features

- Parse and validate Sri Lankan NIC numbers
- Display extracted information such as:
  - Birth Date
  - Gender
- Modern and responsive user interface
- Built with React and Vite

## Tech Stack

- React 19
- Vite 6
- lanka-nic (for NIC parsing)
- CSS3 for styling

## Project Structure

```
src/
├── app/               # App component and its styles
├── assets/           # Images and static assets
├── common/           # Reusable components
│   └── component/
│       ├── Button/
│       └── InputField/
├── component/        # Feature-specific components
│   ├── IdButton/
│   └── IdForm/
└── pages/           # Page components
    └── Home/
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd nic_detail
```

2. Install dependencies
```bash
npm install
```

### Development

To start the development server:

```bash
npm run dev
```

This will start the Vite development server, typically at `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

### Linting

To run the linter:

```bash
npm run lint
```

## Component Structure

- **Button**: Reusable button component with customizable styles
- **InputField**: Reusable input field component for form inputs
- **IdButton**: Specialized button component for NIC-related actions
- **IdForm**: Form component for NIC input and validation
- **Home**: Main page component that orchestrates the application flow

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

