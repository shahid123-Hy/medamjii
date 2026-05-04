import React, { useState, useEffect } from "react";
import kiss from './assets/kiss.mp4';
import jump from './assets/jump.mp4';


const App = () => {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const quotes = [
    "Are you really sure? 😢",
    "Saaanu!! Soch lo ek baar aur 😏",
    "Itna attitude theek nahi hai madam 😜",
    "Dil tod diya tumne 💔",
    "Oyeee ab daba bhi do yrrr",
    "SaaNu Please!!",
    "Pat jao ab to yrr!!",
    "Kab tak bao khaogi!",
    "Maan bhi lo ab!!",
    "Last chance... warna main ro dunga 😭",
    
  ];

  // Quotes loop
  // useEffect(() => {
  //   let interval;
  //   if (noCount >= 2) {
  //     interval = setInterval(() => {
  //       setQuoteIndex((prev) => (prev + 1) % quotes.length);
  //     }, 2000);
  //   }
  //   return () => clearInterval(interval);
  // }, [noCount]);

 const handleNo = () => {
  setNoCount((prev) => prev + 1);

  if (noCount >= 1) {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  }
};

  return (
    <div style={styles.container}>
      
      {/* Background Video */}
     <video
  autoPlay
  loop
  muted
  playsInline
  style={styles.video}
  key={accepted ? "video2" : "video1"}
>
  <source src={accepted ? kiss : jump} type="video/mp4" />
</video>

      {/* Overlay */}
      <div style={styles.overlay}>
        <div style={styles.head}>
        <h1 style={styles.heading}>
          {accepted
            ? "Wooooo!! I love you Medam jii ❤️"
            : "Saniya Me Apko Acha Lagta Hun Na!"}
        </h1>

        {!accepted && (
          <>
        <div style={styles.buttonContainer}>
             <button
  onClick={() => setAccepted(true)}
  style={{
    ...styles.yesBtn,
    transform: `scale(${Math.min(1 + noCount * 0.15, 2)})`,
  }}
>
  YES
</button>

           <button style={styles.noBtn} onClick={handleNo}>
  {noCount === 0
    ? "No"
    : noCount === 1
    ? "Are you sure?"
    : quotes[quoteIndex]}
</button>
        </div>

           
          </>
        )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    position: "relative",
    overflow: "hidden",
  },
  video: {
    position: "absolute",
    width: "50%",
    height: "50%",
    top: "0",
    left:"25%",
    objectFit: "cover",
    zIndex: 5,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    textAlign: "center",
    background: "white",
    padding: "20px",
  },
  head : {
   position: "absolute",
   display:"flex",
   flexDirection: "column",
   justifyContent : "center",
   alignItems : "center",
   top: "50%",
   width : "50%",
   padding: "10px"
  },
  heading: {
    fontSize: "24px",
    marginBottom: "10px",
    color :"black"
  },
  yesBtn: {
    backgroundColor: "#22c55e",
    color: "white",
    fontSize: "40px",
    padding: "5px 20px",
    border: "none",
    borderRadius: "10px",
    
    marginBottom: "10px",
     transition: "all 0.3s ease",
  },
  noBtn: {
    backgroundColor: "#ef4444",
    
    color: "white",
    fontSize: "14px",
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    zIndex: 2,
  },
  buttonContainer: {
  marginTop: "20px",
  display: "flex",
  flexDirection: "column", // 👈 important
  alignItems: "center",
  gap: "15px", // 👈 spacing between buttons
},
  quote: {
    marginTop: "15px",
    fontSize: "16px",
    color :"black"
  },
};

export default App;