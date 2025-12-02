import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { 
  AppBar, Toolbar, Typography, Button, IconButton, 
  Menu, MenuItem, Box, Container, Avatar, Tooltip 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import RestaurantIcon from '@mui/icons-material/Restaurant'; // Icono temporal para el logo

import './App.css';
import RecetaPage from './pages/receta';
import ObjectsPage from './pages/objects';
import LoginPage from './pages/login';
import DashboardPage from './pages/dashboard';
import { useAuth } from './contexts/AuthContext';
import RecetaById from './pages/recetaById';
// --- 1. Componente Navbar separado para limpieza y funcionalidad ---
function Navbar({ isAuthenticated, user }) {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const navigate = useNavigate();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  // Definimos las rutas y si deben mostrarse
  const navItems = [
    { label: 'Objects', path: '/objects', show: true, color: '#007bff' },
    { label: 'Receta', path: '/receta', show: true, color: '#28a745' },
    { label: 'Login', path: '/login', show: !isAuthenticated, color: '#6c757d' },
    { label: 'Dashboard', path: '/dashboard', show: isAuthenticated, color: '#ff9800' },
  ];

  return (
    <AppBar position="static" sx={{ backgroundColor: '#f5f5f5', color: '#333', mb: 3 }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          
          {/* --- LOGO (Versión Escritorio) --- */}
          {/* Cambia <RestaurantIcon /> por <img src="tu_logo.png" ... /> */}
          <RestaurantIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: '#28a745' }} />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: '#333',
              textDecoration: 'none',
            }}
          >
            MI APP
          </Typography>

          {/* --- MENÚ HAMBURGUESA (Versión Móvil) --- */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              keepMounted
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {navItems.map((item) => (
                item.show && (
                  <MenuItem key={item.label} onClick={() => {
                    navigate(item.path);
                    handleCloseNavMenu();
                  }}>
                    <Typography textAlign="center">{item.label}</Typography>
                  </MenuItem>
                )
              ))}
            </Menu>
          </Box>

          {/* --- LOGO (Versión Móvil - Centrado) --- */}
          <RestaurantIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1, color: '#28a745' }} />
          <Typography
            variant="h5"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              color: '#333',
              textDecoration: 'none',
            }}
          >
            MI APP
          </Typography>

          {/* --- ENLACES DE NAVEGACIÓN (Versión Escritorio) --- */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 2 }}>
            {navItems.map((item) => (
              item.show && (
                <Button
                  key={item.label}
                  onClick={() => navigate(item.path)}
                  sx={{ 
                    my: 2, 
                    color: 'white', 
                    display: 'block',
                    backgroundColor: item.color, // Usamos tus colores originales
                    '&:hover': { opacity: 0.9, backgroundColor: item.color }
                  }}
                >
                  {item.label}
                </Button>
              )
            ))}
          </Box>

          {/* --- USUARIO / AVATAR --- */}
          {isAuthenticated && (
            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Configuración">
                <Box display="flex" alignItems="center" gap={1}>
                    <Typography sx={{ display: { xs: 'none', sm: 'block' }, color: '#333', fontWeight: 'bold' }}>
                        {user?.username}
                    </Typography>
                    <IconButton sx={{ p: 0 }}>
                        {/* Puedes cambiar src por user.avatarUrl */}
                        <Avatar alt={user?.username} src="/static/images/avatar/2.jpg" />
                    </IconButton>
                </Box>
              </Tooltip>
            </Box>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

// --- 2. Componente Principal App ---
function App() {
  // Obtenemos el estado de autenticación aquí para pasarlo al Navbar
  const { isAuthenticated, user } = useAuth();

  return (
    <Router>
      <div>
        <Navbar isAuthenticated={isAuthenticated} user={user} />
        
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/objects" element={<ObjectsPage />} />
          <Route path="/receta" element={<RecetaPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* 2. CORRECCIÓN AQUÍ: Cambia <recetaById/> por <RecetaById /> */}
          <Route path="/recetas/:id" element={<RecetaById />} />
          
        </Routes>
      </div>
    </Router>
  )
}

export default App;