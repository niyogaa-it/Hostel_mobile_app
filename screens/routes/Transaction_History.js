import moment from "moment";
import { MaterialIcons } from "@expo/vector-icons";
import react, { useState } from "react";
import React, { useEffect, useContext } from "react";
import {
  StyleSheet,
  Image,
  SafeAreaView,
  View,
  Dimensions,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  useWindowDimensions,
  TouchableOpacity,
  Linking,
  Platform,
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import getEmergency from "../../query/get_emergency";
import helpers from "../../mics/helpers";
import { useNavigation } from "@react-navigation/native";
import getTransactionHistory from "../../query/get_transaction_history";
import * as FileSystem from "expo-file-system";
import WebView from "react-native-webview";

export default function Emergency(props) {
  const navigation = useNavigation();
  const [downloadLink, setDownloadLink] = useState("");
  const [supported, setSupport] = useState(false);
  const downloadReceipt = async (url) => {
    let downloadUrl = "https://api.ranimeyyammaihostel.org/public/" + url;

    // if (Platform.OS == "android") {
    //   downloadLink =
    //     "https://drive.google.com/viewerng/viewer?embedded=true&url=" +
    //     downloadLink;
    // }

    let supportedDoc = await Linking.canOpenURL(downloadUrl);
    setSupport(supportedDoc);
    if (supportedDoc) {
      setDownloadLink(downloadUrl);
      // await Linking.openURL(downloadLink);
      // await FileSystem.getContentUriAsync(downloadLink);
    } else {
      alert("unable to open pdf file");
    }
    // const fileUri = "https://www.africau.edu/images/default/sample.pdf"; // Replace with your PDF URL
    // const downloadResumable = FileSystem.createDownloadResumable(
    //   fileUri,
    //   `${FileSystem.documentDirectory}receipt.pdf`,
    //   {},
    //   (downloadProgress) => {
    //     const progress =
    //       downloadProgress.totalBytesWritten /
    //       downloadProgress.totalBytesExpectedToWrite;

    //     console.log(progress);
    //     console.log(downloadProgress);
    //   }
    // );

    // try {
    //   const result = await downloadResumable.downloadAsync();
    //   if (result && result.status === 200) {
    //     console.log("Downloaded successfully:", result.uri);
    //     await Linking.openURL('https://www.africau.edu/images/default/sample.pdf');
    //    // navigation.navigate("PdfReader");
    //   } else {
    //     console.error("Download failed");
    //   }
    // } catch (error) {
    //   console.error("Download error:", error);
    // }
    // const fileUri = "https://www.africau.edu/images/default/sample.pdf"; // Replace with your PDF URL
    // const fileInfo = await FileSystem.downloadAsync(
    //   fileUri,
    //   `${FileSystem.documentDirectory}receipt.pdf`
    // );

    // if (fileInfo.status === 200) {
    //   console.log("Downloaded successfully:", fileInfo.uri);
    // } else {
    //   console.error("Download failed");
    // }
  };

  moment.locale("en");
  // const navigation = useNavigation();
  const [listOfLeaves, onChangeLeave] = react.useState([]);
  const [isEvennt, onCHangeEvent] = react.useState(false);
  useEffect(() => {
    getData();
    const willFocusSubscription = props.navigation.addListener("focus", () => {
      getData();
    });

    return willFocusSubscription;
  }, []);
  function getData() {
    getTransactionHistory().then((data) => {
      console.log("Transaction History", JSON.stringify(data));
      if (data.status === 200) {
        var res = data.data[0].plan_details;
        if (res != undefined) {
          onChangeLeave(res);
          onCHangeEvent(true);
        }

        // onChangeLeave(res);
        // onCHangeEvent(true);
      } else {
        console.log("error");
        alert(data.message);
      }
    });
  }
  return (
    <View
      style={{
        marginTop: 0,
        height: "100%",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Header />
      <Sub_header title="Transaction History" />
      <ScrollView style={{ height: "auto" }}>
        {listOfLeaves.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="receipt-long" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No transactions yet</Text>
          </View>
        ) : (
          listOfLeaves.map((item, key) => (
            <View key={key} style={styles.cardContainer}>
              {/* Card Header with Transaction ID and Amount */}
              <View style={styles.cardHeader}>
                <View style={styles.headerLeft}>
                  <MaterialIcons name="receipt" size={24} color="#5F1E6A" />
                  <Text style={styles.transactionId}>#{item.id}</Text>
                </View>
                <Text style={styles.amountText}>₹{item.amount}</Text>
              </View>

              {/* Payment ID */}
              <View style={styles.detailRow}>
                <MaterialIcons name="credit-card" size={16} color="#666" />
                <Text style={styles.detailLabel}>Payment ID:</Text>
                <Text style={styles.detailValue}>{item.payment_id}</Text>
              </View>

              {/* Date */}
              <View style={styles.detailRow}>
                <MaterialIcons name="access-time" size={16} color="#666" />
                <Text style={styles.detailLabel}>Paid On:</Text>
                <Text style={styles.detailValue}>
                  {item.created_at == null
                    ? "N/A"
                    : moment(item.created_at).format("DD MMM YYYY, hh:mm A")}
                </Text>
              </View>

              {/* Payment Type Badge */}
              <View style={styles.detailRow}>
                <MaterialIcons
                  name={item.type == "Offline" ? "store" : "language"}
                  size={16}
                  color="#666"
                />
                <Text style={styles.detailLabel}>Payment Type:</Text>
                <View
                  style={[
                    styles.typeBadge,
                    item.type == "Offline"
                      ? styles.offlineBadge
                      : styles.onlineBadge,
                  ]}
                >
                  <Text style={styles.typeBadgeText}>
                    {item.type == "Offline" ? "Offline" : "Online"}
                  </Text>
                </View>
              </View>

              {/* Download Receipt Button */}
              {item.send_to_student == "sendto" ? (
                <TouchableOpacity
                  style={styles.receiptButton}
                  onPress={() => downloadReceipt(item.invoice_name)}
                >
                  <MaterialIcons
                    name="file-download"
                    size={18}
                    color="#5F1E6A"
                  />
                  <Text style={styles.receiptButtonText}>Download Receipt</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ))
        )}
        {supported ? (
          <View style={styles.webviewContainer}>
            <WebView source={{ uri: downloadLink }} style={{ flex: 1 }} />
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  // Empty state
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    marginTop: 16,
  },

  // Card container
  cardContainer: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },

  // Card header
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  transactionId: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 8,
  },
  amountText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5F1E6A",
  },

  // Detail rows
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 13,
    color: "#666",
    marginLeft: 8,
    marginRight: 6,
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 13,
    color: "#333",
    flex: 1,
  },

  // Type badge
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  onlineBadge: {
    backgroundColor: "#E8F5E9",
  },
  offlineBadge: {
    backgroundColor: "#FFF3E0",
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#333",
    textTransform: "uppercase",
  },

  // Receipt button
  receiptButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#5F1E6A",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  receiptButtonText: {
    color: "#5F1E6A",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },

  // WebView container
  webviewContainer: {
    height: 500,
    marginHorizontal: 15,
    marginVertical: 10,
    borderRadius: 12,
    overflow: "hidden",
  },
});
