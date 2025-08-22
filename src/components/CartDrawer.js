// import React, { useState, useEffect } from 'react';
// import { Drawer, Box, Typography, List, ListItem, IconButton, Card, CardMedia, CardContent, Divider, Button, TextField } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';

// export default function CartDrawer({ open, setOpen, user, setSnackbar }) {
//   const [cartItems, setCartItems] = useState([]);
//   const [shippingAddress, setShippingAddress] = useState('');

//   useEffect(() => {
//     if (!user) return;
//     fetch(`http://localhost:8080/api/orders/open-order?userEmail=${user.email}`)
//       .then(res => res.json())
//       .then(data => setCartItems(data.items || []))
//       .catch(err => console.error(err));
//   }, [open, user]);

//   const handleRemoveFromCart = (itemId) => {
//     fetch(`http://localhost:8080/api/orders/open-order/remove-item?userEmail=${user.email}&itemId=${itemId}`, { method: 'DELETE' })
//       .then(res => {
//         if (res.ok) {
//           setSnackbar({ open: true, message: 'המוצר הוסר מהעגלה' });
//           return fetch(`http://localhost:8080/api/orders/open-order?userEmail=${user.email}`);
//         } else {
//           setSnackbar({ open: true, message: 'שגיאה במחיקת המוצר' });
//         }
//       })
//       .then(res => res.json())
//       .then(data => setCartItems(data.items || []))
//       .catch(err => console.error(err));
//   };

//   const completeOrder = () => {
//     fetch(`http://localhost:8080/api/orders/complete?userEmail=${user.email}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ address: shippingAddress })
//     })
//       .then(res => {
//         if (res.ok) setSnackbar({ open: true, message: 'ההזמנה הושלמה בהצלחה' });
//         setShippingAddress('');
//       })
//       .catch(() => setSnackbar({ open: true, message: 'שגיאה בשרת' }));
//   };

//   return (
//     <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
//       <Box sx={{ width: 300, padding: 2 }}>
//         <Typography variant="h6" gutterBottom>העגלה שלי</Typography>
//         {cartItems.length === 0 ? (
//           <Typography>העגלה ריקה</Typography>
//         ) : (
//           <>
//             <List>
//               {cartItems.map((item, idx) => (
//                 <ListItem key={idx} secondaryAction={<IconButton edge="end" aria-label="delete" onClick={() => handleRemoveFromCart(item.id)}><DeleteIcon color="error" /></IconButton>}>
//                   <Card sx={{ display: 'flex', width: '100%' }}>
//                     <CardMedia component="img" image={item.photo_url} alt={item.title} sx={{ width: 80, height: 80, objectFit: 'contain', marginRight: 2 }} />
//                     <CardContent sx={{ padding: '8px', flexGrow: 1 }}>
//                       <Typography variant="subtitle1" noWrap>{item.title}</Typography>
//                       <Typography variant="body2" color="text.secondary">מחיר: ${item.price.toFixed(2)}</Typography>
//                       <Typography variant="body2" color={item.stock > 0 ? 'green' : 'error'}>
//                         {item.stock > 0 ? `במלאי: ${item.stock}` : 'אזל במלאי'}
//                       </Typography>
//                     </CardContent>
//                   </Card>
//                 </ListItem>
//               ))}
//             </List>
//             <Divider sx={{ my: 2 }} />
//             <Typography variant="h6" align="center">סה"כ לתשלום: ${cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</Typography>
//             <TextField label="כתובת למשלוח" variant="outlined" fullWidth value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} sx={{ mb: 2, mt: 2 }} />
//             <Button fullWidth variant="contained" color="success" onClick={completeOrder}>סיום ותשלום 🧾</Button>
//           </>
//         )}
//       </Box>
//     </Drawer>
//   );
// }
