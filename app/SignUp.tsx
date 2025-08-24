import DividerWithText from "@/IconsSVGs/dividerText";
import Facebook from "@/IconsSVGs/FacebookLogo";
import GoogleIcon from "@/IconsSVGs/googleIcon";
import { FontAwesome } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignUp = () => {
  return (
    <SafeAreaView style={styles.container}>
       <StatusBar style="dark" />
      <Image
        source={require("../assets/images/Login.png")}
        style={{ width: 300, height: 200, marginLeft: 16 }}
      />

      {/* Login Text */}
      <Text style={{ fontSize: 30, fontWeight: "500", marginTop: 12 }}>
        Sign Up
      </Text>

      {/* Text Input Phone Number*/}
      <View style={styles.inputRow}>
        <FontAwesome name="phone" size={22} color="#999" style={styles.icon} />
        <TextInput
          style={{ fontSize: 16, flex: 1 }}
          placeholder="Phone number"
          placeholderTextColor="#999"
          keyboardType="number-pad"
        />
      </View>

      {/* Text Input Password*/}
      <View style={styles.inputRow}>
        <FontAwesome name="lock" size={22} color="#999" style={styles.icon} />
        <TextInput
          style={{ fontSize: 16, flex: 1 }}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
        />
      </View>

      {/* Text Input Retype-Password */}
      <View style={styles.inputRow}>
        <FontAwesome name="lock" size={22} color="#999" style={styles.icon} />
        <TextInput
          style={{ fontSize: 16, flex: 1 }}
          placeholder="Re enter password"
          placeholderTextColor="#999"
          secureTextEntry
        />
      </View>

      {/* Sign Up Button */}
      <TouchableOpacity style={styles.SignUpButton} onPress={()=> router.push("/(tabs)/Home")}>
        <Text style={{ color: "#fff", fontSize: 20 }}>Sign Up</Text>
      </TouchableOpacity>

      <DividerWithText text= "Or Sign Up with"/>

      {/* OTHER CHANNELS TO Sign Up */}
      <View style={styles.socialMedia}>
        <TouchableOpacity style={styles.MediaBox}>
          <GoogleIcon />
          <Text style={{marginLeft: 5, fontSize: 16, fontWeight: "600" }}>Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.MediaBox}>
          <Facebook />
          <Text style={{marginLeft: 5,fontSize: 16, fontWeight: "600" }}>Facebook</Text>
        </TouchableOpacity>
      </View>

       {/* DON'T HAVE AN ACCOUNT SIGN HERE */}
        <View style= {{justifyContent: "center", alignItems: "center"}}>
      <Text style={{color: "gray", marginTop: 20, fontSize: 16}}>Already have an account? <Link href= "/SignIn" style={{ color: "green", fontSize: 16 }}>
                  {""} Log in
                </Link></Text>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  TextInput: {
    width: "100%",
    height: 50,
    borderRadius: 10,
    marginTop: 25,
    borderColor: "#ccc",
    borderWidth: 1,
    paddingHorizontal: 50,
    paddingVertical: 30,
  },

  View2: {
    marginTop: 15,
    alignItems: "center",
    flexDirection: "row",
  },

  SignUpButton: {
    backgroundColor: "#44AF69",
    marginTop: 15,
    borderRadius: 15,
    alignItems: "center",
    paddingVertical: 18,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 20,
    marginTop: 10,
  },

  icon: {
    marginRight: 10,
    marginLeft: 20,
  },

  socialMedia: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  MediaBox: {
    marginTop: 15,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius : 10,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 36,
    paddingVertical: 10
  },
});
