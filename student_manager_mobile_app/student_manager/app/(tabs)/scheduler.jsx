import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { useSubjects } from '../../utils/SubjectContext';
import { useCalendar } from '../../utils/CalendarContext'; 

const Scheduler = () => {
  const { subjects } = useSubjects();
  const {calendarSubjects} = useCalendar();
  const [selectedDate, setSelectedDate] = useState('');


  const parseDate = (date) => {
    const [day, month, year] = date.split(".");
    return new Date(`${year}-${month}-${day}`);
  };

  const getStatusColor = (examDate) => {
    const today = new Date();
    const exam = parseDate(examDate);
    const daysLeft = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));

    if (daysLeft > 14) return '#4CAF50';
    if (daysLeft > 7) return '#FF9800';
    return '#F44336';
  };

  const markedDates = {};
  
  calendarSubjects.forEach(subject => {
    if (subject.exam_date) {
      const date = subject.exam_date.split(".").reverse().join("-");
      markedDates[date] = {
        startingDay: true,
        endingDay: true,
        color: getStatusColor(subject.exam_date),
        textColor: 'white',
      };
    }
  });

 const subjectsForSelectedDate = calendarSubjects.filter(subject => {
  if (!selectedDate || !subject.exam_date) return false;
  const date = subject.exam_date.split(".").reverse().join("-");
  return date === selectedDate;
});



  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.selectedDateContainer}>
        <Text style={styles.selectedDateText}>
          {selectedDate ? `Izabrani datum: ${selectedDate}` : 'Nije izabran datum'}
        </Text>
      </View>

      <View style={styles.calendarContainer}>
        <Calendar
          onDayPress={day => setSelectedDate(day.dateString)}
          markedDates={{...markedDates, [selectedDate]: { ...(markedDates[selectedDate] || {}), 
          selected: true,
          startingDay: true,
          endingDay: true,
          color: markedDates[selectedDate]?.color || 'lightblue',
          textColor: 'white'
    }
  }}
          markingType='period'
        />
      </View>

      <View style={styles.listContainer}>
        {calendarSubjects.length > 0 ? (
          <FlatList
            data={subjectsForSelectedDate}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => {
              const statusColor=getStatusColor(item.exam_date);
              return (
                  <View style={[styles.card, { borderLeftColor: statusColor }]}>
                  <View style={styles.cardContent}>
                    <Text style={styles.subjectName}>{item.subject_name}</Text>
                    <Text style={styles.subjectDate}>{item.exam_date}</Text>
                  </View>
                  <View style={[styles.statusIndicator, { backgroundColor: statusColor }]} />
                </View>
              
              );
            }}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No subjects for selected date</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  selectedDateContainer: {
    padding: 16,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
  },
  selectedDateText: {
    fontSize: 16,
    fontWeight: '500',
  },
  calendarContainer: {
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  listContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginVertical: 10,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  cardContent: {
    flex: 1,
  },
  subjectName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  subjectDate: {
    fontSize: 14,
    color: '#666',
  },
  statusIndicator: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginLeft: 12,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#777',
  },
});

export default Scheduler;
