import { View, Text, ScrollView, TextInput, Button, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import ITem from './ITem';


interface todoItem {
    title: string,
    done: boolean
}
const Todo = () => {
    const [value, setValue] = useState<string>("");
    const [todos, setTodos] = useState<todoItem[]>([])
    function addTodo() {
        setTodos([...todos, { title: value, done: false }]);
    }
    function makeDone(index: number) {
        todos[index].done = !todos[index].done;
        setTodos([...todos]);
    }
    return (
        <View >
            <Text>📝 Todo List</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    onChangeText={setValue}
                    value={value}
                    style={styles.input}
                    placeholder="Add new todo..."

                />
                <Button title="Add" onPress={addTodo} />
            </View>

            <ScrollView>
                {todos.map((item, index) => <ITem title={item.title} makeDone={makeDone} />)}

            </ScrollView>


        </View>
    );

}
export default Todo;
const styles = StyleSheet.create({
    container: {
        paddingTop: 52,
        flex: 1,
        padding: 20,
        backgroundColor: "#F8F9FA",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
        color: "#333",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#CCC",
        borderRadius: 8,
        padding: 10,
        marginRight: 10,
        color: "red",
        backgroundColor: "white",
    },
    todoItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 12,
        backgroundColor: "#FFF",
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#EEE",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 2,
        elevation: 2,
    },
    todoText: {
        fontSize: 18,
        color: "#333",
    },
    todoCompleted: {
        textDecorationLine: "line-through",
        color: "#999",
        backgroundColor: "blue"
    },
    deleteBtn: {
        fontSize: 18,
    },
});