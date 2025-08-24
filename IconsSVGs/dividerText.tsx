import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ms } from 'react-native-size-matters';


type DividerWithTextProps = {
  text: string;
};

const DividerWithText = ({text}:DividerWithTextProps) => {
  return (
    <View style={styles.container}>
    <View style={styles.line} />
    <Text style={styles.text}>{text}</Text>
    <View style ={styles.line} />
    </View>
  )
}

export default DividerWithText

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: ms(15)
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#ccc"
    },

     text: {
    marginHorizontal: ms(10),
    color: '#aaa',
    fontSize: ms(16),
  },

})