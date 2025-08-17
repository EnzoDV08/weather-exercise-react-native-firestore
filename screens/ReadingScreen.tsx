import React, { useEffect, useState } from "react";
import { Button, StyleSheet, View, FlatList } from "react-native";
import ReadingCard from "../components/ReadingCard";
import { getAllDays } from "../services/FirestoreService";
import { DayWithId } from "../types";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

type RootStackParamList = { Home: undefined; Add: undefined };
type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function ReadingScreen({ navigation }: Props) {
  const [days, setDays] = useState<DayWithId[]>([]);

  useEffect(() => {
    (async () => setDays(await getAllDays()))();
  }, []);

  return (
    <View style={styles.container}>
      <Button title="Add Reading" onPress={() => navigation.navigate("Add")} />
      <FlatList
        data={days}
        keyExtractor={(d) => d.id}
        renderItem={({ item }) => <ReadingCard day={item} />}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { padding: 20, flex: 1 } });
