import { View, Text, StyleProp, ViewStyle, TextStyle, ImageStyle, StyleSheet, } from 'react-native'
interface boxProps {
    name: string,
    bg: StyleProp<ViewStyle>
}

const Box = (props: boxProps) => {
    return (
        <View style={[styles.box, props.bg]}>
            <Text >{props.name}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        width: 100,
        height: 100,
        padding: 20,
        elevation: 20
    }
})
export default Box