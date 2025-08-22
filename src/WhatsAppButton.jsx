import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const phoneNumber = "972548466380"; // עדכני למספר שלך
  const message = "שלום, אשמח לקבל מידע נוסף!";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
  href={whatsappLink}
  target="_blank"
  rel="noopener noreferrer"
  style={{
    position: "fixed",
    bottom: "20px",
    right: "20px",
    backgroundColor: "transparent", // שקוף, בלי צבע רקע
    color: "#25D366", // צבע וואצאפ לאייקון
    borderRadius: "0", // בלי עיגול מסביב
    width: "auto",
    height: "auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "32px", // גודל האייקון
    boxShadow: "none", // ללא צל
    zIndex: 1000,
    cursor: "pointer",
  }}
>
  <FaWhatsapp />
</a>

    // <a
    //   href={whatsappLink}
    //   target="_blank"
    //   rel="noopener noreferrer"
    //   style={{
    //     position: "fixed",
    //     bottom: "20px",
    //     right: "20px",
    //     backgroundColor: "#25D366",
    //     color: "white",
    //     borderRadius: "50%",
    //     width: "60px",
    //     height: "60px",
    //     display: "flex",
    //     alignItems: "center",
    //     justifyContent: "center",
    //     fontSize: "30px",
    //     boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    //     zIndex: 1000,
    //     cursor: "pointer",
    //   }}
    // >
    //   <FaWhatsapp />
    // </a>
  );
};

export default WhatsAppButton;
