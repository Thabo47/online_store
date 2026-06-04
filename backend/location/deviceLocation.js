import * as Location from "expo-location";

export const getCurrentDeviceLocation = async () => {
  const permission = await Location.requestForegroundPermissionsAsync();

  if (permission.status !== "granted") {
    return { status: "denied", location: null };
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced
  });

  return {
    status: "ready",
    location: {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude
    }
  };
};
