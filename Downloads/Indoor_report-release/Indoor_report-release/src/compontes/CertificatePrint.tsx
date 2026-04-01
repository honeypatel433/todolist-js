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
        fontFamily: 'Gujarati',
        borderWidth: 2,
        borderColor: '#000',
    },
    header: {
        height: 60,
    },
    cash: {
        flexDirection: 'row',
        width: '100%',
    },
    first: { width: '55%', padding: 5 },
    second: { width: '45%', borderBottom: 2, borderTop: 2, borderLeft: 2, flexDirection: 'row', },

    c1: { width: '25%', padding: 7 },
    c2: { width: '30%', padding: 7 },
    c3: { width: '45%', padding: 7 },

    font1: {
        fontFamily: 'Gujarati',
        fontSize: 13,
    },
    font: {
        fontFamily: 'Helvetica',
        fontSize: 9,
    },
    start: {
        width: '100%',
    },
    s1: { width: '20%', padding: 2 },
    s2: { width: '80%', padding: 2 },
    s3: { width: '100%', padding: 2 },
    e1: { width: '100%', padding: 2 },
    center: {
        width: '100%',
    },
    end: {
        width: '100%',
    },
    set1: { width: '100%', padding: 2,flexDirection:'row' },
    set2: { width: '100%', padding: 2,flexDirection:'row' },
    set3: { width: '100%', padding: 2 },

    sub: {
        fontFamily: 'Gujarati',
        fontSize: 16,
        textAlign: 'center',
        textDecoration: 'underline',
    },
    p1:{textAlign:'right',width:'60%',padding:2},
    p2:{textAlign:'center',width:'20%',padding:2,borderBottom:2},
    p3:{textAlign:'left',width:'20%',padding:2},
    p4:{textAlign:'center',width:'20%',padding:2},
    p5:{textAlign:'center',width:'60%',padding:2},
    p6:{textAlign:'left',width:'20%',padding:2},
    p7:{textAlign:'left',width:'100%',padding:1,borderBottom:1,borderBottomColor:'#eaeaea'},
    footer: {
        borderTop: 2,
        height: 70,
    },
    f1: { fontSize: 25, textAlign: 'right', paddingRight: 20, paddingTop: 10 },

    blank: { height:20},
    blank1: { height:15},
    blank2: { height:140},
    blank3: { height:25,borderTop:2},

    patient: {height:25,width: '100%', padding: 2 ,borderBottom:2,borderTop:2},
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
                    <View style={styles.cash}>
                        <View style={styles.first}></View>
                        <View style={styles.second}>
                            <Text style={[styles.font, styles.c1]}>CASH NO</Text>
                            <Text style={[styles.font, styles.c2]}></Text>
                            <Text style={[styles.font, styles.c3]}>HOSPITAL USE ONLY</Text>
                        </View>
                    </View>
                    <View style={styles.start}>
                        <Text style={[styles.font1 ,styles.s1]}>પ્રતિ:-</Text>
                        <Text style={[styles.font1 ,styles.s2]}></Text>
                    </View>
                    <View style={styles.center}>
                        <Text style={[styles.font1 ,styles.s3]}>પોલીસ સ્ટેશન </Text>
                    </View>
                    <View style={styles.end}>
                        <Text style={[styles.font1 ,styles.e1]}>સુરત</Text>
                    </View>
                    <View style={styles.blank}></View>
                    <View><Text style={[styles.sub]}>વિષય:- સારવાર સર્ટિફિકેટ આપવા બાબત</Text></View>
                    <View style={styles.blank1}></View>
                    <View style={styles.set1}>
                        <Text style={[styles.font1, styles.p1]}>આથી આપ સાહેબશ્રીને જણાવવાનું કે મારી હોસ્પિટલમાં તા.</Text>
                        <Text style={[styles.font1, styles.p2]}></Text>
                        <Text style={[styles.font1, styles.p3]}>... ના રોજ</Text>
                    </View>
                    <View style={styles.set2}>
                        <Text style={[styles.font1, styles.p4]}>OPD BASE દર્દી </Text>
                        <Text style={[styles.font1, styles.p5]}></Text>
                        <Text style={[styles.font1, styles.p6]}>BOTAD</Text>
                    </View>
                    <View style={styles.set3}><Text style={[styles.font1, styles.p7]}>ને મારામારી મારામારી /વાહન અકસ્માત માં નીચે મુજબની ઇજા થયેલ છે.</Text></View>

                    <View style={styles.blank2}></View>
                    <View style={styles.patient}><Text style={[styles.font1,{paddingLeft:40}]}>હોસ્પિટલમાં દર્દીની નીચે મુજબની સારવાર કરવામાં આવી છે.</Text></View>
                    <View style={styles.blank2}></View>

                    <View style={styles.blank3}></View>

                    <View style={styles.footer}>
                        <Text style={styles.f1}></Text>
                    </View>
                </View>
            </Page>
        </Document >
    );
}


