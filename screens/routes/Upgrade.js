import react, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Image,
    View,
    Dimensions,
    Text,
    Pressable,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Dropdown } from 'react-native-element-dropdown';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import Sub_header from '../components/Sub_header';
import Header from '../components/Header';
import Footer from '../components/Footer';
import getStudentDetails from '../../query/get_student_details';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as ImagePicker from 'expo-image-picker';
import helpers from '../../mics/helpers';


const data = [
    { label: 'Room', value: 'Room' },
    { label: 'Food', value: 'Food' },
    // { label: 'Both', value: 'Both' },
];
const room = [
    { label: '2 in 1 AC', value: '2 in 1 AC' },
    { label: '3 in 1 AC', value: '3 in 1 AC' },
    { label: '4 in 1 AC', value: '4 in 1 AC' },
    { label: '5 in 1 AC', value: '5 in 1 AC' },
    { label: '6 in 1 AC', value: '6 in 1 AC' },
    { label: '7 in 1 AC', value: '7 in 1 AC' }
];
const food = [
    { label: 'Eggeterian', value: 'Eggeterian' },
    { label: 'Non-Veg', value: 'Non-Veg' },
    { label: 'Veg', value: 'Veg' },
];

export default function Profile() {
    const [planValue, setPlan] = useState(null);
    const [roomValue, setRoom] = useState(null);
    const [foodValue, setFood] = useState(null);
    const [isPlanFocus, setIsPlan] = useState(false);
    const [isRoomFocus, setIsRoom] = useState(false);
    const [isFoodFocus, setIsFood] = useState(false);

    return (
        <SafeAreaView >
            <Header />
            <Sub_header title="Upgrade" />
            <ScrollView style={{ marginBottom: "45%", height: "auto", padding: 10 }}>
                <View style={{ marginTop: 5, height: "auto" }}>

                    <View style={styles.field}>
                        <Text style={[styles.label, {
                            marginBottom: 5,
                        }]}>Choose your upgradation plan</Text>
                        <Dropdown
                            style={[styles.dropdown, isPlanFocus && { borderColor: 'blue' }]}
                            data={data}
                            // search
                            maxHeight={500}
                            labelField="label"
                            valueField="value"
                            placeholder={!isPlanFocus ? 'Select Plan' : '...'}
                            //searchPlaceholder="Search..."
                            value={planValue}
                            onFocus={() => setIsPlan(true)}
                            onBlur={() => setIsPlan(false)}
                            onChange={item => {
                                setPlan(item.value);
                                setIsPlan(false);
                            }}
                        />
                    </View>

                    {
                        planValue == "Room" ?
                            (<View style={styles.field}>
                                <Text style={[styles.label, {
                                    marginBottom: 5,
                                    marginTop: 10
                                }]}>Choose your room</Text>
                                <View style={{ flexDirection: "row", alignSelf: "center" }}>
                                    {/* <Text style={styles.label}>Select Document</Text> */}

                                    <Dropdown
                                        style={[styles.dropdown_custom, isRoomFocus && { borderColor: 'blue' }]}
                                        data={room}
                                        // search
                                        maxHeight={500}
                                        labelField="label"
                                        valueField="value"
                                        placeholder={!isRoomFocus ? 'Select Room' : '...'}
                                        //searchPlaceholder="Search..."
                                        value={roomValue}
                                        onFocus={() => setIsRoom(true)}
                                        onBlur={() => setIsRoom(false)}
                                        onChange={item => {
                                            setRoom(item.value);
                                            setIsRoom(false);
                                        }}
                                    />
                                    <Pressable
                                        style={[styles.button1, { justifyContent: 'center' }]}
                                        onPress={ async() => { 
                                            if (roomValue != null) {
                                            var res = await helpers.postMethod('/student/secure/upgrade', {
                                                request_value: roomValue,
                                                request_type: "Room"
                                            });
                                            var data = res.data;
                                            if (data.status == 201) {
                                                
                                                alert("Your request has been submitted successfully");
                                            } else {
                                                alert(data.message);
                                            }
                                        }else{
                                            alert("Please choose room type")
                                        }
                                        }}
                                    >
                                        <Text style={[styles.text1, {
                                            fontSize: 15,
                                            padding: 5
                                        }]}>Submit Request</Text>
                                    </Pressable>
                                </View>
                            </View>) : (
                                <></>
                            )}
                    {
                        planValue == "Food" ?
                            (<View style={styles.field}>
                                <Text style={[styles.label, {
                                    marginBottom: 5,
                                    marginTop: 10
                                }]}>Choose your food</Text>
                                <View style={{ flexDirection: "row", alignSelf: "center" }}>
                                    {/* <Text style={styles.label}>Select Document</Text> */}

                                    <Dropdown
                                        style={[styles.dropdown_custom, isFoodFocus && { borderColor: 'blue' }]}
                                        data={food}
                                        // search
                                        maxHeight={500}
                                        labelField="label"
                                        // style={{width: Dimensions.get('window').width / 4}}
                                        valueField="value"
                                        placeholder={!isFoodFocus ? 'Select Food' : '...'}
                                        //searchPlaceholder="Search..."
                                        value={foodValue}
                                        onFocus={() => setIsFood(true)}
                                        onBlur={() => setIsFood(false)}
                                        onChange={item => {
                                            setFood(item.value);
                                            setIsFood(false);
                                        }}
                                    />
                                    <Pressable
                                        style={[styles.button1, { justifyContent: 'center' }]}
                                        onPress={async () => {
                                            if (foodValue != null) {
                                                var res = await helpers.postMethod('/student/secure/upgrade', {
                                                    request_value: foodValue,
                                                    request_type: "Food"
                                                });
                                                var data = res.data;
                                                if (data.status == 201) {
                                                    
                                                    alert("Your request has been submitted successfully");
                                                } else {
                                                    alert(data.message);
                                                } 
                                            }else{
                                                alert("Please choose food preference")
                                            }
                                          
                                         }}
                                    >
                                        <Text style={[styles.text1, {
                                            fontSize: 15,
                                            padding: 5
                                        }]}>Submit Request</Text>
                                    </Pressable>
                                </View>
                            </View>) : (
                                <></>
                            )}
                </View>
            </ScrollView>
            {/* <Footer /> */}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        //  flex: 4,
        //  flexDirection: 'column',
    },
    field: {
    },
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 5,
        borderRadius: 10,
        elevation: 1,
        backgroundColor: '#601d6a',
        marginLeft: 25,
    },
    button1: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 5,
        borderRadius: 10,
        elevation: 1,
        backgroundColor: '#DDDDDD',
        marginLeft: 25,
    },
    label: {
        fontSize: 14,
        lineHeight: 18,
        letterSpacing: 0.25,
        paddingLeft: 10,
    },
    text: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: 'white',
    },
    text1: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: '#601d6a',
    },
    input: {
        height: 40,
        margin: 10,
        borderWidth: 0,
        padding: 10,
        backgroundColor: '#e6e6e6',
        borderRadius: 0,
    },
    dropdown: {
        height: 50,
        width: "100%",
        borderColor: '#601d6a',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 10,
    },
    dropdown_custom: {
        height: 50,
        width: "55%",
        borderColor: '#601d6a',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 10,
    },
});
