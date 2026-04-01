import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
Font.register({
    family: 'Gujarati',
    src: '/fonts/NotoSansGujarati-Regular.ttf'
})
Font.register({
    family: 'Gujarati1',
    src: '/fonts/NotoSansGujarati-Bold.ttf'
})

const styles = StyleSheet.create({
    page: {
        padding: 20,
        fontSize: 9,
        borderColor: '#000',
    },
    container: {
        fontFamily:'Helvetica',
        borderWidth: 2,
        borderColor: '#000',
    },
    header: {
        fontSize:22,
        fontWeight:600,
        textAlign: 'center',
        paddingTop:15
    },
    font: {
        fontSize:10,
        fontWeight:600,
        paddingLeft:1,
    },
    font1: {
        fontSize:8.5,
        fontWeight:600,
    },
    main: {
        height:60,
        borderTop:2,
        borderBottom:2
    },
    set1:{
        height:30,
        width:'100%',
        flexDirection:'row',
    },
    m1: {width:'15%',paddingTop:7,},
    m2: {width:'43%',paddingTop:7, borderBottom:2,fontSize:11},
    m7: {width:'43%',paddingTop:7,paddingLeft:25,fontSize:11},
    m3: {width:'6.5%',borderRight:2,marginTop:-1,paddingTop:7,textAlign:'right',paddingRight:3},
    m4: {width:'18.7%',borderRight:2,borderBottom:2,marginTop:-1,paddingTop:7,paddingLeft:15,fontSize:11},
    m6: {width:'18.7%',borderRight:2,marginTop:-1,paddingTop:7,paddingLeft:15,fontSize:11},
    m5: {width:'12%',paddingTop:7,},

    set2:{
        height:30,
        width:'100%',
        flexDirection:'row',
    },
    table: {
        width:'100%',
        flexDirection:'row',
        borderBottom:2,
        height:23
    },
    table1: {
        width:'100%',
        flexDirection:'row',
        borderBottom:2,
        height:17
    },
    table2: {
        width:'100%',
        flexDirection:'row',
        borderBottom:2,
        height:25
    },
    t1:  {textAlign:'left',width:'8%',borderRight:2,paddingTop:13,},
    t2:  {textAlign:'left',width:'7%',borderRight:2,paddingTop:13,},
    t3:  {textAlign:'left',width:'8%',borderRight:2,paddingTop:13,},
    t4:  {textAlign:'left',width:'7%',borderRight:2,paddingTop:13,},
    t5:  {textAlign:'left',width:'9%',borderRight:2,paddingTop:13,},
    t6:  {textAlign:'left',width:'10%',borderRight:2,paddingTop:13,},
    t7:  {textAlign:'left',width:'6%',borderRight:2,paddingTop:13,},
    t8:  {textAlign:'left',width:'7%',borderRight:2,paddingTop:13,},
    t9:  {textAlign:'left',width:'7%',borderRight:2,paddingTop:13,},
    t10: {textAlign:'left',width:'10%',borderRight:2,paddingTop:13,},
    t11: {textAlign:'left',width:'10%',borderRight:2,paddingTop:13,},
    t12: {textAlign:'left',width:'9%',borderRight:2,paddingTop:13,},
    t13: {textAlign:'left',width:'9%',paddingTop:13,},

    a1:  {textAlign:'center',width:'8%',borderRight:2,paddingTop:5,},
    a2:  {textAlign:'center',width:'7%',borderRight:2,paddingTop:5,},
    a3:  {textAlign:'center',width:'8%',borderRight:2,paddingTop:5,},
    a4:  {textAlign:'center',width:'7%',borderRight:2,paddingTop:5,},
    a5:  {textAlign:'center',width:'9%',borderRight:2,paddingTop:5,},
    a6:  {textAlign:'center',width:'10%',borderRight:2,paddingTop:5,},
    a7:  {textAlign:'center',width:'6%',borderRight:2,paddingTop:5,},
    a8:  {textAlign:'center',width:'7%',borderRight:2,paddingTop:5,},
    a9:  {textAlign:'center',width:'7%',borderRight:2,paddingTop:5,},
    a10: {textAlign:'center',width:'10%',borderRight:2,paddingTop:5,},
    a11: {textAlign:'center',width:'10%',borderRight:2,paddingTop:5,},
    a12: {textAlign:'center',width:'9%',borderRight:2,paddingTop:5,},
    a13: {textAlign:'center',width:'9%',paddingTop:5,},

    footer: {
        textAlign: 'left',
        paddingTop: 10,
    },
    f_end: {
        height:260,
    }
});


