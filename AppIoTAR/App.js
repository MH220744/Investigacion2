import React from "react";
import { ViroARSceneNavigator } from "@viro-community/react-viro";
import SensorARScene from "./SensorARScene";

export default function App() {
  return (
    <ViroARSceneNavigator
      initialScene={{ scene: SensorARScene }}
      style={{ flex: 1 }}
    />
  );
}
