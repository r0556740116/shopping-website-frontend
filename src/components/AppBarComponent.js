// import React from 'react';
// import { AppBar, Toolbar, Typography, Button, Box, TextField, InputAdornment } from '@mui/material';
// import SearchIcon from '@mui/icons-material/Search';

// export const AppBarComponent = ({ user, setUser, setAuthOpen, setCartOpen, setFavoritesOpen, setOrdersOpen, setSnackbar }) => {

//   return (
//     <AppBar position="fixed" sx={{ backgroundColor: '#000' }}>
//       <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//         <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
//           <Typography variant="h4" sx={{ fontWeight: 'bold', cursor: 'pointer', lineHeight: 1.4 }} onClick={() => window.location.reload()}>
//             Elegance Living
//           </Typography>
//           <Typography variant="subtitle1" sx={{ fontFamily: 'sans-serif', opacity: 0.7, ml: 5.5 }}>
//             Luxury Home Furniture
//           </Typography>
//         </Box>

//         {user ? (
//           <>
//             <Typography sx={{ ml: 2 }}>Hello, {user.email}</Typography>
//             <Button
//               color="error"
//               onClick={() => {
//                 if (window.confirm('האם אתה בטוח שברצונך למחוק את החשבון שלך?.')) {
//                   fetch(`http://localhost:8080/api/auth/users/delete/${user.email}`, { method: 'DELETE' })
//                     .then(res => {
//                       if (res.ok) {
//                         setUser(null);
//                         setSnackbar({ open: true, message: 'החשבון נמחק בהצלחה' });
//                       } else {
//                         setSnackbar({ open: true, message: 'שגיאה במחיקת החשבון' });
//                       }
//                     })
//                     .catch(() => setSnackbar({ open: true, message: 'שגיאה בשרת' }));
//                 }
//               }}
//               sx={{ ml: 2 }}
//             >
//               Delete Account
//             </Button>
//           </>
//         ) : (
//           <Button color="inherit" sx={{ ml: 2 }} onClick={() => setAuthOpen(true)}>
//             Login / Register
//           </Button>
//         )}

//         <Button color="inherit" onClick={() => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })}>קטלוג</Button>
//         <Button color="inherit" onClick={() => setCartOpen(true)}>🛒 עגלה</Button>
//         <Button color="inherit" onClick={() => setOrdersOpen(true)}>הזמנות</Button>
//         <Button color="inherit" onClick={() => setFavoritesOpen(true)}>מועדפים</Button>

//         <Box sx={{ flexGrow: 1, maxWidth: 230 }}>
//           <TextField
//             fullWidth
//             variant="outlined"
//             placeholder="Search for a product..."
//             size="small"
//             sx={{ backgroundColor: 'white', borderRadius: 1 }}
//             InputProps={{
//               startAdornment: (
//                 <InputAdornment position="start">
//                   <SearchIcon />
//                 </InputAdornment>
//               ),
//             }}
//           />
//         </Box>
//       </Toolbar>
//     </AppBar>
//   );
// };
