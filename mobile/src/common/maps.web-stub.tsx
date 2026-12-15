// ตัวแทน react-native-maps สำหรับรันบนเว็บ (ดู metro.config.js) แสดงกล่องพิกัดแทนแผนที่จริง
import React from "react";
import { View, Text } from "react-native";

type Props = { style?: any; initialRegion?: { latitude: number; longitude: number }; region?: { latitude: number; longitude: number }; children?: React.ReactNode };

const MapView = ({ style, initialRegion, region }: Props) => {
  const r = region ?? initialRegion;
  return (
    <View style={[{ backgroundColor: "#e8f0e8", alignItems: "center", justifyContent: "center", borderRadius: 8, minHeight: 120 }, style]}>
      <Text style={{ color: "#476", fontSize: 13 }}>📍 แผนที่ (แสดงบนแอปมือถือ)</Text>
      {r ? <Text style={{ color: "#476", fontSize: 12 }}>{r.latitude.toFixed(4)}, {r.longitude.toFixed(4)}</Text> : null}
    </View>
  );
};

export const Marker = (_: any) => null;
export const PROVIDER_GOOGLE = "google";
export type MapPressEvent = any;
export default MapView;
