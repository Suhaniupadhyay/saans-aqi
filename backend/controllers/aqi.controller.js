export const getAQI = (req, res) => {
    const { lat, lng } = req.query;
  
    res.json({
      aqi: 98,
      category: "Moderate",
      pm25: 65
    });
  };
  