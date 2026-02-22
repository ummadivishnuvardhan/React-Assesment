import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Navigation, MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';
import Navbar from '../components/Navbar';
import Button from '../components/Button';

// Fix Leaflet marker icon issues in React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    iconRetinaUrl: iconRetina,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom User Location Icon
const userIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Mock City Coordinates Dictionary
const MOCK_CITY_COORDINATES = {
    'new york': [40.7128, -74.0060],
    'los angeles': [34.0522, -118.2437],
    'chicago': [41.8781, -87.6298],
    'houston': [29.7604, -95.3698],
    'phoenix': [33.4484, -112.0740],
    'san antonio': [29.4241, -98.4936],
    'san diego': [32.7157, -117.1611],
    'dallas': [32.7767, -96.7970],
    'san jose': [37.3382, -121.8863],
    'austin': [30.2672, -97.7431],
    'san francisco': [37.7749, -122.4194],
    'seattle': [47.6062, -122.3321],
    'denver': [39.7392, -104.9903],
    'boston': [42.3601, -71.0589],
    'default': [39.8283, -98.5795]
};

const getCoordinatesForCity = (cityName) => {
    if (!cityName) return MOCK_CITY_COORDINATES['default'];
    const normalizedCity = cityName.toLowerCase().trim();
    if (MOCK_CITY_COORDINATES[normalizedCity]) {
        return MOCK_CITY_COORDINATES[normalizedCity];
    }
    let hash = 0;
    for (let i = 0; i < normalizedCity.length; i++) {
        hash = normalizedCity.charCodeAt(i) + ((hash << 5) - hash);
    }
    const latOffset = (hash % 100) / 20;
    const lngOffset = ((hash >> 4) % 100) / 10;
    const defaultCoords = MOCK_CITY_COORDINATES['default'];
    return [defaultCoords[0] + latOffset, defaultCoords[1] + lngOffset];
};

// Component to programmatically move the map
const RecenterAutomatically = ({ position }) => {
    const map = useMap();
    useEffect(() => {
        if (position) {
            map.flyTo(position, 10, { animate: true, duration: 1.5 });
        }
    }, [position, map]);
    return null;
};

const MapPage = () => {
    const [data, setData] = useState([]);
    const [userLoc, setUserLoc] = useState(null);
    const [locError, setLocError] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const navigate = useNavigate();

    // Check DOM for dark class to sync map tiles (runs on mount and handles theme changes via observer)
    useEffect(() => {
        const checkDarkMode = () => setIsDarkMode(document.documentElement.classList.contains('dark'));
        checkDarkMode();

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    checkDarkMode();
                }
            });
        });

        observer.observe(document.documentElement, { attributes: true });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const storedData = localStorage.getItem('dashboard_data');
        if (storedData) {
            setData(JSON.parse(storedData));
        } else {
            navigate('/list');
        }
    }, [navigate]);

    const markers = useMemo(() => {
        if (!data || data.length === 0) return [];
        return data.map((emp, index) => {
            const cityName = emp.city || 'Unknown';
            const name = emp.name || emp.employee_name || 'Employee';
            const salary = emp.salary || 'N/A';
            const coords = emp.lat && emp.lng
                ? [parseFloat(emp.lat), parseFloat(emp.lng)]
                : getCoordinatesForCity(cityName);

            return {
                id: emp.id || index,
                name,
                city: cityName,
                salary,
                coords
            };
        });
    }, [data]);

    const locateUser = () => {
        setLocError('');
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLoc([position.coords.latitude, position.coords.longitude]);
                },
                (error) => {
                    setLocError("Location access denied or unavailable.");
                    console.error("Error obtaining location", error);
                },
                { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
            );
        } else {
            setLocError("Geolocation is not supported by this browser.");
        }
    };

    if (!data || data.length === 0) return null;

    // Determine map tile layer based on active theme
    const tileUrl = isDarkMode
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" // Dark theme tiles
        : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"; // Light theme tiles

    const attribution = isDarkMode
        ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col pb-12">
            <Navbar title="Geographic Distribution" />

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <button
                        onClick={() => navigate('/list')}
                        className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors font-medium w-max"
                    >
                        <ArrowLeft size={20} />
                        Back to Directory
                    </button>

                    <div className="flex items-center gap-4">
                        {locError && <span className="text-sm text-red-500">{locError}</span>}
                        <Button
                            onClick={locateUser}
                            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
                        >
                            <Navigation size={18} />
                            Locate Me
                        </Button>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex-1 flex flex-col min-h-[600px] overflow-hidden relative">
                    {/* Add a z-index container so Leaflet doesn't overlap the navbar menus heavily */}
                    <div className="h-full w-full rounded-xl overflow-hidden z-0 absolute inset-0 m-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] shadow-inner">
                        <MapContainer
                            center={[39.8283, -98.5795]}
                            zoom={4}
                            scrollWheelZoom={true}
                            style={{ height: "100%", width: "100%" }}
                        >
                            <TileLayer attribution={attribution} url={tileUrl} />

                            {userLoc && <RecenterAutomatically position={userLoc} />}

                            {/* User Location Marker */}
                            {userLoc && (
                                <Marker position={userLoc} icon={userIcon}>
                                    <Popup className="custom-popup dark:bg-gray-800">
                                        <div className="p-1 text-center">
                                            <MapPin size={24} className="text-red-500 mx-auto mb-2" />
                                            <h3 className="font-bold text-gray-900">Your Location</h3>
                                        </div>
                                    </Popup>
                                </Marker>
                            )}

                            <MarkerClusterGroup
                                chunkedLoading
                                maxClusterRadius={50}
                            >
                                {markers.map(marker => (
                                    <Marker key={marker.id} position={marker.coords}>
                                        <Popup className="custom-popup">
                                            <div className="p-1">
                                                <h3 className="font-bold text-lg mb-1">{marker.name}</h3>
                                                <div className="flex flex-col gap-1 text-sm">
                                                    <span className="text-gray-600"><span className="font-medium text-gray-900">City:</span> {marker.city}</span>
                                                    <span className="text-gray-600"><span className="font-medium inline-block min-w-12 text-gray-900">Salary:</span>
                                                        {typeof marker.salary === 'number'
                                                            ? `$${marker.salary.toLocaleString()}`
                                                            : marker.salary}
                                                    </span>
                                                </div>
                                            </div>
                                        </Popup>
                                    </Marker>
                                ))}
                            </MarkerClusterGroup>
                        </MapContainer>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MapPage;
