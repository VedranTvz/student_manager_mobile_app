import React, { useState } from 'react'
import { TouchableOpacity, StyleSheet, View, Text, ScrollView, Button, Dimensions } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import * as Sharing from 'expo-sharing';
const { width: SCREEN_WIDTH} = Dimensions.get('window');
import Checkbox from 'expo-checkbox';

const FileSystemPicker = () => {
  const [files, setFile] = useState([]);
  const [selected, setSelected] = useState([]);

  const pickFile = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({ multiple: true });
      if (!res.canceled) {
        const filesData = res.assets;
        setFile(prevFiles => [...prevFiles, ...filesData]);
        console.log("File uploaded:", filesData.map(f => f.name));
      }
    } catch (err) {
      console.log("Error opening a file picker", err);
    }
  }

  const openFile = async (uri) => {

    if (!(await Sharing.isAvailableAsync())) {

      console.log('Sharing not available on this device');
      return;
    }

    await Sharing.shareAsync(uri);
  };

  const toggleSelect = (index) => {
    setSelected(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const removeSelected = () => {
    setFile(prev => prev.filter((_, i) => !selected.includes(i)));
    setSelected([]);
  };

  return (

   <View style={{ flex: 1, padding: 10 }}>
    
    {selected.length > 0 && (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, justifyContent: 'space-around' }}>
    <Button title="Remove Selected" onPress={removeSelected} color="#ff4d4d" />

    {selected.length === 1 && (
      
      <View style={{ marginLeft: 10 }}>
        <Button 
          title="Open" 
          onPress={() => {
            const file = files[selected[0]].uri;
            openFile(file);
          }} 
          color="green"
        />
      </View>
    )}

    {selected.length > 1 && (
      <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>
        <Checkbox
          value={selected.length === files.length}
          onValueChange={(newValue) => {
            if (newValue) {
              setSelected(files.map((_, i) => i)); 
            } else {
              setSelected([]); 
            }
          }}
        />
        <Text style={{marginLeft: 6}}>Select All</Text>
      </View>
    )}
  </View>
  )}

      <TouchableOpacity style={styles.box} onPress={pickFile} activeOpacity={0.9}>
        <ScrollView contentContainerStyle={files.length === 0 ? styles.placeholderContainer : null} style={{ flex: 1 }}>
          {files.length > 0 ? (
            files.map((file, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => toggleSelect(i)}
                style={[styles.fileItem, selected.includes(i) && styles.selected]}
              >
                <Text style={styles.fileText}>📑 {file.name}</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.placeholder}>📑 Upload your documents here</Text>
          )}
        </ScrollView>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 10,
    width: SCREEN_WIDTH *0.9
  },
  fileItem: {
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  selected: {
    backgroundColor: '#d0eaff',
  },
  fileText: {
    fontSize: 16,
  },
  placeholder: {
    fontSize: 16,
    color: '#555',
    alignSelf: 'center',
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginBottom: 10,
    width: "90%",
    alignSelf: "center",
  }
})

export default FileSystemPicker;
