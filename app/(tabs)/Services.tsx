import Hamburger from "@/IconsSVGs/HamburgerMenu";
import { FontAwesome6, Ionicons, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { Image, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ms } from 'react-native-size-matters';

export default function Profile() {
  const Profile = [
    {
      id: 1,
      title: "Shipping Address",
      icon: "location-dot",
      family: "FontAwesome6",
    },
    {
      id: 2,
      title: "Payment Settings",
      icon: "payment",
      family: "MaterialIcons",
    },
    {
      id: 3,
      title: "Order History",
      icon: "clipboard-list",
      family: "FontAwesome6",
    },
    {
      id: 4,
      title: "Settings",
      icon: "settings-outline",
      family: "Ionicons",
    },
    {
      id: 5,
      title:  "Privacy Policy",
      icon: "privacy-tip",
      family: "MaterialIcons",
    },
    {
      id: 6,
      title: "Logout",
      icon: "logout",
      family: "MaterialCommunityIcons",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
            
      <View style={styles.Header}>
        <TouchableOpacity style={styles.HamCircle}>
          <Hamburger />
        </TouchableOpacity>

        <Text style={{ fontSize: ms(25), marginBottom:ms(4), fontWeight: "500" }}>
          Profile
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
          <MaterialIcons name="edit" size={28} />
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#01B252",
          marginHorizontal: 25,
          justifyContent: "space-between",
          paddingHorizontal: 20,
          paddingVertical: 20,
          borderRadius: 10,
          marginTop: 80,
        }}
      >
        <View style={{ alignItems: "center" }}>
          <Text style={{ color: "white", fontSize: 20, fontWeight:"600"}}>238</Text>
          <Text style={{ color: "white", fontSize: 16 }}>Favorites</Text>
        </View>
        <View style={{ alignItems: "center" }}>
          <Text style={{ color: "white", fontSize: 20, fontWeight:"600" }}>56</Text>
          <Text style={{ color: "white", fontSize: 16 }}>Orders</Text>
        </View>
      </View>
      <View
        style={{
          height: 140,
          width: 140,
          borderRadius: 75,
          backgroundColor: "#ccc",
          alignSelf: "center",
          position: "absolute",
          top: 75,
          borderWidth: 10,
          borderColor: "white",
          overflow: "hidden",
          
        }}
      >
        <Image
          source={require("../../assets/images/Profile.jpg")}
          style={{ width: "100%", height: "100%", resizeMode: "cover" }}
        />
      </View>

      <Text
        style={{
          alignSelf: "center",
          marginTop: 20,
          fontSize: 25,
          fontWeight: "500",
        }}
      >
        Eugene Ayiku
      </Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 8,
        }}
      >
        <MaterialIcons name="location-on" color="#A9ABAD" size={24} />
        <Text style={{ fontSize: 16, color: "#999b9cff", fontWeight: "500" }}>
          Millennium
        </Text>
      </View>

<View style={{marginTop: 20}}>
          {Profile.map((item) => {
    let IconComponent;

    switch (item.family) {
      case "Ionicons":
        IconComponent = Ionicons;
        break;
      case "FontAwesome6":
        IconComponent = FontAwesome6;
        break;
      case "MaterialIcons":
        IconComponent = MaterialIcons;
        break;
      case "MaterialCommunityIcons":
        IconComponent = MaterialCommunityIcons;
        break;
      default:
        IconComponent = FontAwesome6;
    }

    return (
      <TouchableOpacity key={item.id} style={styles.listItem}>
        <View style={styles.itemLeft}>
          <IconComponent
            name={item.icon}
            size={24}
            color="#A9ABAD"
            style={{ marginRight: 16 }}
          />
          <Text style={styles.listText}>{item.title}</Text>
        </View>

        <Ionicons name="chevron-forward" size={24} color="#A9ABAD" style={{position: "absolute", left: 325}}/>
      </TouchableOpacity>
    );
    
  })}
  </View>
 </ScrollView>
    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
   paddingTop: Platform.OS === "android"? ms(40): undefined
  },

  Header: {
    flexDirection: "row",
    marginTop: 15,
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

  Bell: {
    backgroundColor: "red",
    height: 14,
    width: 14,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    left: 376,
    top: 5,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    // marginBottom: 2,
    marginHorizontal: 30,
    height: 50,
    marginTop: 5
  },

  itemLeft: {
  flexDirection: "row",
  alignItems: "center",
},

listText: {
  fontSize: 16,
  fontWeight: "500",
},
});
