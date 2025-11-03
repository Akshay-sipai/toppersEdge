# Employee Performance Metrics Dashboard

An Angular application for displaying and managing employee performance metrics with charts and forms.

## Features

- **Dashboard Module**: Overview of employee performance with interactive charts
- **Reports Module**: Detailed performance reports and analytics
- **Settings Module**: Application configuration and preferences
- **Reusable Components**: Chart, Form, and Card components
- **State Management**: RxJS Observables and Angular Signals
- **Comprehensive Testing**: 90%+ code coverage with unit tests
- **Responsive Design**: SCSS-based design system with consistent styling

## Tech Stack

- Angular 17+ (with Standalone Components)
- TypeScript
- RxJS
- Angular Signals
- Chart.js (direct integration)
- Jasmine & Karma for testing
- SCSS for styling

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI (`npm install -g @angular/cli`)

## Installation

1. Clone the repository:
```bash
cd employee-performance-dashboard
```

2. Install dependencies:
```bash
npm install
```

**Note:** If you encounter dependency resolution issues, use:
```bash
npm install --legacy-peer-deps
```

## Running the Application

Development server:
```bash
ng serve
```

Navigate to `http://localhost:4200/`

## Testing

Run unit tests:
```bash
ng test
```

Run tests with coverage:
```bash
ng test --code-coverage
```

View coverage report in `coverage/` directory.

Run E2E tests (if configured):
```bash
ng e2e
```

## Project Structure

```
src/
├── app/
│   ├── core/                   
│   │   ├── services/
│   │   └── models/
│   ├── shared/                 
│   │   └── components/
│   │       ├── chart/
│   │       ├── form/
│   │       └── card/
│   ├── features/                
│   │   ├── dashboard/
│   │   ├── reports/
│   │   └── settings/
│   ├── app.component.ts
│   └── app.routes.ts
├── assets/
└── styles/
    ├── _variables.scss
    ├── _mixins.scss
    └── styles.scss
```

## Architecture Decisions

### Module Structure
- Used feature-based architecture with lazy loading
- Implemented standalone components for better tree-shaking
- Separated core, shared, and feature modules

### State Management
- Utilized RxJS Observables for async data streams
- Implemented Angular Signals for reactive state updates
- Used BehaviorSubjects for shared state across components


### Unit Testing
- **Services**: Test data fetching, error handling, state management
- **Components**: Test user interactions, validation, rendering
- **Observables/Signals**: Test reactive state updates
- **Target**: 90%+ code coverage

### Testing Approach
- Arrange-Act-Assert pattern
- Mock dependencies using spies and stubs
- Test both success and error scenarios
- Isolated unit tests for each component/service


### Dependency Issues
If you encounter peer dependency conflicts:
```bash
npm install --legacy-peer-deps
```


### Chart Not Rendering
Ensure Chart.js is properly installed:
```bash
npm install chart.js --save
```



