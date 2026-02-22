# React JS Assignment - Employee Dashboard

This is a complete, production-ready ReactJS application built with modern standards, designed to fulfill the internship assignment requirements constraints while exploring creative capabilities and scalability.

## 🚀 Key Features Implemented

- **Authentication Flow:** Protected routes, localStorage persistence, login validation.
- **Dynamic Employee Directory:** Responsive table displaying API data. Features dynamic columns mapping, name/city filtering, and multi-directional sorting capability.
- **Robust Error Handling:** Loader states, UI abstractions (e.g. `Loader`, `AlertCircle` indicators), graceful handling of API malformations.
- **Detail View & Media Connectivity:** Individual employee detail profile page with integrated HTML5 UserMedia API (Camera Access).
- **Chart.js Visualizations:** Beautiful, responsive, animated Bar chart displaying salary distributions for the first 10 employees.
- **Geographic Mapping:** React Leaflet integration. Due to dynamic API constraints lacking reliable latitude/longitude metrics, the system implements an algorithmic geocoding mocker to distribute missing cities logically.
- **Aesthetics & UI System:** Fully implemented custom UI components (`Button`, `Input`, `Navbar`, `Table`) with an extremely premium, dynamic, and aesthetic UI powered by TailwindCSS.

## 🛠 Tech Stack

- **Framework:** React 18 (Vite JS Scaffolded)
- **Routing:** React Router DOM v6
- **Styling:** Tailwind CSS V4
- **API Calls:** Axios
- **Icons:** Lucide-React
- **Charts:** Chart.js & React-Chartjs-2
- **Maps:** Leaflet & React-Leaflet
- **Camera:** React-Webcam

## 🏗 Directory Structure

```text
src/
 ├── components/       # Reusable UI Blocks (Button, Input, Table, etc.)
 ├── pages/            # Parent Views (Login, List, Details, Maps)
 ├── routes/           # Protected routing and guards
 ├── services/         # Extracted Axios requests (api.js)
 ├── styles/           # Tailwind Entrypoint
 └── utils/            # Shared logic (auth.js)
```

## 📦 How to Run

1. Make sure you have NodeJS installed locally.
2. Clone or open the project folder.
3. Install dependencies by running the following command in terminal:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Click the URL provided in the terminal (usually `http://localhost:5173`)

## 📸 Functionality & Testing Flow (Screen Recording Checklist)

✓ **Screen 1 (Login):** Navigate to `/login`. Test invalid inputs. Enter `testuser` and `Test123`. See dynamic loader state and redirection.
✓ **Screen 2 (List):** Redirects to `/list` implicitly. Note the spinner while network fetching. Test table column sorting (Click "Name" or "Salary" headers) and test search functionality across cities & names.
✓ **Screen 3 (Details & Photo):** Click on any row. Route transitions to `/details/:id`. Observe all data properties rendered robustly. Scroll to the bottom and click "Open Camera". Click "Capture Photo".
✓ **Screen 4 (Photo Result):** Review the captured image in `/photo`. Notice functionality to "Retake" or natively "Download". 
✓ **Screen 5 (Chart):** Navigate back to List, click "Salary Chart". A slick ChartJS bar graph highlights top 10 employee compensations.
✓ **Screen 6 (Map):** Navigate back to List, click "City Map". See dynamic mapping logic laying out different markers with interactive tooltips!
✓ **Finalize:** Hit "Logout" to automatically destroy cache tokens and return safely to `/login`.
