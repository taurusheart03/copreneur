import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import { doc, getDoc } from 'firebase/firestore';
import { useContext, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "../../config/auth-context.config";
import { db } from "../../settings/firebase";
import { colors } from '../../theme/colors';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function CV () {
    const {user} = useContext(AuthContext) 
    const [userInfo,setuserInfo] = useState(false)

    useEffect(()=>{
        const getUserInfo = async () => {
            try {
                const docSnap = await getDoc(doc(db,"users",user.uid))
                if(docSnap.exists()){
                    setuserInfo(docSnap.data())
                }
            } catch (error) {
                Alert.alert("an error ocured fetching user info")
                console.log("error",error)
                
            }
        }
        user !== null && getUserInfo()
    },[user])


    

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <ScrollView>
                    {/* header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>{userInfo.firstName} {userInfo.lastName}</Text>

                        <View  style={styles.subHeader}>
                            <Text style={styles.subTitle}>React Native Developer</Text>
                            <View style={styles.progress}>
                                <View style={styles.unitProgress}>
                                    <View style={styles.progressHeading}>
                                        <Entypo name="time-slot" size={24} color="black" />
                                        <Text style={styles.progressTitle}>Years</Text>
                                    </View>
                                    <Text style={styles.progressValue}>3</Text>
                                </View>
                                <View style={styles.unitProgress}>
                                    <View style={styles.progressHeading}>
                                        <Feather name="command" size={24} color="black" />
                                        <Text style={styles.progressTitle}>Level</Text>
                                    </View>
                                    <Text style={styles.progressValue}>Pro</Text>
                                </View>
                                <View style={styles.unitProgress}>
                                    <View style={styles.progressHeading}>
                                       <Entypo name="github-with-circle" size={24} color="black" />
                                        <Text style={styles.progressTitle}>Github</Text>
                                    </View>
                                    <Text style={styles.progressValue}>@manuxtr</Text>
                                </View>
                                 <View style={styles.unitProgress}>
                                    <View style={styles.progressHeading}>
                                       <Entypo name="email" size={24} color="black" />
                                        <Text style={styles.progressTitle}>Email</Text>
                                    </View>
                                    <Text style={styles.progressValue}>{userInfo.email}</Text>
                                </View>
                                <View style={styles.unitProgress}>
                                    <View style={styles.progressHeading}>
                                       <Entypo name="phone" size={24} color="black" />
                                        <Text style={styles.progressTitle}>PHONE</Text>
                                    </View>
                                    <Text style={styles.progressValue}>{userInfo.phoneNumber}</Text>
                                </View>
                                <View style={styles.unitProgress}>
                                <View style={styles.progressHeading}>
                                       <MaterialIcons name="school" size={24} color="black" />
                                        <Text style={styles.progressTitle}>QUALIFICATION</Text>
                                    </View>
                                    <Text style={styles.progressValue}>Bsc computer science</Text>
                                </View>
                            </View>
                        </View>
                    
                   

                    {/* skills */}
                    <View style = {styles.progress1}>
                        <Text style ={styles.title}>Skills</Text> 
                         <View style= {styles.unitProgress}>
                            <View style= {styles.progressHeading}>
                                <Ionicons name="logo-javascript" size={24} color="black" />
                                <Text style ={styles.progressTitle}>JAVASCRIPT</Text>
                            </View>
                         </View>
                         <View style= {styles.unitProgress}>
                            <View style= {styles.progressHeading}>
                                <Ionicons name="logo-react" size={24} color="black" />
                                <Text style= {styles.progressTitle} >REACT NATIVE</Text>
                            </View>
                         </View>
                         <View style= {styles.unitProgress}>
                            <View style= {styles.progressHeading}>
                                <MaterialCommunityIcons name="language-html5" size={24} color="black" />
                                <Text style= {styles.progressTitle} >HTML</Text>
                            </View>
                         </View>
                         <View style= {styles.unitProgress}>
                            <View style= {styles.progressHeading}>
                                <Ionicons name="logo-css3" size={24} color="black" />
                                <Text style= {styles.progressTitle} >CSS</Text>
                            </View>
                         </View>
                    </View>

                    {/* projects */}
                    <View>
                        <Text style={styles.title}>Project</Text>
                        
                    </View>

                    {/* contributions */}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    p: {
        fontSize: 16, //unit is point
        fontWeight: "bold"
    },
    header:{
        backgroundColor:colors.brown200,
        paddingBottom:30,
        paddingTop:30
    },
    title:{
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
    },
    subHeader:{
        alignItems: "center",
    },
    subTitle:{
        fontSize:24
    },
    progress:{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-around",
        width: "80%",
        marginTop: 16,
        gap:12
    
    },
    progress1:{
        
        paddingHorizontal:60,
        alignItems: "start",
        width: "100%",
        marginTop: 30,
        gap:12,
        backgroundColor:colors.brown200,
        paddingBottom:30

    
    },
    
    unitProgress:{
        display: "flex",
        flexDirection:"row",
        alignItems: "center",
        justifyContent:"space-between",
        backgroundColor:colors.gray200,
        borderRadius:10,
        padding:10,
        

    },
    progressHeading:{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap:12
        
    },
    progressTitle:{
        fontSize:14,
        fontWeight:"bold"
    },
    progressValue:{
         fontSize:14,
        fontWeight:"bold"
    }

})