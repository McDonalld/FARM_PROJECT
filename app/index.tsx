import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { ms } from 'react-native-size-matters';

const Home = () => {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light"  />
      <ImageBackground
        source={require("../assets/images/BgImage.png")}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: ms(70),
            paddingHorizontal: 25,
          }}
        >
          <View style={{ marginBottom: 50, alignItems: "center" }}>
            <Text style={{ fontSize: 40, color: "#fff" , fontWeight: "500"}}>
              Let's Get Started
            </Text>
            <Text style={{ fontSize: 16, color: "#fff" }}>
              Set up your account to continue
            </Text>
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: "green",
              width: "100%",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 120,
              height: 52,
            }}
            onPress={()=>router.push('/SignUp')}
          >
            <Text style={{ fontSize: 16, color: "#fff", fontWeight: "800" }}>
              Sign Up
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: "white",
              width: "100%",
              height: 52,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 12,
              borderRadius: 120
            }}
             onPress={()=>router.push('/SignIn')}
          >
            <Text style={{ fontSize: 16, color: "green", fontWeight: "800" }}>Login</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});
