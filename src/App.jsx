import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/Login';
import List from './pages/List';
import Details from './pages/Details';
import PhotoResult from './pages/PhotoResult';
import ChartPage from './pages/ChartPage';
import MapPage from './pages/MapPage';
import Gallery from './pages/Gallery';

// New Advanced Contexts & Providers
import { ThemeProvider } from './context/ThemeContext';
import { ActivityProvider } from './context/ActivityContext';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ActivityProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col font-sans transition-colors duration-200">
              <Routes>
                <Route path="/" element={<Navigate to="/list" replace />} />
                <Route path="/login" element={<Login />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/list" element={<List />} />
                  <Route path="/details/:id" element={<Details />} />
                  <Route path="/photo" element={<PhotoResult />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/chart" element={<ChartPage />} />
                  <Route path="/map" element={<MapPage />} />
                </Route>
              </Routes>
            </div>
          </Router>
        </ActivityProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
