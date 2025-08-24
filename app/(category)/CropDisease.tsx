import Products from "@/Components/Products";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CropDisease() {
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
      image: require("../../assets/images/Onion.jpg"),
      title: "Onions",
      price: "30/",
      unit: "pcs",
    },
    {
      id: 3,
      image: require('../../assets/images/Tractor.jpg'),
      title: "Tractors",
      price: "25/",
      unit: "pcs"
    },

    {
      id: 4,
      image: require('../../assets/images/Lime.jpg'),
      title: "Lime",
      price: "150/",
      unit: "kg"
    },
    {
      id: 5,
      image: require('../../assets/images/Fertilize.jpg'),
      title: "Fertilizer",
      price: "250/",
      unit: "kg"
    },

    {
      id: 6,
      image: require('../../assets/images/Farm.jpg'),
      title: "Farming Tools",
      price: "35/",
      unit: "pcs"
    },
  ];
  return (
    <View style={{backgroundColor:"#fff", flex:1}}>
     <View style={styles.Header}>
        <TouchableOpacity style={styles.HamCircle} onPress={()=>router.back()

        }>
          <Ionicons name="chevron-back" size={28} color="#636567ff"/>
        </TouchableOpacity>

        <Text style={{ fontSize: 22, marginBottom: 4, fontWeight: "500" }}>
          All Featured Products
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
          <MaterialIcons name="shopping-cart" size={28} />
          <View
              style={{
                backgroundColor: "red",
                height: 14,
                width: 14,
                borderRadius: 7,
                justifyContent: "center",
                alignItems: "center",
                position: "absolute",
                left: 25,
                top: 5,
              }}
            >
              <Text
                style={{ color: "white", fontSize: 10, fontWeight: "bold" }}
              >
                3
              </Text>
              </View>
        </View>
      </View>


     {/* FlatList for the Products Items */}
        <FlatList
      data={ProductItems}
      numColumns={2 }
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ paddingHorizontal: 25, paddingTop: 20 }}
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
    marginTop: 50,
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
