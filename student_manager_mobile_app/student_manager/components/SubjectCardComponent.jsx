import React from 'react'
import { Card,Button } from 'react-native-paper'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import {View, Text, StyleSheet } from 'react-native';
import { CalendarProvider, useCalendar } from '../utils/CalendarContext';

const SubjectCardComponent = ({subject}) => {
  
  const {addToCalendar}=useCalendar();

    const getDaysLeft = (examDate)=>{

        const today= new Date();
        const exam=new Date(examDate.split(".").reverse().join("-"));

        const difference= exam-today;
        return Math.ceil(difference / (1000*60*60*24));

    }

const daysLeft=getDaysLeft(subject.exam_date);


  const handleAdd = () => {
    addToCalendar(subject);
  };



  return (

    <Card style={styles.card}>
  
  <Card.Title 
    title={subject.subject_name} 
    titleStyle={styles.cardTitle} 
  />


  <Card.Content>
   
   <View style={styles.separator} />

    <View style={styles.dateRow}>
        <FontAwesome name="calendar" size={18} color="blue" />
        <Text style={styles.examDateText}>{subject.exam_date}</Text>
    </View>

    
    <View style={styles.separator} />

   
    <View style={styles.statusRow}>
      <Text style={styles.statusLabel}>Status:</Text>

        {daysLeft > 14 ? (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{color: 'green'}}>More than 14 days</Text>
                <FontAwesome5 name="info-circle" size={20} color="green" style={{ marginLeft: 5 }} />
            </View>
          ) : daysLeft > 7 ? (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{color: 'orange'}}>Less than 14 days</Text>
                <FontAwesome5 name="info-circle" size={20} color="orange" style={{ marginLeft: 5 }} />
            </View>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{color: 'red'}}>Less than 7 days</Text>
                <FontAwesome5 name="info-circle" size={20} color="red" style={{ marginLeft: 5 }} />
            </View>
          )}

        
    </View>
  </Card.Content>


  <Card.Actions style={styles.cardActions}>
    <Button mode="contained" onPress={handleAdd} buttonColor="white"  
    textColor="blue" 
    style={{ borderWidth: 1, borderColor: 'blue'}}>
      Add to Calendar
    </Button>
  </Card.Actions>
</Card>

  )
}

const styles=StyleSheet.create({

card: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 3,
    padding: 8,
    backgroundColor: 'white'
  },
  cardTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 6,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  statusLabel: {
    fontWeight: '500',
    color: '#333',
  },
  cardActions: {
    justifyContent: 'flex-end', 
    paddingHorizontal: 8,
    paddingBottom: 4,
  },
  dateRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between', 
  marginVertical: 6,
},
examDateText: {
    fontSize: 14,
    marginVertical: 6,
    color: '#555',
  }

});

export default SubjectCardComponent