// import React from 'react';
// import { Drawer, Box, Typography, Divider } from '@mui/material';

// export default function OrdersDrawer({ open, setOpen, pastOrders }) {
//   return (
//     <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
//       <Box sx={{ width: 350, padding: 2 }}>
//         <Typography variant="h6" gutterBottom>הזמנות קודמות</Typography>
//         {pastOrders.length === 0 ? (
//           <Typography>אין הזמנות קודמות</Typography>
//         ) : (
//           pastOrders.map((order) => (
//             <Box key={order.id} sx={{ my: 2, border: '1px solid #ccc', borderRadius: 2, p: 2, bgcolor: '#fafafa' }}>
//               <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>הזמנה מס׳: {order.id}</Typography>
//               <Typography variant="body2" color="text.secondary">תאריך: {new Date(order.orderDate).toLocaleString('he-IL')}</Typography>
//               <Typography variant="body2" sx={{ mb: 1 }}>סטטוס: {order.status}</Typography>
//               <Typography variant="body2" sx={{ mb: 1 }}>כתובת למשלוח: {order.address || 'לא הוזנה'}</Typography>
//               <Divider sx={{ mb: 1 }} />
//               {order.items.map((item, i) => (
//                 <Box key={i} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
//                   <img src={item.photo_url} alt={item.title} style={{ width: 50, height: 50, objectFit: 'contain', marginRight: 12, borderRadius: 4 }} />
//                   <Box>
//                     <Typography variant="body1">{item.title}</Typography>
//                     <Typography variant="body2" color="text.secondary">${item.price.toFixed(2)}</Typography>
//                   </Box>
//                 </Box>
//               ))}
//               <Divider />
//               <Typography variant="h6" sx={{ mt: 1, fontWeight: 'bold' }}>סה"כ לתשלום: ₪{order.totalPrice.toFixed(2)}</Typography>
//             </Box>
//           ))
//         )}
//       </Box>
//     </Drawer>
//   );
// }
