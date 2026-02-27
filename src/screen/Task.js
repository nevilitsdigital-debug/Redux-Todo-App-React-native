import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { horizontalScale, moderateScale, verticalScale } from '../utils/Responsive';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { completeTodo, deleteTodo } from '../redux/todoSlice';
import CustomStatusbar from '../component/CustomStatusbar';
import { useNavigation } from '@react-navigation/native';

const Task = () => {

    const todos = useSelector(state => state.todo.todos);
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const [todo, setTodo] = useState([]);

    useEffect(() => {
        getTodoToUserDevice();
    },[])

    useEffect(() => {
        saveTodoToUserDevice(todo)
    }, [todo])

    const saveTodoToUserDevice = async(todo) => {
        try {
            const allData = JSON.stringify(todo);
            await AsyncStorage.setItem("todo", allData);
        }
        catch(err) {
            console.log("Error get when save",err)
        }
    }

    const getTodoToUserDevice = async() => {
        try{
            const getData = await AsyncStorage.getItem('todo');
            console.log(getData)
            if(getData != null){
                setTodo(JSON.parse(getData));
            }
        }
        catch(err){
            console.log("Error from get", err)
        }
    }

    const deleteTask = (todoId) => {
        dispatch(deleteTodo(todoId));
    };

    const CompleteTodo = (e) => {
        dispatch(completeTodo(e));
    }

    const ListItem = ({todo}) => {
        return (
            <View style={styles.listItem}>
                <TouchableOpacity onPress={() => CompleteTodo(todo?.id)}>
                    <View style={[styles.completeView,{backgroundColor:todo?.completed == false ? '#ffffff' : 'blue',}]}>
                        {
                            todo?.completed &&
                                <Image source={require('../assets/tick.png')} style={styles.completeIcon} />
                        }
                    </View>
                </TouchableOpacity>

                <View style={styles.container}>
                    <Text style={styles.taskTitleText}>{todo?.task}</Text>
                </View>

                <TouchableOpacity onPress={() => {
                    navigation.navigate("AddTask", {data : todo})
                    }}>
                    <View style={{...styles.actionIcon, backgroundColor:'green'}}>
                        <Text style={styles.editButtonText}>Edit</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => deleteTask(todo?.id)}>
                    <View style={{...styles.actionIcon, backgroundColor:'red'}}>
                        <Text style={styles.editButtonText}>Delete</Text>
                    </View>
                </TouchableOpacity>
            </View>
        )
    }

  return (
        <View style={styles.container}>
        <CustomStatusbar backgroundColor={"#ffffff"} barStyle={"dark-content"} />

            <View style={styles.header}>
                <Text style={styles.headerText}>TODO APP</Text>
                <View style={styles.headerIcon}/>
            </View>

            <FlatList
                showsVerticalScrollIndicator={false}
                data={todos}
                keyExtractor={item => item.id}
                renderItem={({item}) => <ListItem todo={item} />}
                contentContainerStyle={styles.todoContent}
            />

            <View style={styles.footer}>
                <TouchableOpacity activeOpacity={1} onPress={() => navigation.navigate("AddTask")} style={styles.button}>
                    <View style={styles.addButton}>
                    <Text style={styles.addButtonText}>ADD</Text>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
  )
}

export default Task

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#ffffff'
    },
    header:{
        paddingVertical: verticalScale(10),
        paddingHorizontal: horizontalScale(10),
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        backgroundColor:'#f4f4f3',
        elevation:5,
    },
    headerText:{
        fontWeight:'bold',
        fontSize: moderateScale(20),
        color:'green'
    },
    headerIcon:{
        height:verticalScale(25),
        width: horizontalScale(25),
        borderRadius: moderateScale(50),
        backgroundColor:'red'
    },
    footer:{
        bottom:0,
        position:'absolute',
        width:'100%',
        flexDirection:'row',
        alignItems:'center',
        paddingHorizontal:horizontalScale(20),
        backgroundColor:'#ffffff',
        justifyContent: 'space-between',
    },
    inputContainer:{
        height:verticalScale(50),
        width:horizontalScale(250),
        paddingHorizontal:horizontalScale(20),
        backgroundColor:'#ffffff',
        marginVertical:verticalScale(10),
        borderWidth:1,
        borderRadius:moderateScale(30)
    },
    addButton:{
        height:verticalScale(50),
        width:horizontalScale(60),
        backgroundColor:'blue',
        borderRadius:moderateScale(30),
        justifyContent:'center',
        alignItems:'center',
        marginRight: horizontalScale(10)
    },
    addButtonText:{
        color:'#ffffff',
        fontSize:moderateScale(12)
    },
    listItem:{
        paddingVertical:verticalScale(20),
        paddingHorizontal:horizontalScale(20),
        backgroundColor:'#ffffff',
        borderRadius: moderateScale(7),
        marginVertical: verticalScale(12),
        flexDirection:'row',
        elevation:10,
    },
    taskTitleText:{
        color:'blue',
        fontWeight:'bold',
        fontSize: moderateScale(15),
        paddingStart: horizontalScale(10)
    },
    actionIcon:{
        height:verticalScale(25),
        width:horizontalScale(35),
        backgroundColor:'#ffffff',
        justifyContent: 'center',
        alignItems:'center',
        marginLeft:horizontalScale(5),
        borderRadius: moderateScale(3)
    },
    editButtonText:{
        color:'#ffffff',
        fontSize:moderateScale(10),
        alignItems:'center'
    },
    todoContent:{
        paddingBottom:verticalScale(100),
        paddingHorizontal:horizontalScale(20),
        paddingVertical: verticalScale(20)
    },
    completeView:{
        height:verticalScale(25),
        width:horizontalScale(25),
        justifyContent: 'center',
        alignItems:'center',
        marginLeft:horizontalScale(5),
        borderRadius: moderateScale(3),
        borderWidth:1,
        borderColor:'blue'
    },
    completeIcon:{
        height:verticalScale(15),
        width:horizontalScale(15)
    },
    button:{
        bottom:0,
        position : "absolute",
        right:0
    }
})