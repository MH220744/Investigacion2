import React, { useEffect, useState } from "react";
import { ViroARScene, ViroText, ViroButton } from "@viro-community/react-viro";
import axios from "axios";

export default function SensorARScene() {
  const [sensors, setSensors] = useState([]);

  const loadData = async () => {
    try {
      const res = await axios.get("http://10.0.2.2:3000/sensors");
      setSensors(res.data);
    } catch (error) {
      console.log("Error cargando sensores:", error);
    }
  };

  const refreshData = async () => {
    try {
      const res = await axios.get("http://10.0.2.2:3000/refresh");
      setSensors(res.data);
    } catch (error) {
      console.log("Error refrescando sensores:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <ViroARScene>
      {sensors.map((s, i) => (
        <ViroText
          key={s.id}
          text={`Ubicación: ${s.ubicacion}\nTemp: ${s.temperatura}°C\nHumedad: ${s.humedad}%`}
          position={[0, i * 0.5, -2]}
          style={{ fontSize: 30, color: "blue" }}
        />
      ))}

      <ViroButton
        source={require("./refresh_icon.png")} // ícono de refrescar (necesitas agregar una imagen en tu carpeta)
        position={[0, -1, -2]}
        height={0.3}
        width={0.3}
        onClick={refreshData}
      />
    </ViroARScene>
  );
}
