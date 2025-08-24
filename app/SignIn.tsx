import DividerWithText from "@/IconsSVGs/dividerText";
import Facebook from "@/IconsSVGs/FacebookLogo";
import GoogleIcon from "@/IconsSVGs/googleIcon";
import { FontAwesome } from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";
import { Link, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ms, s, vs } from "react-native-size-matters";

const SignIn = () => {
  const router = useRouter()
  const [isChecked, setChecked] = useState(false);
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Login Illustration */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          alignSelf: "center",
        }}
      >
        <Image
          source={require("../assets/images/signin.png")}
          style={{ width: s(300), height: vs(170), resizeMode: "contain" }}
        />
      </View>

      {/* Login Text */}
      <Text style={{ fontSize: ms(30), fontWeight: "500", marginTop: ms(20) }}>
        Login
      </Text>

      {/* Text Input Phone Number*/}
      <View style={styles.inputRow}>
        <FontAwesome
          name="phone"
          size={ms(22)}
          color="#999"
          style={styles.icon}
        />
        <TextInput
          style={{ fontSize: ms(16), flex: 1 }}
          placeholder="Phone number"
          placeholderTextColor="#999"
          keyboardType="number-pad"
        />
      </View>

      {/* Text Input Password*/}
      <View style={[styles.inputRow, { marginTop: ms(20) }]}>
        <FontAwesome
          name="lock"
          size={ms(22)}
          color="#999"
          style={styles.icon}
        />
        <TextInput
          style={{ fontSize: ms(16), flex: 1 }}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
        />
      
      </View>

      {/* Remember and Forget Password */}
      <View style={styles.View2}>
        <Checkbox
          value={isChecked}
          onValueChange={setChecked}
          color={isChecked ? "green" : undefined}
        />
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Text style={{fontSize: ms(15), marginLeft: ms(10) }}>
            Remember me
          </Text>
          <TouchableOpacity onPress={()=> router.push('/ForgotPassword')}>
            <Text style={{ color: "#44AF69", fontSize: ms(15) }}>
              Forgot password?
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Login Button */}
      <TouchableOpacity
        style={styles.LogInButton}
        onPress={() => router.push("/(tabs)/Home")}
      >
        <Text style={{ color: "#fff", fontSize: ms(20) }}>Log In</Text>
      </TouchableOpacity>

      <DividerWithText text="Or Log in with" />

      {/* OTHER CHANNELS TO SIGN IN */}

      <View style={styles.socialMedia}>
        <TouchableOpacity style={styles.MediaBox}>
          <GoogleIcon />
          <Text
            style={{ marginLeft: ms(5), fontSize: ms(16), fontWeight: "600" }}
          >
            Google
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.MediaBox}>
          <Facebook />
          <Text
            style={{ marginLeft: ms(5), fontSize: ms(16), fontWeight: "600" }}
          >
            Facebook
          </Text>
        </TouchableOpacity>
      </View>

      {/* DON'T HAVE AN ACCOUNT SIGN HERE */}
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "gray", marginTop: ms(20), fontSize: ms(16) }}>
          Don't have an account? {""}
          <Link href="/SignUp" style={{ color: "green", fontSize: ms(16) }}>
            Sign Up
          </Link>
        </Text>
      </View>
     
    </SafeAreaView>
     </TouchableWithoutFeedback>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: vs(20),
  },

  TextInput: {
    width: "100%",
    height: vs(50),
    borderRadius: ms(10),
    marginTop: ms(25),
    borderColor: "#ccc",
    borderWidth: ms(1),
    paddingHorizontal: s(50),
    paddingVertical: vs(30),
  },

  View2: {
    marginTop: ms(15),
    alignItems: "center",
    flexDirection: "row",
  },

  LogInButton: {
    backgroundColor: "#44AF69",
    marginTop: ms(30),
    borderRadius: ms(15),
    alignItems: "center",
    paddingVertical: ms(15),
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: ms(10),
    marginTop: ms(12),
    width: "100%",
    height: ms(60),
  },

  icon: {
    marginRight: ms(10),
    marginLeft: ms(20),
  },

  socialMedia: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: ms(10),
  },

  MediaBox: {
    flex: 1, // make both take same width
    marginTop: ms(15),
    flexDirection: "row",
    borderWidth: ms(1),
    borderColor: "#ccc",
    borderRadius: ms(10),
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: ms(12),
  },
});
