import React, { useEffect, useState } from "react";

function Countries() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchCountries= async () => {
      try {
        const response = await fetch("https://xcountries-backend.labs.crio.do/all");
        
        const data = await response.json();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching data: ", error);
       
      }
    };

    fetchCountries();
  }, []);

  
  return (

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "20px",
          marginTop: "20px",
          maxHeight: "80vh",
          overflowY: "scroll",
          padding: "10px",
        }}
      >
        {countries.map((xcount) => (
          <div
            key={xcount.name}
            style={{
              backgroundColor: "#f7dfdfff",
              borderRadius: "10px",
              padding: "10px",
              boxShadow: "0 2px 5px #ff00",
              textAlign: "center",
            }}
          >
            <img
              src={xcount.flag}
              alt={`Flag of ${xcount.name}`}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "6px",
              }}
            />
            <p style={{ marginTop: "10px", fontWeight: "bold" }}>
              {xcount.name}
            </p>
          </div>
        ))}
      </div>
  );
}
export default Countries;
