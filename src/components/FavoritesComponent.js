// // בתוך רכיב React שבו יש state של favorites
// import { useState, useEffect } from "react";

// function FavoritesComponent({ user }) {
//   const [favorites, setFavorites] = useState([]);

//   // פונקציה לשליפת מועדפים מהשרת
//   const fetchFavorites = async () => {
//     try {
//       const res = await fetch("http://localhost:8080/api/favorites", {
//         headers: {
//           "Authorization": `Bearer ${localStorage.getItem("token")}`, // אם את משתמשת ב-JWT
//         },
//       });
//       if (res.ok) {
//         const data = await res.json();
//         setFavorites(data);
//       }
//     } catch (err) {
//       console.error("Failed to fetch favorites:", err);
//     }
//   };

//   useEffect(() => {
//     fetchFavorites();
//   }, []);

//   // פונקציה להוספה או הסרה ממועדפים
//   const toggleFavorite = async (itemId) => {
//     const isFavorite = favorites.some(fav => fav.item.id === itemId);

//     try {
//       const res = await fetch(
//         `http://localhost:8080/api/favorites/${itemId}`,
//         { method: isFavorite ? "DELETE" : "POST",
//           headers: {
//             "Authorization": `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       );

//       if (res.ok) {
//         // עדכון רשימת מועדפים בלוקאלי
//         setFavorites(prev => {
//           if (isFavorite) {
//             return prev.filter(fav => fav.item.id !== itemId);
//           } else {
//             // אם הוספנו, פשוט מביאים מחדש את הרשימה מהשרת
//             fetchFavorites();
//             return prev;
//           }
//         });
//       } else {
//         console.error("Failed to toggle favorite:", await res.text());
//       }
//     } catch (err) {
//       console.error("Error toggling favorite:", err);
//     }
//   };

//   return (
//     <div>
//       {/* דוגמה להצגת מוצרים עם כפתור מועדפים */}
//       {favorites.map(fav => (
//         <div key={fav.item.id}>
//           <span>{fav.item.title}</span>
//           <button onClick={() => toggleFavorite(fav.item.id)}>
//             {favorites.some(f => f.item.id === fav.item.id) ? "💖" : "🤍"}
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default FavoritesComponent;
