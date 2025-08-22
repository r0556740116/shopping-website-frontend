


import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Snackbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  Badge,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AuthModal from './components/AuthModal';
import { Divider } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiAlert from '@mui/material/Alert';
import WhatsAppButton from "./WhatsAppButton";









function App() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [pastOrders, setPastOrders] = useState([]);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const storedCart = localStorage.getItem('cart');
  const storedOrders = localStorage.getItem('orders');
  const [successOpen, setSuccessOpen] = useState(false);
  const [shippingAddress, setShippingAddress] = useState('');


 


  useEffect(() => {
    fetch('http://localhost:8080/api/items')
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error('שגיאה:', err));
  }, []);
  
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    const storedOrders = localStorage.getItem('orders');
    if (storedCart) setCartItems(JSON.parse(storedCart));
    if (storedOrders) setPastOrders(JSON.parse(storedOrders));
  }, []);
  
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);
  
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(pastOrders));
  }, [pastOrders]);
  


  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleAddToCart = (itemId) => {
    if (!user) {
      setSnackbar({ open: true, message: 'You must login to add to cart' });
      return;
    }
  
    fetch(`http://localhost:8080/api/orders/add-item?userEmail=${user.email}&itemId=${itemId}`, {
      method: 'POST',
    })
      .then(res => {
        if (res.ok) {
          setSnackbar({ open: true, message: 'The product has been added to an open order' });
          
          return fetch(`http://localhost:8080/api/orders/open-order?userEmail=${user.email}`);
        } else {
          setSnackbar({ open: true, message: 'Error adding product to order' });
        }
      })
      .then(res => res.json())
      .then(data => {
        setCartItems(data.items || []);
       
        setItems(prev =>
          prev.map(item =>
            item.id === itemId ? { ...item, stock: item.stock - 1 } : item
          )
        );
      })
      .catch(err => console.error(err));
  };
  
  

useEffect(() => {
  if (user) {
    fetch(`http://localhost:8080/api/favorites`, {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    })
      .then(res => res.json())
      .then(data => setFavorites(data.map(f => f.item))) 
      .catch(err => console.error(err));
  } else {
    setFavorites([]); 
  }
}, [user]);

  



  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);
  const toggleFavorite = (item) => {
    if (!user) {
      alert("You must be logged in to manage favorites");
      return;
    }
  
    const isAlreadyFavorite = favorites.some(fav => fav.id === item.id);
  
    if (isAlreadyFavorite) {
      fetch(`http://localhost:8080/api/favorites/${item.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      })
        .then(() => {
          setFavorites(favorites.filter(fav => fav.id !== item.id));
        })
        .catch(err => console.error(err));
    } else {
      fetch(`http://localhost:8080/api/favorites/${item.id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      })
        .then(() => {
          setFavorites([...favorites, item]);
        })
        .catch(err => console.error(err));
    }
  };
  

  
  const handleOpenCart = () => {
    if (!user) {
      setSnackbar({ open: true, message: 'You must log in to view the cart' });
      return;
    }
  
    fetch(`http://localhost:8080/api/orders/open-order?userEmail=${user.email}`)
      .then(res => {
        if (res.status === 204) {
          
          setCartItems([]);
        } else if (res.ok) {
          return res.json();
        } else {
          throw new Error('Error loading the order');
        }
      })
      .then(data => {
        if (data) {
          setCartItems(data.items || []);
        }
        setCartOpen(true);
      })
      .catch(err => {
        console.error(err);
        setSnackbar({ open: true, message: 'Error loading cart' });
      });
  };
  

  
  const handleRemoveFromCart = (itemId) => {
    fetch(`http://localhost:8080/api/orders/open-order/remove-item?userEmail=${user.email}&itemId=${itemId}`, {
      method: 'DELETE'
    })
    .then(res => {
      if (res.ok) {
        setSnackbar({ open: true, message: 'The product has been removed from the cart' });
        
        return fetch(`http://localhost:8080/api/orders/open-order?userEmail=${user.email}`);
      } else {
        setSnackbar({ open: true, message: 'Error deleting the product' });
        throw new Error('Failed to remove item');
      }
    })
    .then(res => res.json())
    .then(data => {
      setCartItems(data.items || []);
    })
    .catch(err => console.error(err));
  };
  

  const fetchPastOrders = () => {
    if (!user) return; 
  
    fetch(`http://localhost:8080/api/orders/my-orders?userEmail=${user.email}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch orders');
        return res.json();
      })
      .then(data => {
        setPastOrders(data);
        localStorage.setItem('orders', JSON.stringify(data)); 
      })
      .catch(err => {
        console.error('Error fetching orders:', err);
        setSnackbar({ open: true, message: 'Error loading orders' });
      });
  };


  const completeOrder = () => {
  if (!user) {
    setSnackbar({ open: true, message: 'You must be logged in to complete the order' });
    return;
  }

  // Check if the user entered a shipping address
  if (!shippingAddress.trim()) {
    setSnackbar({ open: true, message: 'Please enter a shipping address before completing the order' });
    return;
  }

  fetch(`http://localhost:8080/api/orders/complete?userEmail=${user.email}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      address: shippingAddress,
    }),
  })
    .then(res => {
      if (res.ok) {
        setSnackbar({ open: true, message: 'Order completed successfully' });
        setShippingAddress('');
        fetchPastOrders();
      } else {
        setSnackbar({ open: true, message: 'Error completing the order' });
      }
    })
    .catch(() => {
      setSnackbar({ open: true, message: 'Server error' });
    });
};

