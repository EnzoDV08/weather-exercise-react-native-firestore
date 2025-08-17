import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { addReading, createDay, getAllDays } from "../services/FirestoreService";
import { DayWithId } from "../types";

export default function AddScreen() {
  const [temperature, setTemp] = useState("");
  const [time, setTime] = useState("");
  const [selectedDay, setSelectedDay] = useState<string>("");
  const [days, setDays] = useState<DayWithId[]>([]);

  useEffect(() => {
    (async () => {
      const ds = await getAllDays();
      setDays(ds);
      if (ds[0]) setSelectedDay(ds[0].id);
    })();
  }, []);

  const handleCreation = async () => {
    if (!selectedDay) return Alert.alert("Pick a day");
    if (!temperature || !time) return Alert.alert("Enter temperature and time");
    await addReading(selectedDay, { temp: Number(temperature), time, createdAt: Date.now() });
    setTemp(""); setTime("");
    Alert.alert("Reading added!");
  };

  // helper to create the day ID the brief mentions (e.g. "1234")
  const quickCreateDay = async () => {
    if (!selectedDay) return;
    await createDay(selectedDay, { name: "Monday", icon: "sun", createdAt: Date.now() });
    Alert.alert("Day created", selectedDay);
  };

  return (
    <View style={styles.container}>
      <Picker
        style={styles.inputField}
        selectedValue={selectedDay}
        onValueChange={(val) => setSelectedDay(val.toString())}
      >
        {days.length === 0 ? (
          <>
            <Picker.Item label="No days yet — create one with the button below" value="" />
          </>
        ) : (
          days.map((d) => <Picker.Item key={d.id} label={d.name} value={d.id} />)
        )}
      </Picker>

      <TouchableOpacity style={[styles.button, { backgroundColor: "#444" }]} onPress={quickCreateDay}>
        <Text style={styles.buttonText}>Create Day (uses selected value as ID)</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.inputField}
        placeholder="Temperature"
        keyboardType="numeric"
        onChangeText={setTemp}
        value={temperature}
      />

      <TextInput
        style={styles.inputField}
        placeholder="Time (e.g. 10:00)"
        onChangeText={setTime}
        value={time}
      />

      <TouchableOpacity style={styles.button} onPress={handleCreation}>
        <Text style={styles.buttonText}>Add Reading</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  inputField: { borderWidth: 2, borderColor: "black", marginTop: 15, padding: 10 },
  button: { backgroundColor: "black", padding: 15, marginTop: 30 },
  buttonText: { textAlign: "center", color: "white" },
});