export default function SurgeryConsentPrint() {
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text>VITAL CHART & NURSING NOTE</Text>
                    </View>
                    <View style={styles.main}>
                        <View style={styles.set1}>
                            <Text style={[styles.font,styles.m1]}>PATIENT NAME:-</Text>
                            <Text style={[styles.font,styles.m2]}>0</Text>
                            <Text style={[styles.font,styles.m3]}>OPD:-</Text>
                            <Text style={[styles.font,styles.m4]}>0</Text>
                            <Text style={[styles.font,styles.m5]}></Text>
                        </View>
                        <View style={styles.set2}>
                            <Text style={[styles.font,styles.m1]}>DATE:-</Text>
                            <Text style={[styles.font,styles.m7]}>00/01/1900</Text>
                            <Text style={[styles.font,styles.m3]}>IPD:-</Text>
                            <Text style={[styles.font,styles.m6]}>0</Text>
                            <Text style={[styles.font,styles.m5]}></Text>
                        </View>
                    </View>
                    <View style={styles.table}>
                        <Text style={[styles.font1,styles.a1]}>Time</Text>
                        <Text style={[styles.font1,styles.a2]}>SPO2</Text>
                        <Text style={[styles.font1,styles.a3]}>PULSE</Text>
                        <Text style={[styles.font1,styles.a4]}>RBS</Text>
                        <Text style={[styles.font1,styles.a5]}>TEMP</Text>
                        <Text style={[styles.font1,styles.a6]}>B.P.</Text>
                        <Text style={[styles.font1,styles.a7]}>DT</Text>
                        <Text style={[styles.font1,styles.a8]}>URINE</Text>
                        <Text style={[styles.font1,styles.a9]}>STOOL</Text>
                        <Text style={[styles.font1,styles.a10]}>EXERCISE</Text>
                        <Text style={[styles.font1,styles.a11]}>DRESSING</Text>
                        <Text style={[styles.font1,styles.a12]}>STAFF</Text>
                        <Text style={[styles.font1,styles.a13]}>SIGN</Text>
                    </View>
                    <View style={styles.table1}>
                        <Text style={[styles.font1,styles.a1]}></Text>
                        <Text style={[styles.font1,styles.a2]}>%</Text>
                        <Text style={[styles.font1,styles.a3]}>(MIN)</Text>
                        <Text style={[styles.font1,styles.a4]}>(MG%)</Text>
                        <Text style={[styles.font1,styles.a5]}>TEMP</Text>
                        <Text style={[styles.font1,styles.a6]}>MM OF HG</Text>
                        <Text style={[styles.font1,styles.a7]}>OUT</Text>
                        <Text style={[styles.font1,styles.a8]}>OUT</Text>
                        <Text style={[styles.font1,styles.a9]}>OUT</Text>
                        <Text style={[styles.font1,styles.a10]}></Text>
                        <Text style={[styles.font1,styles.a11]}></Text>
                        <Text style={[styles.font1,styles.a12]}>NAME</Text>
                        <Text style={[styles.font1,styles.a13]}></Text>
                    </View>
                    <View style={styles.table1}>
                        <Text style={[styles.font1,styles.a1]}></Text>
                        <Text style={[styles.font1,styles.a2]}></Text>
                        <Text style={[styles.font1,styles.a3]}></Text>
                        <Text style={[styles.font1,styles.a4]}></Text>
                        <Text style={[styles.font1,styles.a5]}></Text>
                        <Text style={[styles.font1,styles.a6]}></Text>
                        <Text style={[styles.font1,styles.a7]}></Text>
                        <Text style={[styles.font1,styles.a8]}></Text>
                        <Text style={[styles.font1,styles.a9]}></Text>
                        <Text style={[styles.font1,styles.a10]}></Text>
                        <Text style={[styles.font1,styles.a11]}></Text>
                        <Text style={[styles.font1,styles.a12]}></Text>
                        <Text style={[styles.font1,styles.a13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>8.00AM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>10.00AM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>12.00MD</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>2.00PM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>4.00PM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>6.00PM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>8:00PM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>10:00PM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>12:00MN</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                     <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>2.00AM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                     <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>4.00AM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                     <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>6.00AM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                     <View style={styles.table2} >
                        <Text style={[styles.font1,styles.t1]}>8.00AM</Text>
                        <Text style={[styles.font1,styles.t2]}></Text>
                        <Text style={[styles.font1,styles.t3]}></Text>
                        <Text style={[styles.font1,styles.t4]}></Text>
                        <Text style={[styles.font1,styles.t5]}></Text>
                        <Text style={[styles.font1,styles.t6]}></Text>
                        <Text style={[styles.font1,styles.t7]}></Text>
                        <Text style={[styles.font1,styles.t8]}></Text>
                        <Text style={[styles.font1,styles.t9]}></Text>
                        <Text style={[styles.font1,styles.t10]}></Text>
                        <Text style={[styles.font1,styles.t11]}></Text>
                        <Text style={[styles.font1,styles.t12]}></Text>
                        <Text style={[styles.font1,styles.t13]}></Text>
                    </View>
                    <View style={styles.footer}>
                        <Text style={styles.font}>SPECIAL NOTE:-MD PHYSICIAN / ANASTHETIC/ PHYSIOTHERAPIST / NURSING/ OTHER</Text>
                    </View>
                    <View style={styles.f_end}></View>
                </View>
            </Page>
        </Document >
    );
}


