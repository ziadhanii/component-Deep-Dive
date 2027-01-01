# Component Deep Dive

**Live demo:** https://ziadhanii.github.io/component-Deep-Dive/

An Angular 22 server monitoring and support tickets dashboard application built to explore Angular component architecture, reusable UI controls, content projection, and component communication.

## Technologies Used

- **Angular** (`^22.3.4`) & **Angular CLI** (`^22.3.2`)
- **TypeScript** (`~6.0.3`)
- **RxJS** (`~7.8.0`)
- **Zone.js** (`~0.16.4`)
- **Jasmine** & **Karma** for unit testing

## Project Structure

```text
src/app/
├── dashboard/
│   ├── dashboard-item/   # Reusable dashboard card wrapper
│   ├── server-status/    # Server status indicator widget
│   ├── traffic/          # Traffic metrics widget
│   └── tickets/          # Support tickets list, item, and creation form
├── header/               # Application header
└── shared/
    ├── button/           # Reusable button component
    └── control/          # Reusable form control wrapper
```

## Screenshots

The dashboard, annotated. The image lives in `docs/screenshots`.

| | |
|:--:|:--:|
| <img src="docs/screenshots/dashboard.png" alt="One dashboard: server status, a seven-day traffic chart, and a support-ticket form." width="420"> |  |

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm start
   ```

   Open `http://localhost:4200/` in your browser.

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Run unit tests:**

   ```bash
   npm test
   ```
