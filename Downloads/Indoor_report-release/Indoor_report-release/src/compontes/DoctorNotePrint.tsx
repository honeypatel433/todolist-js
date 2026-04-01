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
        fontFamily: 'Helvetica',
        borderWidth: 2,
        borderColor: '#000',
    },
    font:{
        fontSize:11,
        fontWeight:'600' ,   
    },
    font1:{
        fontSize:10,
        fontWeight:'600',    
    },
    font2: {
        fontSize: 9,
        fontWeight:'600',
    },
    header: {
        height: 60,
        borderBottom:1.5
    },
    main:{ width:'100%',height:22,flexDirection:'row',borderBottom:1.5},

    m1:{width:'11%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    m2:{width:'59%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    m3:{width:'11%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    m4:{width:'19%',textAlign:'left',paddingLeft:1,paddingTop:5},

    second:{ width:'100%',height:22,flexDirection:'row',borderBottom:1.5},

    s1:{width:'11%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    s2:{width:'20%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    s3:{width:'19%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    s4:{width:'20%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    s5:{width:'11%',textAlign:'left',paddingLeft:1,paddingTop:5,borderRight:1.5},
    s6:{width:'19%',textAlign:'left',paddingLeft:1,paddingTop:5},

    sec:{width:'100%',height:22,justifyContent:'center',alignItems:'center',borderBottom:1.5,paddingLeft:85},

    third:{ width:'100%',height:650,flexDirection:'row'},

    set1:{width:'50%',height:'100%',borderRight:1.5},

    t1:{width:'100%',textAlign:'center',paddingLeft:1,paddingTop:5,textDecoration:'underline',paddingBottom:4,textDecorationColor:'#000'},
    t2:{width:'100%',textAlign:'left',paddingLeft:1,paddingTop:5,height:20},
    t3:{width:'100%',textAlign:'center',paddingLeft:1,paddingTop:5},

    set2:{width:'50%',height:'100%'},

    d1: {width:'100%',textAlign:'left',paddingLeft:2,paddingTop:5},
    d2:{width:'100%',textAlign:'left',paddingLeft:2,paddingTop:5,paddingBottom:95,},
    d3:{width:'100%',textAlign:'left',paddingLeft:2,paddingTop:5,borderTop:1.5},
});

export default function DoctorNotePrint() {
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text>PATEL CHILDREN AND ORTHOPEDIC HOSPITAL</Text>
                        <Text>3rd,Floor,above zudio,sarthana business hub,sarthana jakat naka,varachha main road, surat-395009</Text>
                    </View>
                    <View style={styles.main}>
                        <Text style={[styles.font,styles.m1]}>PT'NAME</Text>
                        <Text style={[styles.font,styles.m2]}></Text>
                        <Text style={[styles.font,styles.m3]}>OPD NO:-</Text>
                        <Text style={[styles.font,styles.m4]}></Text>
                    </View>
                    <View style={styles.second}>
                        <Text style={[styles.font,styles.s1]}>DATE:-</Text>
                        <Text style={[styles.font,styles.s2]}></Text>
                        <Text style={[styles.font,styles.s3]}>Time:-</Text>
                        <Text style={[styles.font,styles.s4]}></Text>
                        <Text style={[styles.font,styles.s5]}>IPD NO:-</Text>
                        <Text style={[styles.font,styles.s6]}></Text>
                    </View>
                    <View style={styles.sec}><Text style={styles.font}>GIVEN</Text></View>
                    <View style={styles.third}>
                        <View style={styles.set1}>
                            <Text style={[styles.font1,styles.t1]}>CLINICAL FINDINGS</Text>
                            <Text style={[styles.font1,styles.t2]}></Text>
                            <Text style={[styles.font2,styles.t3]}>S/B DR.HITESH KUKADIYA</Text>
                        </View>
                        <View style={styles.set2}>
                            <Text style={[styles.font1, styles.d1]}>-INI.POWERCEF 1.5 GM /INJ. CETIL 1.5G {'\n'}{'\n'}    IV BD/TDS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>-INJ.MERO 1GM/INJ.PIPZO 4.5 MG+INJ.NS 100ML{'\n'}{'\n'}   IV BD/TDS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>-INJ. PANTIN 40MG/ INJ DEXONA 4MG {'\n'}{'\n'}   IV BD/TDS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>-INJ.MIKACIN 250/500 MG /INJ.CLID {'\n'}{'\n'}   IV BD/TDS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>-INJ R-LOC 2ML / INJ.PERISET {'\n'}{'\n'}   IV BD/TDS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>-INJ.DOLOKIND AQ + 100ML NS {'\n'}{'\n'}    IV BD/TDS/SOS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>-INJ. NS/ RL/DNS 500ML+INJ.JACFOL GOLD{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>(IV)100ML PER HOUR SLOWLY/FAST /SOS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}></Text>
                            <Text style={[styles.font1, styles.d1]}>INJ.TRAMASURE + INJ.NS 100 ML {'\n'}{'\n'}   IV BD/TDS/SOS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>INJ. T.T 0.5ML IM STAT{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>INJ.DOLOKIND AQ IM STAT{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>INJ.ZOCEF 750 MG IV BD{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>INJ.MEGAZOLID 300ML IV BD{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d1]}>TAB.CHYMOKEN FORTE 1TDS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d2]}>INJ.DOXASON S-MАХ 1.5 MG{'\n'}{'\n'}    IV OD/BD /TDS{'\n'}{'\n'}</Text>
                            <Text style={[styles.font1, styles.d3]}>-WATCH FOR VITALS AND INFORM TO DOCTOR SOS</Text>
                        </View>
                    </View>
                </View>
            </Page>
        </Document >
    );
}


