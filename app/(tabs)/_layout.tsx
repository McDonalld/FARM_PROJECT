import CartLogo from "@/IconsSVGs/CartLogo";
import CartLogoOutline from "@/IconsSVGs/CartLogoOutline";
import HomeLogo from "@/IconsSVGs/HomeLogo";
import HomeLogoOutline from "@/IconsSVGs/HomeLogoOuline";
import ProfileLogo from "@/IconsSVGs/ProfileLogo";
import ProfileLogoOutline from "@/IconsSVGs/ProfileLogoOutline";
import Store from "@/IconsSVGs/StoreLogo";
import StoreOutline from "@/IconsSVGs/StoreLogoOutline";
import { Tabs } from "expo-router";
import { Text } from "react-native"; // Don't forget this import!

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#fff",
          height: 90,
          paddingTop: 10,
          
        },
      }}
    >
      <Tabs.Screen
        name="Home"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? <HomeLogo /> : <HomeLogoOutline />,
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? "#05B251" : "#A9ABAD", fontSize: 12 }}>
              Home
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="Cart"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? <Store /> : <StoreOutline />,
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? "#05B251" : "#A9ABAD", fontSize: 12 }}>
              Services
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? <CartLogo /> : <CartLogoOutline />,
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? "#05B251" : "#A9ABAD", fontSize: 12 }}>
              Cart
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="Services"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? <ProfileLogo /> : <ProfileLogoOutline />,
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? "#05B251" : "#A9ABAD", fontSize: 12 }}>
              Profile
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}
