# Visualg

Visualg is an interactive sorting algorithm visualizer built with React and TypeScript. It uses animations to demonstrate comparisons, swaps, and the final order of elements, making algorithm behavior easier to understand.

## Contents

- [Features](#features)
- [Available algorithms](#available-algorithms)
- [Technologies](#technologies)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
- [How to use](#how-to-use)
- [Available commands](#available-commands)
- [License](#license)
- [Author](#author)

## Features

- Step-by-step sorting algorithm visualization
- Controls to pause and resume animations
- Adjustable animation speed
- Adjustable number of bars
- Automatic generation of random bar values
- Reset of the current dataset
- Visual highlights for bars being compared, swapped, and sorted
- Real-time execution status

## Available algorithms

| Algorithm | Identifier | Best case | Average case | Worst case | Auxiliary space |
|---|---|---:|---:|---:|---:|
| Bubble Sort | `bs` | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| Insertion Sort | `is` | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| Quick Sort | `qs` | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ |
| Heap Sort | `hs` | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ |
| Merge Sort | `ms` | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ |

## Technologies

- React — application interface
- TypeScript — static typing
- Create React App — development environment
- Jest and React Testing Library — automated tests
- CSS — visual presentation

## Prerequisites

Before getting started, install:

- Node.js, preferably the LTS version
- npm, usually installed with Node.js
- Git

## Getting started

```bash
# Clone the repository
git clone https://github.com/joaoSantos-bit/Visualg.git

# Enter the project directory
cd Visualg

# Install dependencies
npm install

# Start the development server
npm start
```

The application will be available at `http://localhost:3000`. If the browser does not open automatically, visit that address manually.

## How to use

1. Adjust the density to define the number of bars.
2. Adjust the speed to control the animation rate.
3. Select one of the available algorithms.
4. Use the pause and resume controls during execution.
5. Select reset to generate a new sequence of bars.

Algorithms cannot be changed while an execution is in progress. The density control is also disabled until the animation finishes.

## Available commands

| Command | Description |
|---|---|
| `npm start` | Starts the development server |
| `npm test` | Runs tests in interactive mode |
| `npm run test:ci` | Runs all tests once |
| `npm run test:coverage` | Generates a test coverage report |
| `npm run lint` | Runs static analysis on files in `src` |
| `npm run build` | Creates the optimized production build in `build` |

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

## Author

Developed by [João Santos](https://github.com/joaoSantos-bit).


