import Products from "@/Components/Products";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Seedlings() {
    const ProductItems = [
    {
      id: 1,
      image: require("../../assets/images/Garlic.jpg"),
      title: "Garlic",
      price: "05/",
      unit: "pcs",
    },

    {
      id: 2,
      image: require("../../assets/images/OnionSeedlings.jpg"),
      title: "Onion",
      price: "05/",
      unit: "pcs",
    },
    {
      id: 3,
      image: require('../../assets/images/Mango.jpg'),
      title: "Mango",
      price: "80/",
      unit: "pcs"
    },

    {
      id: 4,
      image: require('../../assets/images/LimeSeedlings.jpg'),
      title: "Lime",
      price: "30/",
      unit: "pcs"
    },
    {
      id: 5,
      image: require('../../assets/images/Tomato.jpg'),
      title: "Tomato",
      price: "20/",
      unit: "pcs"
    },

    {
      id: 6,
      image: require('../../assets/images/Pepper.jpg'),
      title: "Pepper",
      price: "15/",
      unit: "pcs"
    },
    {
      id: 7,
      image: require('../../assets/images/Cabbage.jpg'),
      title: "Cabbage",
      price: "100/",
      unit: "pcs"
    },

    {
      id: 8,
      image: require('../../assets/images/Lettuce.jpg'),
      title: "Lettuce",
      price: "80/",
      unit: "pcs"
    },
  ];
  return (
    <View style={{backgroundColor:"#fff", flex:1}}>
     <View style={styles.Header}>
        <TouchableOpacity  onPress={()=>router.back()

        }>
          <Ionicons name="chevron-back" size={28} color="#636567ff"/>
        </TouchableOpacity>

        <Text style={{ fontSize: 22, marginBottom: 4, fontWeight: "500" }}>
         Seedlings
        </Text>

        <View
          style={{
            height: 50,
            width: 50,
            borderRadius: 25,
            backgroundColor: "#FBFFF2",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <AntDesign name="search1" size={28} />
         
        </View>
      </View>


     {/* FlatList for the Products Items */}
        <FlatList
      data={ProductItems}
      numColumns={2 }
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ paddingHorizontal: 25, paddingTop: 5 }}
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      renderItem={({ item }) => (
        <Products
          image={item.image}
          title={item.title}
          price={item.price} unit={item.unit}        />
      )}
    />

      
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  Header: {
    flexDirection: "row",
    marginTop: 20,
    alignItems: "center",
    paddingHorizontal: 25,
    justifyContent: "space-between",
    
  },

  HamCircle: {
    height: 50,
    width: 50,
    backgroundColor: "#e9e9e9d8",
    padding: 9,
    borderRadius: 25,
    marginRight: 10,
  },

})
