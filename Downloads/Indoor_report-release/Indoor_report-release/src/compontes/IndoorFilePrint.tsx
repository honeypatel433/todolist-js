import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    body: {
        fontFamily: 'Helvetica'
    },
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
        height: 60,
    },
    main: {
        borderTop: 1,
        borderColor: '#000',
        height: 30,
        flexDirection: 'row',
    },
    ipd: {
        width: '70%',
        fontSize: 19,
        fontWeight: 600,
        paddingTop: 2,
        textAlign: 'center',
        textDecoration: 'underline',
        fontStyle: 'italic',
        marginLeft: 30,
    },
    // file: {
    //     borderBottomWidth: 2,
    //     marginLeft: 150,
    //     marginRight: 60,
    // },
    row: {
        width: '35%',
        borderWidth: 2,
        borderColor: '#000',
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontWeight: 600,
        margin: -2
    },
    rec: {
        width: 90,
        fontSize: 10,
        paddingTop: 10,
        marginLeft: 2
    },
    use: {
        width: 50,
        fontSize: 8,
        paddingTop: 7,
    },
    second: {
        height: 50,
        borderTop: 1,
        borderColor: '#000',
        paddingLeft: 2,
    },
    label: {
        paddingTop: 12,
        flexDirection: 'row',
    },
    font: {
        fontSize: 11,
        fontWeight: 600,
    },
    name: {
        width: '80%',
    },
    opd: {
        width: '20%'
    },
    add: {
        width: '50%'
    },
    area: {
        width: '30%'
    },
    ipdn: {
        width: '20%'
    },
    third: {
        height: 70,
        borderTop: 1,
        borderColor: '#000',
        paddingLeft: 2,
    },
    col: {
        paddingTop: 6,
        paddingBottom: 1,
        flexDirection: 'row',
        borderBottom: 0.2,
        borderBottomColor: '#000',
    },
    col1: {
        paddingTop: 12,
        flexDirection: 'row',
    },
    city: {
        width: '20%',
        textAlign: 'right',
    },
    ph: {
        width: '20%',
        textAlign: 'right',
    },
    namer: {
        width: '35%',
        textAlign: 'right',
    },
    rel: {
        width: '35%',
        textAlign: 'right',
    },
    mobile: {
        width: '20%',
        textAlign: 'right',
    },
    scheem: {
        width: '35%',
        textAlign: 'right',
    },
    third1: {
        height: 9,
        borderTop: 1,
        borderColor: '#000',
    },
    col2: {
        height:25,
        paddingTop: 10,
        borderTop: 1,
        borderColor: '#000',
        flexDirection: 'row',
    },
    cons: {
        width: '21%',
        textAlign: 'right',
    },
    forth: {
        width: '100%',
        borderTop: 1,borderColor: '#000',
        flexDirection: 'row',
        height: 25,
    },
    cell: {
        flexDirection: 'row',
        width: '55%',
        borderRight: 1,borderColor: '#000',
        paddingTop: 10,
    },
    mlc: {
        width: '45%',
        textAlign: 'center',
        paddingTop: 10,
    },
    fifth: {
        height: 70,
        borderTop: 1,borderColor: '#000',
    },
    head: {
        flexDirection: 'row',
        width: '100%',
        height: 20,
        marginBottom: -5,
    },
    h1: { width: '22%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 6 },
    h2: { width: '25%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 6 },
    h3: { width: '25%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 6 },
    h4: { width: '28%', textAlign: "center", paddingTop: 6 },

    date: {
        flexDirection: 'row',
        marginTop: 5,
        borderTop: 1,borderColor: '#000',
        height: 25,
        marginBottom: -5,
    },
    time: {
        flexDirection: 'row',
        marginTop: 3,
        borderTop: 1,borderColor: '#000',
        height: 25,
        marginBottom: 4,
    },
    d1: { width: '11%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 5 },
    d2: { width: '11%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 5 },
    d3: { width: '10%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 5 },
    d4: { width: '15%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 5 },
    d5: { width: '10%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 5 },
    d6: { width: '15%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 5 },
    d7: { width: '11%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 5 },
    d8: { width: '17%', textAlign: "left", paddingTop: 5 },

    sixth: {
        height: 100,
        borderTop: 1,borderColor: '#000',
        marginTop: -6,
    },
    box: {
        height: 100,
        borderTop: 1,borderColor: '#000',
    },
    boxfirst: {
        flexDirection: 'row',
        borderBottom: 1,borderColor: '#000',
        height: 23,
    },
    b1: { width: '23%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    b2: { width: '13%', textAlign: "left", borderRightWidth: 1, borderColor: '#000',paddingTop: 4 },
    b3: { width: '12%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    b4: { width: '10%', textAlign: "left", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    b5: { width: '46%', textAlign: "left", paddingTop: 4 },

    boxsecond: {
        flexDirection: 'row',
        borderBottom: 1,borderColor: '#000',
        height: 23,
    },
    s1: { width: '22%', textAlign: "center", borderRightWidth: 1, paddingTop: 4 },
    s2: { width: '68%', textAlign: "left", paddingTop: 4 },

    boxthird: {
        flexDirection: 'row',
        borderBottom: 1,borderColor: '#000',
        height: 23,
        width: '100%'
    },
    t1: { width: '11%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t2: { width: '12%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t3: { width: '13%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t4: { width: '12%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t5: { width: '10%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t6: { width: '15%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t7: { width: '11%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t8: { width: '10%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 4 },
    t9: { width: '11%', textAlign: "center", paddingTop: -1 },

    boxforth: {
        flexDirection: 'row',
        height: 30,
        width: '100%',
        marginBottom: -5,
    },

    footer: {
        height: 110,
        borderTop: 1,borderColor: '#000',
        width: '100%'
    },
    footerfirst: {
        height: 30,
        borderBottom: 1,borderColor: '#000',
        flexDirection: 'row',
        width: '100%',
    },

    f1: { width: '50%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    f2: { width: '50%', textAlign: "center", paddingTop: 7 },

    footerSecond: {
        height: 30,
        flexDirection: 'row',
        borderBottom: 1,borderColor: '#000',
        width: '100%',
    },

    y1: { width: '10%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    y2: { width: '10%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    y3: { width: '10%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    y4: { width: '20%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    y5: { width: '16%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    y6: { width: '12%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    y7: { width: '12%', textAlign: "center", borderRightWidth: 1,borderColor: '#000', paddingTop: 7 },
    y8: { width: '10%', textAlign: "center", paddingTop: 7 },

    footerthird: {
        height: 30,
        flexDirection: 'row',
        borderBottom: 1,borderColor: '#000',
        width: '100%',
    },
    footerlast: {
        height: 30,
        flexDirection: 'row',
        width: '100%',
    }

});

export default function IndoorFilePrint() {
    return (
        <Document>
            <Page size="A4" style={styles.page}>

                <View style={styles.container}>
                    <View style={styles.header}>
                        <Text>PATEL CHILDREN AND ORTHOPEDIC HOSPITAL</Text>
                        <Text>3rd,Floor,above zudio,sarthana business hub,sarthana jakat naka,varachha main road, surat-395009</Text>
                    </View>
                    <View style={styles.main}>
                        <View style={styles.ipd}>
                            <Text>INDOOR FILE</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.rec}>RECORD NO:-</Text>
                            <Text style={styles.use}>HOSPITAL USE ONLY</Text>
                        </View>
                    </View>
                    <View style={styles.second}>
                        <View style={styles.label}>
                            <Text style={[styles.font, styles.name]}>Name of the Patient:-</Text>
                            <Text style={[styles.font, styles.opd]}>Opd NO:-</Text>
                        </View>
                        <View style={styles.label}>
                            <Text style={[styles.font, styles.add]}>Address:-</Text>
                            <Text style={[styles.font, styles.area]}>AREA:-</Text>
                            <Text style={[styles.font, styles.ipdn]}>Ipd NO:-</Text>
                        </View>
                    </View>
                    <View style={styles.third}>
                        <View style={styles.col}>
                            <Text style={[styles.font, styles.city]}>CITY :-</Text>
                            <Text style={[styles.font, { width: '40%', marginLeft: 3 }]}></Text>
                            <Text style={[styles.font, styles.ph]}>PHONE:-</Text>
                            <Text style={[styles.font, { width: '40%', marginLeft: 3 }]}></Text>
                        </View>
                        <View style={styles.col1}>
                            <Text style={[styles.font, styles.namer]}>Name of the Relative:-</Text>
                            <Text style={[styles.font, { width: '40%', marginLeft: 3 }]}></Text>
                            <Text style={[styles.font, styles.rel]}>Relation:-</Text>
                            <Text style={[styles.font, { width: '40%', marginLeft: 3 }]}></Text>
                        </View>
                        <View style={styles.col1}>
                            <Text style={[styles.font, styles.mobile]}>Mobile No:-</Text>
                            <Text style={[styles.font, { width: '10%', marginLeft: 3 }]}></Text>
                            <Text style={[styles.font, styles.scheem]}>SCHEEM:-</Text>
                            <Text style={[styles.font, { width: '30%', marginLeft: 3 }]}>MEDICLAM</Text>
                        </View>
                    </View>
                    <View style={styles.third1}>
                    </View>
                    <View style={styles.col2}>
                        <Text style={[styles.font, styles.cons]}>Consult Dr:-</Text>
                        <Text style={[styles.font, { width: '70%', marginLeft: 20 }]}>DR.HITESH KUKADIYA (M.S.ORTHO)(M.C.H(ORTHO))</Text>
                    </View>
                    <View style={styles.third1}>
                    </View>
                    <View style={styles.forth}>
                        <View style={styles.cell}>
                            <Text style={[styles.font, { width: '50%', textAlign: 'right' }]}>Mediclaim: YES/NO</Text>
                            <Text style={[styles.font, { width: '50%', textAlign: 'left', marginLeft: 10 }]}>Incurance company:-</Text>
                        </View>
                        <Text style={[styles.font, styles.mlc]}>MLC: YES/NO</Text>
                    </View>
                    <View style={styles.third1}>
                    </View>
                    <View style={styles.fifth}>
                        <View style={styles.head}>
                            <Text style={[styles.h1, styles.font]}>Admission</Text>
                            <Text style={[styles.h2, styles.font]}>Operation/Procedure</Text>
                            <Text style={[styles.h3, styles.font]}>Discharge</Text>
                            <Text style={[styles.h4, styles.font]}>DAMA/DEATH/LAMA</Text>
                        </View>
                        <View style={styles.date}>
                            <Text style={[styles.d1, styles.font]}>Date:-</Text>
                            <Text style={[styles.d2, styles.font]}></Text>
                            <Text style={[styles.d3, styles.font]}>Date:-</Text>
                            <Text style={[styles.d4, styles.font]}></Text>
                            <Text style={[styles.d5, styles.font]}>Date:-</Text>
                            <Text style={[styles.d6, styles.font]}></Text>
                            <Text style={[styles.d7, styles.font]}>Date:-</Text>
                            <Text style={[styles.d8, styles.font]}></Text>
                        </View>
                        <View style={styles.time}>
                            <Text style={[styles.d1, styles.font]}>Time:-</Text>
                            <Text style={[styles.d2, styles.font]}></Text>
                            <Text style={[styles.d3, styles.font]}>Time:-</Text>
                            <Text style={[styles.d4, styles.font]}></Text>
                            <Text style={[styles.d5, styles.font]}>Time:-</Text>
                            <Text style={[styles.d6, styles.font]}></Text>
                            <Text style={[styles.d7, styles.font]}>Time:-</Text>
                            <Text style={[styles.d8, styles.font]}></Text>
                        </View>
                    </View>
                    <View style={styles.sixth}>
                        <View style={{ height: 50, width: '100%', flexDirection: 'row' }}>
                            <View style={{ borderRightWidth:1, width: '22%', borderBottom: 1 ,borderColor: '#000',}}>
                                <Text style={[styles.font, { marginTop: 18 }]}>
                                    Patient Complaint:
                                </Text>
                            </View>
                            <Text style={{ width: '68%' }}></Text>
                        </View>
                        <View style={{ height: 50, width: '100%', flexDirection: 'row' }}>
                            <View style={{ borderRightWidth: 1, width: '22%' ,borderColor: '#000',}}>
                                <Text style={[styles.font, { marginTop: 16, textAlign: 'center' }]}>
                                    Patient History:
                                </Text>
                            </View>
                            <Text style={{ width: '68%' }}></Text>
                        </View>
                    </View>
                    <View style={styles.sixth}>
                        <View style={{ height: 50, width: '100%', flexDirection: 'row' }}>
                            <View style={{ borderRightWidth: 1, width: '22%', borderBottom: 1 ,borderColor: '#000',}}>
                                <Text style={[styles.font, { marginTop: 13, textAlign: 'center' }]}>
                                    Provisional{'\n'}Diagnosis:
                                </Text>
                            </View>
                            <Text style={{ width: '68%' }}></Text>
                        </View>
                        <View style={{ height: 50, width: '100%', flexDirection: 'row' }}>
                            <View style={{ borderRightWidth: 1, width: '22%',borderColor: '#000', }}>
                                <Text style={[styles.font, { marginTop: 17, textAlign: 'center' }]}>
                                    Rx Given at Hospital
                                </Text>
                            </View>
                            <Text style={{ width: '68%' }}></Text>
                        </View>
                    </View>
                    <View style={styles.third1}>
                    </View>
                    <View style={styles.box}>
                        <View style={styles.boxfirst}>
                            <Text style={[styles.b1, styles.font]}>Allergies:-</Text>
                            <Text style={[styles.b2, styles.font,{marginLeft:1}]}>NO/YES</Text>
                            <Text style={[styles.b3, styles.font]}>if Yes:-</Text>
                            <Text style={[styles.b4, styles.font]}></Text>
                            <Text style={[styles.b5, styles.font,{marginLeft:1}]}>Drugs/Food/Latex/Dyes/Contrast/Other</Text>
                        </View>
                        <View style={styles.boxsecond}>
                            <Text style={[styles.s1, styles.font]}>Personal History:-</Text>
                            <Text style={[styles.s2, styles.font]}></Text>
                        </View>
                        <View style={styles.boxthird}>
                            <Text style={[styles.t1, styles.font]}>Dief</Text>
                            <Text style={[styles.t2, styles.font]}>Appetite</Text>
                            <Text style={[styles.t3, styles.font]}>Micturition</Text>
                            <Text style={[styles.t4, styles.font]}>Smoking</Text>
                            <Text style={[styles.t5, styles.font]}>Alcohol</Text>
                            <Text style={[styles.t6, styles.font]}>Bowel Habits</Text>
                            <Text style={[styles.t7, styles.font]}>Tobacco</Text>
                            <Text style={[styles.t8, styles.font]}>Drugs</Text>
                            <Text style={[styles.t9, styles.font, { fontSize: 10 }]}>Any{'\n'}Other</Text>
                        </View>
                        <View style={styles.boxforth}>
                            <Text style={[styles.t1, styles.font]}></Text>
                            <Text style={[styles.t2, styles.font]}></Text>
                            <Text style={[styles.t3, styles.font]}></Text>
                            <Text style={[styles.t4, styles.font]}></Text>
                            <Text style={[styles.t5, styles.font]}></Text>
                            <Text style={[styles.t6, styles.font]}></Text>
                            <Text style={[styles.t7, styles.font]}></Text>
                            <Text style={[styles.t8, styles.font]}></Text>
                            <Text style={[styles.t9, styles.font]}></Text>
                        </View>
                    </View>
                    <View style={styles.third1}>
                    </View>
                    <View style={styles.footer}>
                        <View style={styles.footerfirst}>
                            <Text style={[styles.f1, styles.font]}>DEPOSIT DETAIL</Text>
                            <Text style={[styles.f2, styles.font]}>ADMISSION DETAIL</Text>
                        </View>
                        <View style={styles.footerSecond}>
                            <Text style={[styles.y1, styles.font]}>Date:-</Text>
                            <Text style={[styles.y2, styles.font]}>Time</Text>
                            <Text style={[styles.y3, styles.font]}>Amount</Text>
                            <Text style={[styles.y4, styles.font]}>Sign</Text>
                            <Text style={[styles.y5, styles.font]}>Date:-</Text>
                            <Text style={[styles.y6, styles.font]}>Time</Text>
                            <Text style={[styles.y7, styles.font]}>Category</Text>
                            <Text style={[styles.y8, styles.font]}>Bed No.</Text>
                        </View>
                        <View style={styles.footerthird}>
                            <Text style={[styles.y1, styles.font]}></Text>
                            <Text style={[styles.y2, styles.font]}></Text>
                            <Text style={[styles.y3, styles.font]}></Text>
                            <Text style={[styles.y4, styles.font]}></Text>
                            <Text style={[styles.y5, styles.font]}></Text>
                            <Text style={[styles.y6, styles.font]}></Text>
                            <Text style={[styles.y7, styles.font]}></Text>
                            <Text style={[styles.y8, styles.font]}></Text>
                        </View>
                        <View style={styles.footerthird}>
                            <Text style={[styles.y1, styles.font]}></Text>
                            <Text style={[styles.y2, styles.font]}></Text>
                            <Text style={[styles.y3, styles.font]}></Text>
                            <Text style={[styles.y4, styles.font]}></Text>
                            <Text style={[styles.y5, styles.font]}></Text>
                            <Text style={[styles.y6, styles.font]}></Text>
                            <Text style={[styles.y7, styles.font]}></Text>
                            <Text style={[styles.y8, styles.font]}></Text>
                        </View>
                        <View style={styles.footerlast}>
                            <Text style={[styles.y1, styles.font]}></Text>
                            <Text style={[styles.y2, styles.font]}></Text>
                            <Text style={[styles.y3, styles.font]}></Text>
                            <Text style={[styles.y4, styles.font]}></Text>
                            <Text style={[styles.y5, styles.font]}></Text>
                            <Text style={[styles.y6, styles.font]}></Text>
                            <Text style={[styles.y7, styles.font]}></Text>
                            <Text style={[styles.y8, styles.font]}></Text>
                        </View>
                    </View>
                </View>
            </Page>
        </Document >
    );
}


