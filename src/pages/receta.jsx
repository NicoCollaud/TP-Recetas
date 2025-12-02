import React, { useState, useEffect } from "react";
import {
    Container, Typography, Alert, Grid, Card, CardMedia,
    CardContent, CardActions, Button, Chip, Stack, Box
} from "@mui/material";
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import { RecetaProvider } from "../contexts/RecetaContext";
import recetasData from "../data/recetas.json";
import { useNavigate } from "react-router-dom";

function RecetaPage() {
    const [listaRecetas, setListaRecetas] = useState([]);
    const [hasError, setError] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        try {
            if (Array.isArray(recetasData)) {
                setListaRecetas(recetasData);
            } else {
                setListaRecetas([]);
            }
        } catch (err) {
            setError(true);
        }
    }, []);

    const getDifficultyColor = (dificultad) => {
        switch (dificultad?.toLowerCase()) {
            case 'fácil': return 'success';
            case 'media': return 'warning';
            case 'difícil': return 'error';
            default: return 'default';
        }
    };

    return (
        <RecetaProvider>
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 5 }}>
                    Nuestras Recetas
                </Typography>

                {hasError && <Alert severity="error">Error cargando recetas</Alert>}

                {/* alignItems="stretch" es el valor por defecto en Grid, ayuda a igualar alturas */}
                <Grid container spacing={4} alignItems="stretch">
                    {listaRecetas.map((receta) => (
                        <Grid item key={receta.id} xs={12} sm={6} md={4}>
                            <Card
                                sx={{
                                    height: '100%',          // 1. Ocupa toda la altura de la grilla
                                    display: 'flex',         // 2. Flex para organizar verticalmente
                                    flexDirection: 'column',
                                    justifyContent: 'space-between', // Asegura que el footer quede abajo
                                    transition: '0.3s',
                                    '&:hover': { boxShadow: 6 }
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="200"             // 3. Altura fija para la imagen
                                    image={receta.imagen || "https://via.placeholder.com/300x200"}
                                    alt={receta.titulo}
                                    sx={{ objectFit: 'cover' }} // 4. Evita que la imagen se estire/deforme
                                />

                                {/* flexGrow: 1 hace que este bloque ocupe todo el espacio sobrante,
                                    empujando el botón hacia abajo */}
                                <CardContent sx={{ flexGrow: 1 }}>

                                    {/* Título con límite de líneas para evitar desniveles */}
                                    <Typography
                                        gutterBottom
                                        variant="h5"
                                        component="h2"
                                        sx={{
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2, // Máximo 2 líneas de título
                                            WebkitBoxOrient: 'vertical',
                                            minHeight: '3.2em'  // Reserva espacio fijo para el título
                                        }}
                                    >
                                        {receta.titulo}
                                    </Typography>

                                    <Stack direction="row" spacing={1} sx={{ mb: 2, mt: 1 }}>
                                        <Chip
                                            icon={<SignalCellularAltIcon />}
                                            label={receta.dificultad}
                                            color={getDifficultyColor(receta.dificultad)}
                                            size="small" variant="outlined"
                                        />
                                        <Chip
                                            icon={<AccessTimeIcon />}
                                            label={receta.tiempo}
                                            size="small" variant="outlined"
                                        />
                                    </Stack>

                                    <Box display="flex" alignItems="center" gap={1} color="text.secondary">
                                        <RestaurantMenuIcon fontSize="small" />
                                        <Typography variant="body2">
                                            {receta.porciones} porciones
                                        </Typography>
                                    </Box>
                                </CardContent>

                                {/* El botón siempre estará alineado al fondo de la tarjeta */}
                                <CardActions sx={{ p: 2, pt: 0 }}>
                                    <Button
                                        variant="contained"
                                        fullWidth
                                        // IMPORTANTE: Asegúrate de que diga '/recetas/' en plural si así está en tu Route
                                        onClick={() => navigate(`/recetas/${receta.id}`)}
                                    >
                                        Ver Receta
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </RecetaProvider>
    );
}

export default RecetaPage;