// const sortedOrders = [...orders].sort((a, b) => {
  
//   if (a.status === 'OPEN' || a.status === 'TEMP') return -1;
//   if (b.status === 'OPEN' || b.status === 'TEMP') return 1;
//   return 0; 
// });

const sortedOrders = [...pastOrders].sort((a, b) => {
  if (a.status === 'OPEN' || a.status === 'TEMP') return -1;
  if (b.status === 'OPEN' || b.status === 'TEMP') return 1;
  return 0; 
});

  
 



return (
  <div>
    {/* AppBar */}
    <AppBar position="fixed" sx={{ backgroundColor: '#000' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 'bold', cursor: 'pointer', lineHeight: 1.4 }}
            onClick={() => window.location.reload()}
          >
            Elegance Living
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontFamily: 'sans-serif', opacity: 0.7, ml: 5.5 }}
          >
            Luxury Home Furniture
          </Typography>
        </Box>

        
        {user && (
  <>
    <Typography sx={{ ml: 2 }}>Hello, {user.email}</Typography>

    <Button
      color="error"
      onClick={() => {
        if (window.confirm('Are you sure you want to delete your account?')) {
          fetch(`http://localhost:8080/api/auth/users/delete/${user.email}`, {
            method: 'DELETE',
          })
            .then(res => {
              if (res.ok) {
                setUser(null);
                setCartItems([]);
                setFavorites([]);
                setPastOrders([]);
                localStorage.removeItem('cart');
                localStorage.removeItem('orders');
                setSnackbar({ open: true, message: 'The account has been successfully deleted' });
              } else {
                setSnackbar({ open: true, message: 'Error deleting the account' });
              }
            })
            .catch(() => {
              setSnackbar({ open: true, message: 'Server error' });
            });
        }
      }}
      sx={{ ml: 2 }}
    >
      Delete Account
    </Button>
  </>
)}

{!user && (
  <Button color="inherit" sx={{ ml: 2 }} onClick={() => setAuthOpen(true)}>
    Login / Register
  </Button>
)}




        <Button 
  color="inherit" 
  onClick={() => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }}
