import { SafeAreaProvider } from "react-native-safe-area-context";
import "./global.css";
import { View, Text, StatusBar } from "react-native";
import MainNavigator from "./scripts/navigation/MainNavigator";
import { Provider } from "react-redux";
import { store } from "./scripts/redux/store";
import { SnackbarProvider } from "./scripts/GlobalComponents/Snackbar";

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <SnackbarProvider>
          <StatusBar hidden />
          <MainNavigator />
        </SnackbarProvider>
      </Provider>
    </SafeAreaProvider>
  );
}
