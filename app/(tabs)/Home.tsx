import Products from "@/Components/Products";
import Consultant from "@/IconsSVGs/Consultant";
import Hamburger from "@/IconsSVGs/HamburgerMenu";
import Slider from "@/IconsSVGs/Settings";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  FlatList,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ms, s, vs } from "react-native-size-matters";

export default function Home() {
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
    // {
    //   id: 3,
    //   image: require('../../assets/images/tractor.png'),
    //   title: "Tractors",
    //   price: "25/",
    //   unit: "pcs"
    // },

    // {
    //   id: 4,
    //   image: require('../../assets/images/799.png'),
    //   title: "Lime",
    //   price: "150/",
    //   unit: "kg"
    // },
    // {
    //   id: 5,
    //   image: require('../../assets/images/Fertilizer.png'),
    //   title: "Fertilizer",
    //   price: "250/",
    //   unit: "kg"
    // },

    // {
    //   id: 6,
    //   image: require('../../assets/images/Garden.png'),
    //   title: "Farming Tools",
    //   price: "35/",
    //   unit: "pcs"
    // },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      {/* HAMBURGER ICON AND HEADER*/}
      <View style={styles.Header}>
        <TouchableOpacity style={styles.HamCircle}>
          <Hamburger />
        </TouchableOpacity>

        <View style={styles.HeaderTexts}>
          <View>
            <Text style={{ fontSize: 18, marginBottom: 4 }}>Hi Eugene!👋</Text>
            <Text style={{ color: "#BEBEBE", fontSize: 16 }}>
              Enjoy our services
            </Text>
          </View>

          <View style={{ marginTop: 5 }}>
            <FontAwesome name="bell" size={28} color="#02B15F" />
            <View
              style={{
                backgroundColor: "red",
                height: 14,
                width: 14,
                borderRadius: 7,
                justifyContent: "center",
                alignItems: "center",
                position: "absolute",
                left: 15,
                top: -5,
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
      </View>

      {/* SEARCH BUTTON AND HAMBURGER ICON*/}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-evenly",
          
        }}
      >
        <View style={styles.searchButton}>
          <>
            <Feather
              name="search"
              size={30}
              color="#9b9a9aff"
              style={{ paddingLeft: 20 }}
            />
            <TextInput
              placeholder="Search here..."
              placeholderTextColor="#afaeaeff"
              style={{ marginLeft: 10, fontSize: 18 }}
            />
          </>
        </View>

        <View
          style={{
            backgroundColor: "#02B250",
            height: 58,
            width: 58,
            borderRadius: 10,
            marginRight: 10,
            marginTop: 24,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "black",
            shadowOpacity: 0.1,
            shadowOffset: { width: 2, height: 3 },
          }}
        >
          <Slider />
        </View>
      </View>

      {/* Consultant Image */}

      

      {/* Featured Products and See All */}
      
      {/* FlatList for the Products Items */}
      <FlatList
  data={ProductItems}
  numColumns={2}
  keyExtractor={(item) => item.id.toString()}
  contentContainerStyle={{ paddingHorizontal: 25, paddingTop: 20 }}
  columnWrapperStyle={{ justifyContent: "space-between" }}
  
  // 👇 Move Free Consultation here
  ListHeaderComponent={() => (
    <><View
      style={{
        height: 200,
        width: "100%",
        backgroundColor: "#F0FEF7",
        marginBottom: 25,
        borderRadius: 15,
        alignItems: "flex-end",
        padding: 20,
      }}
    >
      <View style={{ paddingRight: 120,   }}>
        <Text style={{ fontSize: 25, fontWeight: "600", color: "#20A55A", marginBottom: 18 }}>
          Free Consultation
        </Text>
        <Text style={{ fontSize: 20 }}>Get free support from</Text>
        <Text style={{ fontSize: 20 }}>our customer service</Text>
        <TouchableOpacity
          style={{
            backgroundColor: "#02B652",
            width: 100,
            marginTop: 20,
            borderRadius: 10,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              padding: 10,
              color: "white",
              fontWeight: "500",
            }}
          >
            Call Now
          </Text>
        </TouchableOpacity>
      </View>
      <Consultant
        style={{
          position: "absolute",
          bottom: 30,
          left: 220,
        }} />



    </View>
    
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 25,
        alignItems: "center",
        paddingHorizontal: 25,
      }}
    >
        <Text style={{ fontSize: 20, fontWeight: "600" }}>
          Featured Products
        </Text>
        <TouchableOpacity onPress={() => router.push("/SeeAll")}>
          <Text style={{ color: "#20A55A", fontSize: 16, fontWeight: "500" }}>
            See All
          </Text>
        </TouchableOpacity>
      </View></>
  )}

  renderItem={({ item }) => (
    <Products
      image={item.image}
      title={item.title}
      price={item.price}
      unit={item.unit}
    />
  )}
/>


      {/* Product Listing */}

      {/* <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 25,
            marginTop: 20,
          }}
        >
          <Products
            image={ProductItems[0].image}
            title={ProductItems[0].title}
            price={ProductItems[0].price}
            unit={ProductItems[0].unit}
          />
          <Products
            image={ProductItems[1].image}
            title={ProductItems[1].title}
            price={ProductItems[1].price}
            unit={ProductItems[1].unit}
          />
        </View> */}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android"? ms(50): undefined
  },

  Header: {
    flexDirection: "row",
    marginTop: ms(20),
    alignItems: "center",
    paddingHorizontal: vs(25),
  },

  HamCircle: {
    height: (50),
    width: (50),
    backgroundColor: "#e9e9e9d8",
    padding: ms(9),
    borderRadius: (25),
    marginRight: ms(10),
  },

  HeaderTexts: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-between",
  },

  searchButton: {
    borderWidth: 1,
    flexDirection: "row",
    height: (60),
    width: s(250),
    borderRadius: 10,
    marginTop: 25,
    borderColor: "#d6d6d6ff",
    alignItems: "center",
    marginLeft: ms(25),
    
  },
});
