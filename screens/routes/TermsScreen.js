import {
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import WebView from "react-native-webview";
import { SafeAreaView } from "react-native-safe-area-context";

function TermsConditions() {

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Terms & Conditions" />
      <View style={{ flex: 1 }}>
        <WebView
          source={{
            uri: "https://api.ranimeyyammaihostel.org/public/attendance/Terms_and_conditions_rmh.html",
          }}
          style={{ flex: 1 }}
          startInLoadingState={true}
          onShouldStartLoadWithRequest={(request) => {
            return request.url.startsWith("https://api.ranimeyyammaihostel.org/public/attendance/Terms_and_conditions_rmh.html");
          }}
          renderLoading={() => (
            <View style={styles.loading}>
              <ActivityIndicator size="large" color="#0000ff" />
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

export default TermsConditions;

const styles = StyleSheet.create({
  container: {
    //  flex: 4,
    flexDirection: "column",
  },
  field: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  row: {
    paddingHorizontal: 20,
    paddingTop: 10,
    height: 45,
    marginBottom: 1,
    marginTop: 1,
    backgroundColor: "#fff",
    width: "100%",

    paddingVertical: 5,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 32,
    borderRadius: 10,
    elevation: 1,
    backgroundColor: "#601d6a",
    margin: 8,
  },
  label: {
    marginBottom: 2,
    fontSize: 14,
    letterSpacing: 0.2,
    fontWeight: "500",
  },
  lsubabel: {
    fontSize: 12,
    letterSpacing: 0.2,
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  input: {
    height: 40,
    margin: 10,
    borderWidth: 0,
    padding: 10,
    backgroundColor: "#e6e6e6",
    borderRadius: 0,
  },
  loading:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
