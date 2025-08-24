import { Ionicons } from '@expo/vector-icons'; // for bookmark and plus icons
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


type ProductCardProps = {
  image: any; 
  title: string;
  price: string | number;
  unit: string
};


const ProductCard = ({ image, title, price,unit }: ProductCardProps) => {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />

      <TouchableOpacity style={styles.bookmark} >
        <Ionicons name="bookmark-outline" size={18} color="#444" />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>
      <View style={{flexDirection:"row", alignItems: "center"}}>
      <Text style={styles.price}>
            {price}
      </Text>
      <Text style={styles.unit}>
            {unit}
      </Text>
      </View>

      <TouchableOpacity style={styles.addButton}>
        <Ionicons name="add" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#ffffffff',
    borderRadius: 10,
    marginBottom: 15,
    paddingBottom: 10,
    shadowOpacity: 0.1,
    shadowOffset: {
      width:3 , height:2
    }
    
   
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
    
  },
  bookmark: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ffffffcc',
    borderRadius: 3,
    padding: 3,
  },
  title: {
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 4,
    paddingLeft: 10,
    paddingTop: 3
  },
  price: {
    fontSize: 18,
    color: '#000',
    paddingLeft: 10,
    paddingTop: 5,
    paddingBottom: 10
  },
  unit: {
    fontSize: 16,
    color: '#999',
  },
  addButton: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#00c853',
    borderRadius: 6,
    padding: 5,
  },

 
});

export default ProductCard;
