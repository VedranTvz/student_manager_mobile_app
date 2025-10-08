import { useEffect, useRef, useState } from 'react';
import { useSubjects } from '../utils/SubjectContext';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, Dimensions, ScrollView, Platform } from 'react-native';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Checkbox } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Dropdown from 'react-native-input-select';
import { getSubjectStatus } from '../utils/status';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const Filter = ({ visible, onClose, onApplyFilter }) => {
  const { subjects } = useSubjects();
  const slideAnim = useRef(new Animated.Value(-SCREEN_HEIGHT)).current;
  const [isMounted, setIsMounted] = useState(visible);
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isStartPickerVisible, setStartPickerVisible] = useState(false);
  const [isEndPickerVisible, setEndPickerVisible] = useState(false);

  const parseExamDate = (str) => {
    if (!str) return null;
    const [day, month, year] = str.split(".");
    return new Date(`${year}-${month}-${day}T00:00:00`);
  };

  const formatDate = (date) => {
    if (!date) return "";
    const d = date.getDate(); 
    const m = date.getMonth() + 1; 
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
  };

  const subjectOptions = subjects.map(s => ({
    label: s.subject_name,
    value: s.id
  }));

  const toggleStatus = statusValue => {
    setSelectedStatuses(prev =>
      prev.includes(statusValue) ? prev.filter(s => s !== statusValue) : [...prev, statusValue]
    );
  };

  useEffect(() => {
    if (visible) {
      setIsMounted(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -SCREEN_HEIGHT,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setIsMounted(false));
    }
  }, [visible]);

  if (!isMounted) return null;

  const applyFilter = () => {
    const filtered = subjects.filter(subject => {
      const matchSubject = selectedSubjects.length === 0 || selectedSubjects.includes(subject.id);
      const statusColor = getSubjectStatus(subject.exam_date);
      let statusCode;
      if (statusColor === '#4CAF50') statusCode = 1;
      else if (statusColor === '#FF9800') statusCode = 2;
      else if (statusColor=== '#F44336') statusCode = 3;

      const matchStatus = selectedStatuses.length === 0 || selectedStatuses.includes(statusCode);
      const examDate = subject.exam_date ? parseExamDate(subject.exam_date) : null;
      let matchDate = true;
      if (startDate && examDate < startDate) matchDate = false;
      if (endDate && examDate > endDate) matchDate = false;
      return matchSubject && matchStatus && matchDate;
    });

    onApplyFilter(filtered);
    onClose();
  };

  const resetFilter = () => {
    setSelectedSubjects([]);
    setSelectedStatuses([]);
    setStartDate(null);
    setEndDate(null);
  };

  return (
    <Modal visible={true} transparent animationType="none" onRequestClose={onClose}>
      <View style={styles.overlay}>
        {/* Wrapper koji daje margin top i bottom */}
        <View style={styles.wrapper}>
          <Animated.View style={[styles.container, { transform: [{ translateX: slideAnim }] }]}>
            <SafeAreaView style={{ flex: 1 }}>
              <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
                <Text style={styles.title}>Filter Subjects</Text>

                <Dropdown
                  label="Choose a subject"
                  options={subjectOptions}
                  selectedValue={selectedSubjects}
                  isMultiple={true}
                  enableSelectAll={true}  
                  onValueChange={(val) => setSelectedSubjects(val)}
                  primaryColor={'blue'}
                  dropdownStyle={{ height: SCREEN_HEIGHT * 0.07 }}
                />

                <View style={{ marginTop: 20 }}>
                  <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleStatus(1)}>
                    <Checkbox status={selectedStatuses.includes(1) ? 'checked' : 'unchecked'} color='blue' />
                    <Text>More than 14 days</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleStatus(2)}>
                    <Checkbox status={selectedStatuses.includes(2) ? 'checked' : 'unchecked'} color='blue' />
                    <Text>Between 7 and 14 days</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.checkboxRow} onPress={() => toggleStatus(3)}>
                    <Checkbox status={selectedStatuses.includes(3) ? 'checked' : 'unchecked'} color='blue' />
                    <Text>Less than 7 days</Text>
                  </TouchableOpacity>
                </View>

                <View style={{ marginTop: 20 }}>
                  <TouchableOpacity onPress={() => setStartPickerVisible(true)} style={styles.datePicker}>
                    <Text>{startDate ? formatDate(startDate) : "Select Start Date"}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => setEndPickerVisible(true)} style={styles.datePicker}>
                    <Text>{endDate ? formatDate(endDate) : "Select End Date"}</Text>
                  </TouchableOpacity>
                </View>

                <DateTimePickerModal
                  isVisible={isStartPickerVisible}
                  mode="date"
                  display={Platform.OS === "android" ? "calendar" : "inline"}
                  onConfirm={(date) => {
                    setStartPickerVisible(false);
                    setStartDate(date);
                  }}
                  onCancel={() => setStartPickerVisible(false)}
                />

                <DateTimePickerModal
                  isVisible={isEndPickerVisible}
                  mode="date"
                  display={Platform.OS === "android" ? "calendar" : "inline"}
                  onConfirm={(date) => {
                    setEndPickerVisible(false);
                    setEndDate(date);
                  }}
                  onCancel={() => setEndPickerVisible(false)}
                />

                <TouchableOpacity style={styles.applyButton} onPress={applyFilter}>
                  <Text style={{ color: 'white', textAlign: 'center' }}>Apply Filter</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.resetButton} onPress={resetFilter}>
                  <Text style={{ color: 'grey', textAlign: 'center' }}>Reset Filter</Text>
                </TouchableOpacity>
              </ScrollView>
            </SafeAreaView>
          </Animated.View>
        </View>

        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, flexDirection: 'row' },
  backdrop: { flex: 1 },
  wrapper: {
    flex: 1,
    marginTop: SCREEN_HEIGHT * 0.08, 
    marginBottom: SCREEN_HEIGHT * 0.2, 
  },
  container: {
    width: '130%',
    height: '100%', 
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 20, 
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  title: { 
    fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center'
  },
  checkboxRow:{
    flexDirection: 'row', alignItems: 'center', marginBottom: 10 
  },
  applyButton: {
    backgroundColor: 'blue', padding: 10, borderRadius: 8, marginTop: 20 
  },
  resetButton: {
    backgroundColor: 'white', padding: 10, borderRadius: 8, marginTop: 10, borderColor: 'grey', borderWidth: 1
  },
  datePicker: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: 'white',
  }
});

export default Filter;
