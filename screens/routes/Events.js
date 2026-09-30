import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable
} from "react-native";
import Header from "../components/Header";
import Sub_header from "../components/Sub_header";
import getEvents from "../../query/get_events";
import Moment from "moment";
import LoadingSrc from "../components/LoadingSrc";
import ImageViewerModal from "../components/ImageViewerModal";
import { SafeAreaView } from "react-native-safe-area-context";
function Events() {
  Moment.locale("en");
  const [listOfEvents, onChangeNumber] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("active");
  const [selectedImageUri, setSelectedImageUri] = useState(null);
  useEffect(() => {
    eventsApiCall();
  }, []);

  const eventsApiCall = () => {
    setLoading(true);
    getEvents().then((data) => {
      setLoading(false);
      if (data.status === 200) {
        var res = data.result_data;
        onChangeNumber(res);
        // onCHangeEvent(true);
      } else {
        setLoading(false);
        alert(data.message);
      }
    });
  };

  const renderEvent = (item) => (
    <View key={item.id || item.event_id || item.event_start_date} style={styles.eventCard}>
      <View style={styles.dateBadge}>
        <Text style={styles.dateText}>
          {Moment(item?.event_start_date).format("DD\nMMM")}
        </Text>
      </View>

      <View style={styles.eventContent}>
        <Pressable
          style={styles.eventImageButton}
          onPress={() => setSelectedImageUri(item?.image_url)}
          accessibilityRole="button"
          accessibilityLabel={`View ${item?.event_name || "event"} image`}
        >
          <Image
            style={styles.eventImage}
            loadingIndicatorSource={{
              uri: "https://miro.medium.com/max/882/1*8NJgObmgEVhNWVt3poeTaA.gif",
            }}
            source={{ uri: item?.image_url }}
          />
        </Pressable>
        <Text style={styles.eventTitle} numberOfLines={2}>
          {item?.event_name}
        </Text>
        <Text style={styles.eventDescription}>{item?.des}</Text>
      </View>
    </View>
  );

  return loading ? (
    <LoadingSrc />
  ) : (
    <SafeAreaView
      style={{
        flex:1,
        backgroundColor: "#fff",
      }}
    >
      <Header />
      <Sub_header title="Events" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={{
            backgroundColor: "#601d6a",
            flexDirection: "row",
            height: 50,
            justifyContent: "space-around",
          }}
        >
          <View style={tab == "active" ? styles.active_tab : null}>
            <Pressable
              style={[{ justifyContent: "center" }]}
              onPress={() => {
                setTab("active");
              }}
            >
              <Text style={[styles.text]}>Past</Text>
            </Pressable>
          </View>
          <View style={tab == "past" ? styles.active_tab : null}>
            <Pressable
              style={[{ justifyContent: "center" }]}
              onPress={() => {
                setTab("past");
              }}
            >
              <Text style={[styles.text]}>Upcoming</Text>
            </Pressable>
          </View>
        </View>
        <View>
          {listOfEvents
            .filter((item) =>
              tab === "active"
                ? Moment(item?.event_start_date).isSameOrBefore(Moment.now())
                : Moment(item?.event_start_date).isSameOrAfter(Moment.now())
            )
            .map(renderEvent)}
        </View>
      </ScrollView>
      <ImageViewerModal
        visible={Boolean(selectedImageUri)}
        imageUri={selectedImageUri}
        onClose={() => setSelectedImageUri(null)}
      />
    </SafeAreaView>
  );
}

export default Events;

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 24,
  },
  eventCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 16,
    columnGap: 16,
  },
  dateBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#601d6a",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  dateText: {
    color: "white",
    fontSize: 11,
    lineHeight: 13,
    fontWeight: "bold",
    textAlign: "center",
  },
  eventContent: {
    flex: 1,
    minWidth: 0,
    alignItems: "stretch",
  },
  eventImage: {
    width: "100%",
    aspectRatio: 16 / 9,
    borderRadius: 12,
  },
  eventImageButton: {
    width: "100%",
  },
  eventTitle: {
    width: "100%",
    fontSize: 18,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 4,
    fontWeight: "bold",
    flexShrink: 1,
  },
  eventDescription: {
    width: "100%",
    fontSize: 13,
    lineHeight: 18,
    flexShrink: 1,
  },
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
    //   padding: 5,
    //   width:"70%",
  },
  lsubabel: {
    fontSize: 12,
    letterSpacing: 0.2,
    // fontWeight: '500',
    //   padding: 5,
    //   width:"70%",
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
  active_tab: {
    borderColor: "#fff",
    borderBottomWidth: 5,
    height: 50,
  },
});

//
//
//
//
//
//
//
//
