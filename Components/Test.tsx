import { useState } from 'react'
import { View, Text, Button, TextInput } from 'react-native'
import { useForm, Controller } from "react-hook-form"
type User = {
    name: string,
    age: number,
    address?: string

}
const Test = () => {
    const { handleSubmit, control, formState: { errors } } = useForm<User>({
    })
    console.log("render");
    let [data, setData] = useState<string>("ahmed");
    let [user, setUser] = useState<User>({ name: "ali", age: 22 });
    function show() {
        setUser((user) => {
            console.log(user);
            return {
                ...user,
                name: "negm"
            }
        });
        setUser((prev) => {
            return {
                ...prev,
                age: 28
            }
        });
    }
    function save(data: any) {
        console.log(data);
    }
    return (
        <View>


            {/* <Text>{user.name}</Text>
            <Text>{user.age}</Text>
            <Button title='change' onPress={show} /> */}
            <Controller
                control={control}
                name='name'
                render={({ field: { onChange, onBlur } }) => <TextInput onBlur={onBlur} onChangeText={onChange} placeholder='enter your name' style={{ margin: 10, padding: 5, borderWidth: 4 }} />}
            />
            <Controller
                control={control}
                name='age'
                render={({ field: { onChange, onBlur } }) => <TextInput onBlur={onBlur} onChangeText={onChange} placeholder='enter your name' style={{ margin: 10, padding: 5, borderWidth: 4 }} />}
            />
            <Button title='save' onPress={handleSubmit(save)} />
        </View>
    )
}

export default Test