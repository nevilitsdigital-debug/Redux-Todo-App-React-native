import { Alert, Image, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CustomStatusbar from '../component/CustomStatusbar'
import { horizontalScale, moderateScale, verticalScale } from '../utils/Responsive'
import { useNavigation, useRoute } from '@react-navigation/native'
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useDispatch } from 'react-redux'
import { addTodo, updateTodo } from '../redux/todoSlice'

const AddTask = () => {

    const navigation = useNavigation();
    const route = useRoute();
    const dispatch = useDispatch();
    const [textInput, setTextInput] = useState('')
    const [currentDate, setCurrentDate] = useState(null)
    const [currentTime, setCurrentTime] = useState(null)
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

    console.log("Route ==>", route?.params?.data)

    useEffect(() => {
        if(route?.params?.data){
            setCurrentDate(route?.params?.data?.date)
            setTextInput(route?.params?.data?.task)
        }
    }, [route])

    const showDatePicker = () => {
        setDatePickerVisibility(true);
      };
    
      const hideDatePicker = () => {
        setDatePickerVisibility(false);
      };
    
      const handleConfirm = (date) => {
        console.warn("A date has been picked: ", date);
        const formattedDate = date.toLocaleDateString("en-GB"); // 'en-GB' format outputs DD/MM/YYYY
        const finalDate = formattedDate.replace(/\//g, "-"); // Replace / with -
        setCurrentDate(finalDate)

        const options = { hour: 'numeric', minute: 'numeric', hour12: true };
        const formattedTime = date.toLocaleTimeString("en-US", options);
        setCurrentTime(formattedTime)
        hideDatePicker();
    };

    const addTask = () => {
        if(textInput == "") {
            Alert.alert("Sorry", "Please add your task..!!")
        }
        else {
            const newData = {
                id : Math.random(), //for unique key
                task : textInput,
                time: currentTime,
                date: currentDate,
                completed: false,
            }
            dispatch(addTodo(newData));
            setTextInput('');
            setCurrentDate('')
            navigation.goBack();
            Keyboard.dismiss();
        }
    }

    const editTask = () => {
        dispatch(updateTodo({
            id: route?.params?.data?.id,
            task: textInput,
        }));
        navigation.goBack();
    }

  return (
    <View style={styles.container}>
        <CustomStatusbar backgroundColor={"#ffffff"} barStyle={"dark-content"} />

        <TouchableOpacity activeOpacity={1} onPress={() => navigation.goBack()} style={styles.header}>
            <View style={styles.headerIcon}>
                <Text style={styles.headerBack}>Back</Text>
            </View>
            <Text style={styles.headerText}>Add Task</Text>
        </TouchableOpacity>

        <View style={styles.taskView}>
            <View style={styles.task}>
            <View style={styles.inputContainer}>
                <TextInput
                    value={textInput}
                    style={{color:'black', width: "100%"}}
                    onChangeText={val => setTextInput(val)}
                    editable={true}
                    placeholder='Add task'
                    selectionColor={'black'}
                />
            </View>

            <View style={styles.dateContainer}>
                <Text style={{color:"#000000"}}>{currentDate == null ? 'Current Date' : currentDate}</Text>
                <TouchableOpacity activeOpacity={0.5} onPress={showDatePicker}>
                    <Image source={require("../assets/calender.png")} style={{height: horizontalScale(30), width: horizontalScale(30)}} />
                </TouchableOpacity>
            </View>

            <TouchableOpacity  activeOpacity={1} onPress={route?.params?.data ? editTask : addTask} style={styles.addButton}>
                <Text style={styles.headerBack}>{route?.params?.data ? 'Update' :'Add'}</Text>
            </TouchableOpacity>
            </View>
        </View>

        <DateTimePickerModal
            isVisible={isDatePickerVisible}
            mode="date"
            onConfirm={handleConfirm}
            onCancel={hideDatePicker}
        />
    </View>
  )
}

export default AddTask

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
        justifyContent:'flex-start',
        backgroundColor:'#f4f4f3',
        elevation:5,
    },
    headerText:{
        fontWeight:'bold',
        fontSize: moderateScale(20),
        color:'green',
        paddingStart: horizontalScale(10)
    },
    headerIcon:{
        height:verticalScale(25),
        width: horizontalScale(55),
        borderRadius: moderateScale(50),
        backgroundColor:'red',
        alignItems : "center",
        justifyContent : "center"
    },
    headerBack : {
        color: "#ffffff",
        fontWeight : "bold"
    },
    taskView:{
        width:"100%",
        alignItems: "center",
        justifyContent : "center",
        marginTop : verticalScale(50)
    },
    task:{
        width:"90%",
        paddingVertical : horizontalScale(10),
        backgroundColor:'#f4f4f3',
        elevation:5,
        alignItems :"center",
        justifyContent : "center",
        borderRadius: 10
    },
    inputContainer:{
        height:verticalScale(50),
        width:'90%',
        paddingHorizontal:horizontalScale(20),
        backgroundColor:'#ffffff',
        marginVertical:verticalScale(10),
        borderWidth:1,
        borderRadius:moderateScale(30),
        alignItems :"center",
        justifyContent : "center"
    },
    dateContainer:{
        height:verticalScale(50),
        width:'90%',
        paddingHorizontal:horizontalScale(20),
        backgroundColor:'#ffffff',
        marginVertical:verticalScale(10),
        borderWidth:1,
        borderRadius:moderateScale(30),
        alignItems :"center",
        justifyContent : "space-between",
        flexDirection : "row"
    },
    addButton: {
        backgroundColor : "green",
        height: horizontalScale(40),
        width : horizontalScale(100),
        marginTop: horizontalScale(30),
        alignItems : "center",
        justifyContent : "center",
        borderRadius: 10
    }
})