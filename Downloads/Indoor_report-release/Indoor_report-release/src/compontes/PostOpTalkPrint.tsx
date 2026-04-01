import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

// Gujarati Font Register
Font.register({
    family: 'Gujarati',
    src: '/fonts/NotoSansGujarati-Regular.ttf'
});

const styles = StyleSheet.create({
    page: {
        padding: 20,
        fontSize: 9,
        borderColor: '#000',
    },
    container: {
        borderWidth: 2,
        borderColor: '#000',
    },
    header: {
        fontFamily: 'Gujarati',
        height: 40,
        fontSize: 24,
        fontWeight: 'bold',
        marginLeft: 2,
        textDecoration: 'underline',
    },
    line: {
        height: 9,
        borderBottomWidth: 2,
        borderColor: '#000',
    },
    font: {
        fontFamily: 'Gujarati',
        fontSize: 12,
    },
    font1: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    second: {
        borderTopWidth: 2,
        height: 23,
        width: "100%",
        flexDirection: 'row',
    },
    s1: { width: '70%', marginLeft: 17, paddingTop: 5, borderRightWidth: 2 },
    s2: { width: '30%', marginLeft: 13, paddingTop: 5 },

    third: {
        borderBottomWidth: 2,
        borderTopWidth: 1.5,
        height: 23,
        flexDirection: 'row',
    },

    t1: { width: '10%', textAlign: 'right', paddingTop: 5, borderRightWidth: 1.5, paddingRight: 3 },
    t2: { width: '10%', textAlign: 'left', paddingTop: 5, borderRightWidth: 1.5, paddingRight: 3 },
    t3: { width: '10%', textAlign: 'right', paddingTop: 5, borderRightWidth: 1.5, paddingRight: 3 },
    t4: { width: '10%', textAlign: 'left', paddingTop: 5, borderRightWidth: 1.5, paddingRight: 3 },
    t5: { width: '10%', textAlign: 'right', paddingTop: 5, borderRightWidth: 1.5, paddingRight: 3 },
    t6: { width: '10%', textAlign: 'left', paddingTop: 5, borderRightWidth: 1.5, paddingRight: 3 },
    t7: { width: '20%', textAlign: 'left', paddingTop: 5, borderRightWidth: 1.5, paddingRight: 3 },
    t8: { width: '20%', textAlign: 'left', paddingTop: 5, paddingRight: 3 },

    end: {
        borderTopWidth: 2,
        height: 50,
    },

    set1: {
        fontFamily: 'Gujarati',
        height: 19,
        width: '100%',
        flexDirection: 'row',
    },

    set2: {
        height: 31,
        fontFamily: 'Gujarati',
        width: '100%',
        flexDirection: 'row',
    },

    e1: { width: '70%', marginLeft: 10, paddingTop: 1 },
    e2: { width: '30%', paddingTop: 1 },

    e3: { width: '15%', textAlign: 'right', paddingTop: 2 },
    e6: { width: '39%', textAlign: 'right', paddingTop: 2 },
    e4: { width: '15%', textAlign: 'center', paddingTop: 2 },
    e5: { width: '31%', marginLeft: 10, marginTop: -5, paddingLeft: 6, paddingTop: 1, borderLeftWidth: 2, borderTopWidth: 2 },

    blank: {
        borderBottomWidth: 1,
        borderBottomStyle: 'dotted',
        paddingLeft: 3,
        paddingTop: 3,
        paddingBottom: 3,
        fontSize:12,

    },
});

export default function PostOpTalkPrint({ notes = ["દર્દી ને ઓપરેશન સમજ આપવામાંdfghjhrtyuiohjkdhgjukil આવીhjfmrffgbjbgnjgkviikjjjhjhhgtg hhxsdudjdn.",
    "રિસ્ક અને લાભ સમજાવ્યા. gyhdctdhjdcmdchyjhdyetehnrbgdtghedhetdhedgctesdhev.", "fdrgddffdsgedgeefgbcgfgtygwdgehyefjfrgyrjgnutjddccfddvdvff",
    "jejeiklkpede4545","drftghju76rertyui","ewrtyuioldfghjkl","wertyuiowertyu"] }) {


    const finalNotes: string[] = Array.isArray(notes)
        ? notes
        : Object.values(notes);


    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.container}>

                    <View style={styles.line}></View>

                    <View style={styles.header}>
                        <Text>ઓપરેશન વાળા દર્દી તથા સગા સાથે થયેલ મૌખિક રજૂઆત</Text>
                    </View>

                    <View style={styles.second}>
                        <Text style={[styles.font, styles.s1]}>દર્દી:-</Text>
                        <Text style={[styles.font, styles.s2]}>ફોન નં.:-</Text>
                    </View>

                    <View style={styles.third}>
                        <Text style={[styles.font1, styles.t1]}>OPD NO:-</Text>
                        <Text style={[styles.font1, styles.t2]}></Text>
                        <Text style={[styles.font1, styles.t3]}>IPD NO:-</Text>
                        <Text style={[styles.font1, styles.t4]}></Text>
                        <Text style={[styles.font1, styles.t5]}>DATE:-</Text>
                        <Text style={[styles.font1, styles.t6]}></Text>
                        <Text style={[styles.font1, styles.t7]}></Text>
                        <Text style={[styles.font1, styles.t8]}></Text>
                    </View>

                    {finalNotes.map((item, i) => (
                        <View  key={i}  style={[ styles.blank,  i === finalNotes.length - 1  ? { borderBottomWidth: 0 } : {} ]} >
                            <Text style={[styles.font]}>
                                {item}
                            </Text>
                        </View>
                    ))}


                    <View style={styles.end}>
                        <View style={styles.set1}>
                            <Text style={[styles.font, styles.e1]}>દર્દીના સગા (૧):-</Text>
                            <Text style={[styles.font, styles.e2]}>સબંધ:-</Text>
                        </View>
                        <View style={styles.set2}>
                            <Text style={[styles.font, styles.e3]}>ફોન ન.:-</Text>
                            <Text style={[styles.font, styles.e6]}></Text>
                            <Text style={[styles.font, styles.e4]}>સગા(૧) ની સહી</Text>
                            <Text style={[styles.font, styles.e5]}>જમણા / ડાબા હાથ નો અગુઠો</Text>
                        </View>
                    </View>

                    <View style={styles.end}>
                        <View style={styles.set1}>
                            <Text style={[styles.font, styles.e1]}>દર્દીના સગા (૨):-</Text>
                            <Text style={[styles.font, styles.e2]}>સબંધ:-</Text>
                        </View>
                        <View style={styles.set2}>
                            <Text style={[styles.font, styles.e3]}>ફોન ન.:-</Text>
                            <Text style={[styles.font, styles.e6]}></Text>
                            <Text style={[styles.font, styles.e4]}>સગા(૨) ની સહી</Text>
                            <Text style={[styles.font, styles.e5]}>જમણા / ડાબા હાથ નો અગુઠો</Text>
                        </View>
                    </View>

                </View>
            </Page>
        </Document>
    );
}