import { useEffect, useRef, useState } from 'react';
import { FaMapMarkerAlt } from "react-icons/fa";
import { createRoot } from 'react-dom/client';
import '@maptiler/sdk/dist/maptiler-sdk.css';
import { config, Map, MapStyle, Marker, Popup } from '@maptiler/sdk';
import axios from 'axios';
import {format} from 'timeago.js';
import NewPinForm from './components/NewPinForm';
import Register from './components/Register';
import Login from './components/Login';
import './App.css';


function App() {
  const myStorage = window.localStorage;
  const [currentUser, setCurrentUser] = useState(myStorage.getItem('user') || null);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const formPopupRef = useRef(null);
  const formRootRef = useRef(null);
  const [pins, setPins] = useState([]);
  const [newPlace, setNewPlace] = useState(null);


  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapRef.current) return;

    config.apiKey = import.meta.env.VITE_MAPTILER_API_KEY;

    mapRef.current = new Map({
      container: mapContainerRef.current,
      style: MapStyle.STREETS,
      center: [77.1025, 28.7041],
      zoom: 3
    });

    const handleDblClick = (e) => {
      e.preventDefault();
      const { lng, lat } = e.lngLat;
      setNewPlace({ lng, lat });
    };

    mapRef.current.on('dblclick', handleDblClick);

    const loadPins = async () => {
      try {
        const response = await axios.get('/api/pins');
        setPins(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error('Error fetching pins:', error);
      }
    };
    loadPins();

    return () => {
      if (mapRef.current) {
        mapRef.current.off('dblclick', handleDblClick);
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);


  useEffect(() => {
    if (!mapRef.current || !Array.isArray(pins) || pins.length === 0) return;

    const markerInstances = [];
    const markerRoots = [];
    const popupRoots = [];

    pins.forEach((pin) => {
      const lng = Number(pin.long);
      const lat = Number(pin.lat);
      if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;

      const popupContainer = document.createElement('div');
      const popupRoot = createRoot(popupContainer);
      popupRoot.render(
        <div className="card">
          <label>Place</label>
          <h4 className="place">{pin.title}</h4>
          <label>Review</label>
          <p className="desc">{pin.desc}</p>
          <label>Rating</label>
          <div className="stars">{'⭐'.repeat(pin.rating)}</div>
          <label>Information</label>
          <span className="username">Created by <b>{pin.username}</b></span>
          <span className="date">{format(pin.createdAt)}</span>
        </div>
      );

      const popup = new Popup({
        offset: [10, -10],
        anchor: 'left'
      }).setDOMContent(popupContainer);

      const el = document.createElement('div');
      el.className = 'marker';
      el.style.cursor = 'pointer';
      const markerRoot = createRoot(el);
      markerRoot.render(<FaMapMarkerAlt size={30} color={pin.username===currentUser ? 'tomato' : 'slateblue'} />);

      const marker = new Marker({ element: el })
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(mapRef.current);

      markerInstances.push(marker);
      markerRoots.push(markerRoot);
      popupRoots.push(popupRoot);

      el.addEventListener('click', () => {
      const map = mapRef.current;
      if (!map) return;

      map.flyTo({
        center: [lng, lat],
        zoom: Math.min(map.getZoom() + 1.2, 12),
        speed: 1.2,
        curve: 1.4,
        essential: true
        });
      });
    });

    return () => {
      markerInstances.forEach((marker) => marker.remove());
      markerRoots.forEach((root) => root.unmount());
      popupRoots.forEach((root) => root.unmount());
    };
  }, [pins, currentUser]);

  useEffect(() => {
    if (!mapRef.current || !newPlace) return;

    const popupContainer = document.createElement('div');
    const popupRoot = createRoot(popupContainer);
    formRootRef.current = popupRoot;

    const popup = new Popup({
      offset: [10, -10],
      anchor: 'left',
      closeOnClick: false
    })
      .setLngLat([newPlace.lng, newPlace.lat])
      .setDOMContent(popupContainer)
      .addTo(mapRef.current);
    formPopupRef.current = popup;

    return () => {
      popup.remove();
      popupRoot.unmount();
      formPopupRef.current = null;
      formRootRef.current = null;
    };
  }, [newPlace]);

  useEffect(() => {
    if (!formRootRef.current || !newPlace) return;

    formRootRef.current.render(
      <NewPinForm
        currentUser={currentUser}
        newPlace={newPlace}
        onCreated={(pin) => {
          setPins((prev) => [...prev, pin]);
          setNewPlace(null);
        }}
      />
    );
  }, [newPlace, currentUser]);

  const handleLogout = () => {
    myStorage.removeItem('user');
    setCurrentUser(null);
  };

  return (
    <div className="App">
      <div className="top-bar">
          {currentUser ? (
            <div className="auth-buttons">
              <button className="auth-btn logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button className="auth-btn login" onClick={() => setShowLogin(true)}>
                Login
              </button>
              <button className="auth-btn register" onClick={() => setShowRegister(true)}>
                Register
              </button>
            </div>
          )}
      </div>
      <div ref={mapContainerRef} className="map-container" />
      {showLogin && (
        <Login onCancel={() => setShowLogin(false)} myStorage={myStorage} setCurrentUser={setCurrentUser} />
      )}
      {showRegister && (
        <Register onCancel={() => setShowRegister(false)} />
      )}
    </div>
  );
}


export default App
