import { View, Text } from 'react-native'
import React from 'react'

interface propsItem {
    title: string,
    makeDone: (index: number) => void,
    deleteItem?: (index: number) => void
}
const ITem = (props: propsItem) => {

    function callMakeDone(index: number) {
        props.makeDone(index); // call it in parent scope
    }
    function calldeleteItem(index: number) {
        if (props.deleteItem == undefined) {

        }
        else
            props.deleteItem(index);
    }
    return (
        <View>
            <Text>{props.title}</Text>
        </View>
    )
}

export default ITem