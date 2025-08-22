// import React, { useEffect, useState } from 'react';
// import { Grid, Card, CardMedia, CardContent, Typography, Button, IconButton, Box } from '@mui/material';
// import FavoriteIcon from '@mui/icons-material/Favorite';
// import { Divider } from '@mui/material';

// export default function Catalog({ user, setSnackbar }) {
//   const [items, setItems] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [cartItems, setCartItems] = useState([]);
//   const [favorites, setFavorites] = useState([]);

//   useEffect(() => {
//     fetch('http://localhost:8080/api/items')
//       .then(res => res.json())
//       .then(data => setItems(data))
//       .catch(err => console.error('שגיאה:', err));
//   }, []);

//   useEffect(() => {
//     if (user) {
//       fetch(`http://localhost:8080/api/favorites`, {
//         headers: { Authorization: `Bearer ${user.token}` }
//       })
//         .then(res => res.json())
//         .then(data => setFavorites(data.map(f => f.item)))
//         .catch(err => console.error(err));
//     } else {
//       setFavorites([]);
//     }
//   }, [user]);

//   const filteredItems = items.filter(item =>
//     item.title.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleAddToCart = (itemId) => {
//     if (!user) {
//       setSnackbar({ open: true, message: 'עליך להתחבר כדי להוסיף לעגלה' });
//       return;
//     }

//     fetch(`http://localhost:8080/api/orders/add-item?userEmail=${user.email}&itemId=${itemId}`, { method: 'POST' })
//       .then(res => {
//         if (res.ok) {
//           setSnackbar({ open: true, message: 'המוצר נוסף להזמנה פתוחה' });
//           return fetch(`http://localhost:8080/api/orders/open-order?userEmail=${user.email}`);
//         } else {
//           setSnackbar({ open: true, message: 'שגיאה בהוספת מוצר להזמנה' });
//         }
//       })
//       .then(res => res.json())
//       .then(data => {
//         setCartItems(data.items || []);
//         setItems(prev => prev.map(item => item.id === itemId ? { ...item, stock: item.stock - 1 } : item));
//       })
//       .catch(err => console.error(err));
//   };

//   const toggleFavorite = (item) => {
//     if (!user) {
//       alert("You must be logged in to manage favorites");
//       return;
//     }

//     const isAlreadyFavorite = favorites.some(fav => fav.id === item.id);

//     if (isAlreadyFavorite) {
//       fetch(`http://localhost:8080/api/favorites/${item.id}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${user.token}` }
//       })
//         .then(() => setFavorites(favorites.filter(fav => fav.id !== item.id)))
//         .catch(err => console.error(err));
//     } else {
//       fetch(`http://localhost:8080/api/favorites/${item.id}`, {
//         method: "POST",
//         headers: { Authorization: `Bearer ${user.token}` }
//       })
//         .then(() => setFavorites([...favorites, item]))
//         .catch(err => console.error(err));
//     }
//   };

//   return (
//     <Grid container spacing={3} justifyContent="center">
//       {filteredItems.length === 0 ? (
//         <Typography variant="h6" align="center" sx={{ width: '100%', mt: 2 }}>
//           אין תוצאות מתאימות
//         </Typography>
//       ) : (
//         filteredItems.map((item) => (
//           <Grid item xs={12} sm={6} md={5} key={item.id}>
//             <Card sx={{ width: 280, height: 350, display: 'flex', flexDirection: 'column', position: 'relative', transition: 'transform 0.3s ease, box-shadow 0.3s ease', boxShadow: 3, '&:hover': { transform: 'scale(1.05)', boxShadow: 6 } }}>
//               <IconButton onClick={() => toggleFavorite(item)} sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}>
//                 {favorites.some((fav) => fav.id === item.id) ? (
//                   <FavoriteIcon sx={{ color: 'error.main' }} />
//                 ) : (
//                   <FavoriteIcon sx={{ color: 'white', stroke: 'red', strokeWidth: 1 }} />
//                 )}
//               </IconButton>
//               <Box sx={{ height: 180, display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
//                 <CardMedia component="img" image={item.photo_url} alt={item.title} sx={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
//               </Box>
//               <CardContent sx={{ flexGrow: 1 }}>
//                 <Typography variant="h6" noWrap>{item.title}</Typography>
//                 <Typography>מחיר: ${item.price.toFixed(2)}</Typography>
//                 <Typography color={item.stock > 0 ? 'green' : 'error'}>
//                   {item.stock > 0 ? `במלאי: ${item.stock}` : 'אזל במלאי'}
//                 </Typography>
//               </CardContent>
//               <Button variant="contained" onClick={() => handleAddToCart(item.id)} fullWidth sx={{ mt: 'auto', backgroundColor: '#d9cfc3', color: '#333', '&:hover': { backgroundColor: '#c8beb3' } }}>
//                 הוסף לעגלה
//               </Button>
//             </Card>
//           </Grid>
//         ))
//       )}
//     </Grid>
//   );
// }
