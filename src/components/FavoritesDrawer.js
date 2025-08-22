// import React from 'react';
// import { Drawer, Box, Typography, List, ListItem, IconButton, Card, CardMedia, CardContent } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';

// export default function FavoritesDrawer({ open, setOpen, favorites, handleRemoveFavorite }) {
//   return (
//     <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
//       <Box sx={{ width: 300, padding: 2 }}>
//         <Typography variant="h6" gutterBottom>המועדפים שלי</Typography>
//         {favorites.length === 0 ? (
//           <Typography>אין מוצרים במועדפים</Typography>
//         ) : (
//           <List>
//             {favorites.map((item) => (
//               <ListItem key={item.id} alignItems="flex-start">
//                 <Card sx={{ width: '100%' }}>
//                   <CardMedia component="img" height="100" image={item.photo_url} alt={item.title} sx={{ objectFit: 'contain', backgroundColor: '#f5f5f5' }} />
//                   <CardContent>
//                     <Typography variant="h6">{item.title}</Typography>
//                     <Typography>מחיר: ${item.price.toFixed(2)}</Typography>
//                     <Typography color={item.stock > 0 ? 'green' : 'error'}>
//                       {item.stock > 0 ? `במלאי: ${item.stock}` : 'אזל במלאי'}
//                     </Typography>
//                   </CardContent>
//                 </Card>
//                 <IconButton onClick={() => handleRemoveFavorite(item.id)}>
//                   <DeleteIcon />
//                 </IconButton>
//               </ListItem>
//             ))}
//           </List>
//         )}
//       </Box>
//     </Drawer>
//   );
// }
