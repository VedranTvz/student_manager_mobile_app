import { useState, useEffect } from 'react';
import { FlatList, View, StyleSheet, TouchableOpacity,ImageBackground,Text} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {Chip,Searchbar,Avatar,Drawer } from 'react-native-paper';
import { Ionicons,SimpleLineIcons } from '@expo/vector-icons';
import CreateSubject from '../../components/CreateSubject';
import SubjectCardComponent from '../../components/SubjectCardComponent';
import { useSubjects } from '../../utils/SubjectContext';
import Profile_background from '../../assets/images/profile_background.jpg'
import Filter from '../../components/Filter';



export default function HomeScreen() {

  const { subjects, setSubjects } = useSubjects(); 
  const [modal, setModalVisible] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [newDate, setNewDate] = useState(new Date());
  const [searchQuery,setSearchQuery]=useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filteredSubjects,setFilteredSubjects]=useState([]);


  const fetchSubjects = async () => {
    try {
      const response = await fetch("http://192.168.1.194:5001/subjects");
      const data = await response.json();
      console.log("Fetched subjects", data);
      setSubjects(data);
      setFilteredSubjects(data) 
    } catch (err) {
      console.log({ message: "Error fetching subjects from database" });
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleSaveSuccess = () => {
    fetchSubjects();
    setModalVisible(false);
    setNewDate(new Date());
  };

  return (


<SafeAreaView style={{ flex: 1, justifyContent: 'center'}} edges={['top', 'left', 'right']}>
    
 <View
  style={{
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 7,
    borderRadius: 30,
    overflow: "hidden", 
    backgroundColor: "white",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  }}
>
  <ImageBackground
    source={Profile_background}
    style={{ padding: 20, alignItems: "center" }}
    imageStyle={{ 
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      opacity: 0.9
    }}
  >

    <TouchableOpacity>
      <Avatar.Icon size={60} icon={()=><SimpleLineIcons name="people" size={24} color="black" />} 
        style={{ backgroundColor: 'white' }} 
      />
    </TouchableOpacity>


    <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
      <Chip
        icon={() => <Ionicons name="filter-circle-outline" size={20} color="black" />}
        onPress={()=>setShowFilter(true)}
        mode="outlined"
        style={{ marginRight: 3, borderRadius: 20, backgroundColor: "white" }}
      >
        Filter
      </Chip>

      <Filter visible={showFilter} onClose={() => setShowFilter(false)} onApplyFilter={setFilteredSubjects} />

      <Chip
        icon={() => <Ionicons name="settings-outline" size={20} color="black" />}
        onPress={() => console.log("Settings pressed")}
        mode="outlined"
        style={{ marginRight: 3, borderRadius: 20, backgroundColor: "white" }}
      >
        Settings
      </Chip>
    </View>

    <View style={{ height: 1, backgroundColor: "#ccc", marginTop: 20, width: "100%" }} />

    <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
      <Chip
        icon={() => <Ionicons name="add-circle-outline" size={24} color="black" />}
        onPress={() => setModalVisible(true)}
        mode="outlined"
        style={{ marginRight: 3, borderRadius: 20, backgroundColor: "white" }}
      >
        Add Subject
      </Chip>
    </View>
  </ImageBackground>
</View>

 <View style={{ paddingHorizontal: 20, marginVertical: 5 }}>
   <Searchbar
    placeholder="Search"
    onChangeText={setSearchQuery}
    value={searchQuery}
    style={{ backgroundColor: 'white' }}
   />
</View>


      <FlatList
        style={styles.list}
        data={filteredSubjects}   
        keyExtractor={item => item.id}
        renderItem={({ item }) => <SubjectCardComponent subject={item} />}
        contentContainerStyle={{ padding: 16,flexGrow: 1,justifyContent: 'center' }}
        ListEmptyComponent={() => (
           <View style={{ alignItems: 'center' }}>
              <Text>No such data to display</Text>
           </View>
        )}
      />

      <CreateSubject
        visible={modal}
        onClose={() => setModalVisible(false)}
        newDate={newDate}
        setNewDate={setNewDate}
        showDatePicker={showDatePicker}
        setShowDatePicker={setShowDatePicker}
        onSaveSuccess={handleSaveSuccess}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'blue',
    alignItems: 'center',
    marginBottom: 10,
    borderRadius: 50,
    marginHorizontal: 10,
  },
  headerText: {
    color: 'blue',
    fontSize: 20,
    textAlign: 'center',
  },
  avatar: {
    backgroundColor: 'blue',
  },
  list: {
    marginHorizontal: 10
  }
});
