# Merchant Contact

A small React exercise project that displays a large list of fake customer profiles generated with Faker.

The application renders 100 customer cards, each with quick actions to send an email, place a call, and display the selected customer's details.

## Purpose

This project is built to practice core React fundamentals:

- JSX rendering
- component composition
- props
- list rendering with `map()`
- fake data generation with `@faker-js/faker`
- basic UI composition with Bootstrap and React Bootstrap

## Features

- Generates 100 fake customer profiles
- Displays customer preview cards in a responsive grid
- Shows first name, last name, and avatar on each card
- Builds email links with `mailto:`
- Builds phone links with `tel:`
- Displays extended customer details on selection

## Tech Stack

- React 18
- Vite
- Bootstrap 5
- React Bootstrap
- Faker

## Project Structure

```text
src/
  components/
    Customer.jsx
    CustomerDetails.jsx
    Customers.jsx
    Email.jsx
    Phone.jsx
  App.jsx
  main.jsx
  styles.css
```

## Getting Started

### Prerequisites

- Node.js
- pnpm

### Installation

```bash
pnpm install
```

If your local environment has pnpm store permission issues, use:

```bash
pnpm install --store-dir /tmp/pnpm-store
```

### Run the Development Server

```bash
pnpm dev
```

### Build for Production

```bash
pnpm build
```

### Preview the Production Build

```bash
pnpm preview
```

## Exercise Notes

This implementation follows the spirit of the original exercise:

- a `Customers` component generates the list
- each customer is rendered through a dedicated component
- email and phone actions are isolated into small reusable components
- Bootstrap is used to present the customers as cards in a responsive layout

Some implementation choices are slightly more structured than the bare minimum expected in a beginner exercise, but the overall scope remains intentionally simple.

## Possible Improvements

- Add tests for email and phone formatting
- Split the bundle further if this evolves beyond an exercise project

## License

This project is provided for educational purposes.
