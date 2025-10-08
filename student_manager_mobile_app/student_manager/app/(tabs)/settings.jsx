import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import FileSystemPicker from '../../components/FileSystemPicker';

export default function SettingsScreen() {

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={{ flex: 1 }}>
          
        
          <View style={styles.header}>
            <TouchableOpacity style={styles.premiumButton} onPress={() => console.log("Upgrade to premium!")}>
              <View style={styles.premiumContent}>
                <FontAwesome name="diamond" size={18} color="white" />
                <Text style={styles.premiumText}>Upgrade to Premium</Text>
              </View>
            </TouchableOpacity>
          </View>

      
          <View style={styles.content}>
            <FileSystemPicker />
          </View>

        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end', 
    paddingHorizontal: 20,
    paddingTop: 20, 
  },

  premiumButton: {
    backgroundColor: '#000000ff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center', 
  },

  premiumText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 5, 
  },

  content: {
    flex: 1,
    alignItems: 'center',
    marginTop: 20,
  }
});
