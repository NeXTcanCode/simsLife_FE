import React from 'react';import {Routes,Route,Navigate} from 'react-router-dom';import {useSelector} from 'react-redux';
import WorldPages from './pages/WorldPages';
import SimProfile from './pages/SimProfile';
import AuthPage from './pages/AuthPage';import Dashboard from './pages/Dashboard';
export default function App(){const token=useSelector(s=>s.auth.token);return <Routes><Route path="/login" element={token?<Navigate to="/"/>:<AuthPage/>}/><Route path="/register" element={token?<Navigate to="/"/>:<AuthPage registerMode/>}/><Route path="/" element={token?<Dashboard/>:<Navigate to="/login"/>}/><Route path="/sims" element={token?<WorldPages key="sims" kind="sims"/>:<Navigate to="/login"/>}/><Route path="/events" element={token?<WorldPages key="events" kind="events"/>:<Navigate to="/login"/>}/><Route path="/sims/:id" element={token?<SimProfile/>:<Navigate to="/login"/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes>;}
