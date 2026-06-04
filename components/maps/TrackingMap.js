import MapView, { Marker, Polyline } from "react-native-maps";
import { maseruRoute } from "@/backend/maps/route";

export const TrackingMap = ({ destination, driverLocation }) => (
  <MapView
    style={{ height: 320 }}
    initialRegion={{
      latitude: -29.3154,
      longitude: 27.4864,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02
    }}
  >
    <Marker coordinate={destination} title="Delivery point" />
    <Marker coordinate={driverLocation} title="Driver" pinColor="green" />
    <Polyline coordinates={maseruRoute} strokeWidth={4} strokeColor="#0B4FB3" />
  </MapView>
);
