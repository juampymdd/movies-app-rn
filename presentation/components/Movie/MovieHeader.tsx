import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, Pressable, Text, useWindowDimensions, View } from 'react-native';
interface Props {
    poster:string;
    originalTitle:string;
    title: string;
}

const MovieHeader = ({ poster, originalTitle, title }: Props) => {
    const {height} = useWindowDimensions()
  return (
    <>
    <View style={{
        position: 'absolute',
        zIndex: 999,
        elevation: 9,
        top:35,
        left: 10,
    }}>
    <Pressable onPress={()=>{router.dismiss()}}>
        <Text>
            <Ionicons name="arrow-back" size={30} color="white" className='shadow' />
        </Text>
    </Pressable>
    </View>
    <View
        style={{
            height: height * 0.7,
        }}
        className="shadow-xl shadow-black/20 bg-white p-4">
      <View className='flex-1 rounded-b-[25px] overflow-hidden'>
        <Image
          source={{ uri: poster}} // Replace with actual image URL
          className='flex-1'
          resizeMode="cover"
      />
      </View>
        <View className='mt-4'>
            <Text className='text-2xl font-bold'>{title}</Text>
            <Text className='text-lg text-gray-500'>{originalTitle}</Text>
        </View>
        </View>
    </>
    
  )
}

export default MovieHeader