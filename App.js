import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SectionList, TouchableOpacity, Image } from 'react-native';

const datasource = [
  {
    title: "Malay Dishes",
    data: [
      { key: "Mee Soto", image: require('./img/mee soto.png') },
      { key: "Nasi Lemak", image: require('./img/nasi lemak.png') },
    ],
  },
  {
    title: "Indian Dishes",
    data: [
      { key: "Prata", image: require('./img/prata.png') },
      { key: "Thosai", image: require('./img/thosai.png') },
    ],
  },
];

const renderItem = ({ item }) => {
  return (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{item.key}</Text>
      <Image source={item.image} style={styles.itemImage} />
      <TouchableOpacity style={styles.orderButton} onPress={()=>alert(`Ordering ${item.key}`)}>
        <Text style={styles.orderButtonText}>Order Now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function App() {
  return (
    <View style={styles.container}>
      <SectionList
        sections={datasource}
        renderItem={renderItem}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{title}</Text>
          </View>
        )}
        style={styles.listStyle}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
  },
  listStyle: {
    marginHorizontal: 20,
  },
  headerContainer: {
    backgroundColor: '#d7efff',
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 10,
  },
  headerText: {
    fontSize: 20,
    margin: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  itemContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginVertical: 5,
    borderRadius: 5,
    backgroundColor: '#ffffffff',
    padding: 10,
    alignItems: 'center', // Center text and image
  },
  itemText: {
    fontSize: 15,
    marginBottom: 5,
    fontWeight:'bold',
  },
  itemImage: {
    width: '100%', // Full width of the box
    height: 150,
    resizeMode: 'contain',
    alignSelf: 'center'
  },
  
orderButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
},

orderButton: {
  marginTop: 10,
  backgroundColor: '#007bff', // Blue button
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 5,
  alignItems: 'center',
},


});
