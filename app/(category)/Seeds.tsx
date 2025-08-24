import Products from "@/Components/Products";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SeeAll() {
    const ProductItems = [
    {
      id: 1,
      image: require("../../assets/images/Rice.jpg"),
      title: "Rice Seeds",
      price: "150/",
      unit: "kg",
    },

    {
      id: 2,
      image: require("../../assets/images/Almond.jpg"),
      title: "Almond Seeds",
      price: "120/",
      unit: "kg",
    },
    {
      id: 3,
      image: require('../../assets/images/Pumpkins.jpg'),
      title: "Pumpkin Seeds",
      price: "120/",
      unit: "kg"
    },

    {
      id: 4,
      image: require('../../assets/images/Wheat.jpg'),
      title: "Wheat Seeds",
      price: "100/",
      unit: "kg"
    },
    {
      id: 5,
      image: require('../../assets/images/beans.jpg'),
      title: "Beans Seed",
      price: "70/",
      unit: "kg"
    },

    {
      id: 6,
      image: require('../../assets/images/Corn.jpg'),
      title: "Corn Seeds",
      price: "70/",
      unit: "kg"
    },
    {
      id: 7,
      image: require('../../assets/images/Cocoa.jpg'),
      title: "Cocoa Seeds",
      price: "70/",
      unit: "kg"
    },

    {
      id: 8,
      image: require('../../assets/images/Corn.jpg'),
      title: "Corn Seeds",
      price: "70/",
      unit: "kg"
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
         Seeds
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
    marginTop: 30,
    alignItems: "center",
    paddingHorizontal: 25,
    justifyContent: "space-between",
    
  },

 

})
