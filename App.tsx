import { StyleSheet, Text, View, Platform, Button, TouchableOpacity, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Box from './Components/Box';
import Test from './Components/Test';
import Todo from './Components/Todo';

export default function App() {

  function show() {
    console.log("hi")
  }
  return (
    <SafeAreaView>
      {/* <View style={{
        height: "100%",
        borderColor: "red",
        borderWidth: 2,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'flex-end'
      }}>
        <Box name='Box1' bg={{ backgroundColor: 'red' }} />
        <Box name='Box2' bg={{ backgroundColor: 'blue' }} />
        <Box name='Box3' bg={{ backgroundColor: 'green' }} />
        <Box name='Box4' bg={{ backgroundColor: 'orange' }} /> 
          </View >
        */}
      <Todo />


    </SafeAreaView >
  );
}

export const styles = StyleSheet.create({
  but: {
    backgroundColor: "red",
    borderRadius: 20,
    padding: 15,
    margin: 10,
    width: "50%",

  },
  text: {
    textAlign: "center",
    fontSize: 15,
    color: "white"
  }
})