>
catalog
</Button>
<Button color="inherit" onClick={handleOpenCart}>🛒 cart</Button>
       
        <Button color="inherit" onClick={() => {setOrdersOpen(true); fetchPastOrders(); }}>orders</Button>
        <Button color="inherit" onClick={() => setFavoritesOpen(true)}>favourites</Button>
        

        <Box sx={{ flexGrow: 1, maxWidth: 230 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search for a product..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            sx={{ backgroundColor: 'white', borderRadius: 1 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Toolbar>
    </AppBar>

    <Box
  sx={{
    height: '100vh',
    backgroundImage: 'url("https://www.hooseng.com/cdn/shop/files/efc8454eb4b004a34b4065fd7585b610_1800x1800.jpg?v=1699005742")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    textAlign: 'center',
    p: 2
  }}
></Box>


    {/* חלון התחברות */}
    <AuthModal
      open={authOpen}
      onClose={() => setAuthOpen(false)}
      onLogin={(loggedUser) => {
        setUser(loggedUser);
        setAuthOpen(false);
      }}
    />


<Typography
  variant="h4"  
  align="center"
  sx={{
    color: '#6b5e4f',  
    fontWeight: 'bold',
    fontFamily: 'Arial, sans-serif',
    letterSpacing: '0.1em',  
    mt: 3,  
    mb: 3, 
  }}
  id="catalog"
>
catalog
</Typography>


<Container maxWidth={false} sx={{ mt: 4 }}>

  <Grid container spacing={3} justifyContent="center">
    {filteredItems.length === 0 ? (
      <Typography variant="h6" align="center" sx={{ width: '100%', mt: 2 }}>
        No matching results      </Typography>
    ) : (
      filteredItems.map((item) => (
          <Grid item xs={12} sm={6} md={5} key={item.id}>
            <Card
  sx={{
    width: 280,
    height: 350,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    boxShadow: 3,
    '&:hover': {
      transform: 'scale(1.05)',
      boxShadow: 6,
    },
  }}
>


        
            <IconButton
              onClick={() => toggleFavorite(item)}
              sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}
            >
              {favorites.some((fav) => fav.id === item.id) ? (
                <FavoriteIcon sx={{ color: 'error.main' }} />
              ) : (
                <FavoriteIcon sx={{ color: 'white', stroke: 'red', strokeWidth: 1 }} />
              )}
            </IconButton>
            <Box
              sx={{
                height: 180,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#f5f5f5',
              }}
            >
              <CardMedia
                component="img"
                image={item.photo_url}
                alt={item.title}
                sx={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" noWrap>{item.title}</Typography>
              <Typography>price: ${item.price.toFixed(2)}</Typography>
              <Typography color={item.stock > 0 ? 'green' : 'error'}>
                {item.stock > 0 ? `in stock: ${item.stock}` : 'Out of stock'}
              </Typography>
            </CardContent>
           
            <Button
  variant="contained"
  onClick={() => handleAddToCart(item.id)}
  fullWidth
  sx={{
    mt: 2,
    mt: 'auto',
    backgroundColor: '#d9cfc3', 
    color: '#333',
    '&:hover': {
      backgroundColor: '#c8beb3', 
    },
  }}
  
>
 add to cart</Button>

          </Card>

        </Grid>
      ))
    )}
  </Grid>
</Container>


    {/* Drawer מועדפים */}
    <Drawer anchor="right" open={favoritesOpen} onClose={() => setFavoritesOpen(false)}>
      <Box sx={{ width: 300, padding: 2 }}>
        <Typography variant="h6" gutterBottom>my favourites</Typography>
        {favorites.length === 0 ? (
          <Typography>There are no products in favorites</Typography>
        ) : (
          <List>
            {favorites.map((item) => (
              <ListItem key={item.id} alignItems="flex-start">
                <Card sx={{ width: '100%' }}>
                  <CardMedia
                    component="img"
                    height="100"
                    image={item.photo_url}
                    alt={item.title}
                    sx={{ objectFit: 'contain', backgroundColor: '#f5f5f5' }}
                  />
                  <CardContent>
                    <Typography variant="h6">{item.title}</Typography>
                    <Typography>price: ${item.price.toFixed(2)}</Typography>
                    <Typography color={item.stock > 0 ? 'green' : 'error'}>
                      {item.stock > 0 ? `in stock: ${item.stock}` : 'Out of stock'}
                    </Typography>
                  </CardContent>
                </Card>
                {/* <IconButton onClick={() => handleRemoveFromCart(item.id)}>
                  <DeleteIcon />
                </IconButton> */}
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Drawer>

    
<Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
  <Box sx={{ width: 300, padding: 2 }}>
    <Typography variant="h6" gutterBottom>my cart</Typography>
    {cartItems.length === 0 ? (
      <Typography>The cart is empty</Typography>
    ) : (
      <>
        <List>
          {cartItems.map((item, idx) => (
            <ListItem
              key={idx}
              secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => handleRemoveFromCart(item.id)}>
                  <DeleteIcon color="error" />
                </IconButton>
              }
            >
              <Card sx={{ display: 'flex', width: '100%' }}>
                <CardMedia
                  component="img"
                  image={item.photo_url}
                  alt={item.title}
                  sx={{ width: 80, height: 80, objectFit: 'contain', marginRight: 2 }}
                />
                <CardContent sx={{ padding: '8px', flexGrow: 1 }}>
                  <Typography variant="subtitle1" noWrap>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary">price: ${item.price.toFixed(2)}</Typography>
                  <Typography variant="body2" color={item.stock > 0 ? 'green' : 'error'}>
                    {item.stock > 0 ? `in stock: ${item.stock}` : 'Out of stock'}
                  </Typography>
                </CardContent>
              </Card>
            </ListItem>
          ))}
        </List>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" align="center">
        Total payable: ${cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
        </Typography>

        <TextField
  label="Shipping Address"
  variant="outlined"
  fullWidth
  value={shippingAddress}
  onChange={(e) => setShippingAddress(e.target.value)}
  error={!shippingAddress.trim()} // אדום אם ריק
  helperText={!shippingAddress.trim() ? "You must enter a shipping address before completing the order" : ""}
  sx={{ mb: 2, mt: 2 }}
/>


        <Button fullWidth variant="contained" color="success" onClick={completeOrder}>
        Termination and payment🧾
        </Button>
      </>
    )}
  </Box>
</Drawer>


           



          
{/* <Drawer anchor="left" open={ordersOpen} onClose={() => setOrdersOpen(false)}>
  <Box sx={{ width: 350, padding: 2 }}>
    <Typography variant="h6" gutterBottom>previous orders</Typography>
    {pastOrders.length === 0 ? (
      <Typography>No previous orders</Typography>
    ) : (
      pastOrders.map((order) => (
        <Box 
          key={order.id} 
          sx={{ 
            my: 2, 
            border: '1px solid #ccc', 
            borderRadius: 2, 
            p: 2, 
            bgcolor: order.status === 'TEMP' ? '#d4edda' : '#fafafa'

          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          order number: {order.id}
          </Typography>
          <Typography variant="body2" color="text.secondary">
          date: {new Date(order.orderDate).toLocaleString('he-IL')}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
          status: {order.status}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
          Shipping address: {order.address || 'not entered'}
          </Typography>
          <Divider sx={{ mb: 1 }} />
          {order.items.map((item, i) => (
            <Box 
              key={i} 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                mb: 1 
              }}
            >
              <img 
                src={item.photo_url} 
                alt={item.title} 
                style={{ width: 50, height: 50, objectFit: 'contain', marginRight: 12, borderRadius: 4 }} 
              />
              <Box>
                <Typography variant="body1">{item.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  ${item.price.toFixed(2)}
                </Typography>
              </Box>
            </Box>
          ))}
          <Divider />
          <Typography variant="h6" sx={{ mt: 1, fontWeight: 'bold' }}>
          Total to be paid: ${order.totalPrice.toFixed(2)}
          </Typography>
        </Box>
      ))
    )}
  </Box>
</Drawer> */}
<Drawer anchor="left" open={ordersOpen} onClose={() => setOrdersOpen(false)}>
  <Box sx={{ width: 350, padding: 2 }}>
    <Typography variant="h6" gutterBottom>previous orders</Typography>
    {sortedOrders.length === 0 ? (
      <Typography>No previous orders</Typography>
    ) : (
      sortedOrders.map((order) => (
        <Box 
          key={order.id} 
          sx={{ 
            my: 2, 
            border: '1px solid #ccc', 
            borderRadius: 2, 
            p: 2, 
            bgcolor: order.status === 'TEMP' ? '#d4edda' : '#fafafa'
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
            order number: {order.id}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            date: {new Date(order.orderDate).toLocaleString('he-IL')}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            status: {order.status}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Shipping address: {order.address || 'not entered'}
          </Typography>
          <Divider sx={{ mb: 1 }} />
          {order.items.map((item, i) => (
            <Box 
              key={i} 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                mb: 1 
              }}
            >
              <img 
                src={item.photo_url} 
                alt={item.title} 
                style={{ width: 50, height: 50, objectFit: 'contain', marginRight: 12, borderRadius: 4 }} 
              />
              <Box>
                <Typography variant="body1">{item.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  ${item.price.toFixed(2)}
                </Typography>
              </Box>
            </Box>
          ))}
          <Divider />
          <Typography variant="h6" sx={{ mt: 1, fontWeight: 'bold' }}>
            Total to be paid: ${order.totalPrice.toFixed(2)}
          </Typography>
        </Box>
      ))
    )}
  </Box>
</Drawer>



    {/* Snackbar */}
    <Snackbar
      open={snackbar.open}
      autoHideDuration={3000}
      onClose={() => setSnackbar({ ...snackbar, open: false })}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <MuiAlert
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        severity="success"
        sx={{ width: '100%' }}
        elevation={6}
        variant="filled"
      >
        {snackbar.message}
      </MuiAlert>
    </Snackbar>

    <WhatsAppButton />
   


  </div>
);
   <script>src="https://cdn.enable.co.il/licenses/enable-L467909qjl5gxzri-0825-72868/init.js"</script>

}


 export default App; 