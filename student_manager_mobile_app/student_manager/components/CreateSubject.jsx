
import React,{useState} from "react";
import { Modal, View, Text, StyleSheet, Pressable,TextInput } from "react-native";
import { Button} from "react-native-paper";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Platform } from "react-native";


export default function CreateSubject({
  visible,
  onClose,
  newDate,
  setNewDate,
  showDatePicker,
  setShowDatePicker,
  onSaveSuccess
}) {

  const [subjectName, setSubjectName] = useState('');

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || newDate;
    setShowDatePicker(false);
    setNewDate(currentDate);
  };


  const formatDate = (date) =>{

  return date.toISOString().split("T")[0];

  }

  const saveSubject = async () =>{

    const formattedDate= formatDate(newDate);

    try{

  
    const response= await fetch("http://192.168.1.194:5001/subjects/create",{

      method: 'POST',
      headers: {"Content-Type" : "application/json"},
      body: JSON.stringify({
        subjectName,
        examDate: formattedDate
      }),
    });

      if(!response.ok){

        throw new Error("error saving subject!");

      }

      const data= await response.json();
      console.log("Subject saved",data);

      onSaveSuccess();

    }catch(error){

      console.error("error saving subject!!!",error);
    }

  }


  return (
    
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Add subject</Text>

          <Text style={styles.label}>Subject name</Text>
          <TextInput
            placeholder="Unesi naziv"
            style={styles.input}
            value={subjectName}
            onChangeText={setSubjectName}
          />

          <Text style={styles.label}>Date</Text>
          <Pressable onPress={() => setShowDatePicker(true)}>
            <View style={styles.input}>
              <Text style={{ fontSize: 16, color: "#333" }}>
                {newDate.toLocaleDateString()}
              </Text>
            </View>
          </Pressable>

          {showDatePicker && (
            <DateTimePicker
              value={newDate}
              mode="date"
              display={Platform.OS === "android" ? "calendar" : "inline"}
              onChange={onChangeDate}
            />
          )}

          <View style={styles.modalButtons}>
            <Button
              onPress={()=>saveSubject()}
              mode="contained"
              buttonColor="green"
              textColor="white"
              style={styles.modalButton}
            >
              Save
            </Button>

            <Button
              mode="outlined"
              buttonColor="white"
              textColor="grey"
              style={[styles.modalButton, styles.cancelButton]}
              onPress={onClose}
            >
              Cancel
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  modalButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 3,
    marginHorizontal: 5,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: "grey",
  },
});
