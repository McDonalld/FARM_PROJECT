import Hamburger from "@/IconsSVGs/HamburgerMenu";
import { MaterialIcons } from "@expo/vector-icons";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ms } from "react-native-size-matters";

export default function Profile() {
  return (
    <View style={{backgroundColor:"#fff", flex:1}}>
     <View style={styles.Header}>
        <TouchableOpacity style={styles.HamCircle}>
          <Hamburger />
        </TouchableOpacity>

        <Text style={{ fontSize: 22, marginBottom: 4, fontWeight: "500" }}>
          My Cart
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
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: Platform.OS === "android"? ms(40): undefined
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
