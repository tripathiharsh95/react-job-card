# Job Cards React Project

A simple React application that displays job opening cards from top tech companies.

## Features

- Built using React
- Uses reusable components
- Demonstrates the concept of Props
- Displays job details such as:
  - Company Name
  - Job Title
  - Date Posted
  - Employment Type (Full Time / Part Time)
  - Experience Level
  - Pay Rate
  - Location
  - Company Logo

## Concepts Used

- React Functional Components
- Props
- Array of Objects
- map() Function
- Component Reusability
- JSX

## Project Structure

```text
src/
├── components/
│   └── Card.jsx
├── App.jsx
└── index.css
```

## How It Works

Job data is stored as an array of objects in `App.jsx`. The application uses the `map()` function to iterate through the array and pass data to the `Card` component through props. Each object is rendered as an individual job card.

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite

## Learning Outcome

This project helped me understand:

- Creating reusable React components
- Passing data using Props
- Rendering dynamic content with `map()`
- Organizing React applications efficiently

## Author

Harsh Tripathi
