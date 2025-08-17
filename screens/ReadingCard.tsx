import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { listenToReadings } from "../services/FirestoreServices";
import { DayWithId, ReadingWithId } from "../types";

export default function ReadingCard({ day }: { day: DayWithId }) {
  const [readings, setReadings] = useState<ReadingWithId[]>([]);

  useEffect(() => {
    if (!day?.id) return;
    const unsub = listenToReadings(day.id, setReadings);
    return unsub;
  }, [day?.id]);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        <Feather name={day.icon as any} size={28} color="black" />
        {"  " + day.name + "  "}
        <Feather name={day.icon as any} size={28} color="black" />
      </Text>

      <View style={styles.readingsBlock}>
        {readings.length === 0 ? (
          <Text>No readings yet.</Text>
        ) : (
          readings.map((r) => (
            <View style={styles.readingBubble} key={r.id}>
              <Text style={styles.readingText}>{r.temp}</Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: 20, backgroundColor: "white", borderRadius: 10, padding: 20 },
  title: { textAlign: "center", fontSize: 28, fontWeight: "bold" },
  readingsBlock: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 20 },
  readingBubble: { paddingVertical: 5, paddingHorizontal: 10, backgroundColor: "black", borderRadius: 10 },
  readingText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
