import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
    Container, Typography, CardMedia, CardContent, 
    Box, Chip, Divider, List, ListItem, ListItemText, 
    ListItemIcon, Button, Grid, Paper, Alert, Skeleton
} from '@mui/material';

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalDiningIcon from '@mui/icons-material/LocalDining';

import recetasData from "../data/recetas.json"; 

function RecetaById() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [receta, setReceta] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Buscamos la receta comparando ID (convertido a string por seguridad)
        const found = recetasData.find(r => r.id.toString() === id);
        setReceta(found);
        setLoading(false);
    }, [id]);

    if (loading) {
        return <Container sx={{ py: 5 }}><Skeleton variant="rectangular" height={300} /></Container>;
    }

    if (!receta) {
        return (
            <Container sx={{ py: 5, textAlign: 'center' }}>
                <Alert severity="warning" sx={{ mb: 2 }}>Receta no encontrada</Alert>
                <Button variant="outlined" onClick={() => navigate('/receta')}>Volver</Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Button 
                startIcon={<ArrowBackIcon />} 
                onClick={() => navigate(-1)} 
                sx={{ mb: 2 }}
            >
                Volver
            </Button>

            <Paper elevation={3} sx={{ overflow: 'hidden', borderRadius: 2 }}>
                <CardMedia
                    component="img"
                    height="400"
                    image={receta.imagen}
                    alt={receta.titulo}
                    sx={{ objectFit: 'cover' }}
                />

                <CardContent sx={{ p: { xs: 2, md: 4 } }}>
                    {/* Categoría */}
                    <Typography variant="overline" color="primary" fontWeight="bold">
                        {receta.categoria?.toUpperCase()}
                    </Typography>

                    <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                        {receta.titulo}
                    </Typography>
                    
                    <Typography variant="body1" color="text.secondary" paragraph sx={{ fontStyle: 'italic' }}>
                        {receta.descripcion}
                    </Typography>

                    {/* Chips de info */}
                    <Stack direction="row" spacing={1} sx={{ mb: 4, mt: 2 }} flexWrap="wrap" useFlexGap>
                        <Chip icon={<AccessTimeIcon />} label={receta.tiempoPreparacion} color="primary" variant="outlined" />
                        <Chip icon={<SignalCellularAltIcon />} label={receta.dificultad} color="warning" variant="outlined" />
                        <Chip icon={<RestaurantMenuIcon />} label={`${receta.porciones} Porciones`} variant="outlined" />
                    </Stack>

                    <Divider />

                    <Grid container spacing={4} sx={{ mt: 1 }}>
                        {/* Columna Ingredientes */}
                        <Grid item xs={12} md={5}>
                            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LocalDiningIcon color="primary"/> Ingredientes
                            </Typography>
                            <List dense>
                                {receta.ingredientes.map((ing, index) => (
                                    <ListItem key={index} divider={index !== receta.ingredientes.length - 1}>
                                        <ListItemText 
                                            primary={ing.nombre} 
                                            secondary={`${ing.cantidad} ${ing.unidad}`}
                                            primaryTypographyProps={{ fontWeight: 'medium' }}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Grid>

                        {/* Columna Pasos */}
                        <Grid item xs={12} md={7}>
                            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
                                <CheckCircleIcon color="primary"/> Preparación
                            </Typography>
                            <List>
                                {receta.pasos.map((paso, index) => (
                                    <ListItem key={index} alignItems="flex-start">
                                        <ListItemIcon sx={{ minWidth: 35 }}>
                                            <Box 
                                                sx={{ 
                                                    bgcolor: 'primary.main', 
                                                    color: 'white', 
                                                    width: 24, 
                                                    height: 24, 
                                                    borderRadius: '50%', 
                                                    display: 'flex', 
                                                    alignItems: 'center', 
                                                    justifyContent: 'center',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'bold'
                                                }}
                                            >
                                                {index + 1}
                                            </Box>
                                        </ListItemIcon>
                                        <ListItemText 
                                            primary={paso} 
                                            primaryTypographyProps={{ variant: 'body1', sx: { lineHeight: 1.6 } }}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Grid>
                    </Grid>
                </CardContent>
            </Paper>
        </Container>
    );
}

// Helper simple para Stack si no importaste Stack arriba
import { Stack } from '@mui/material';

export default RecetaById;