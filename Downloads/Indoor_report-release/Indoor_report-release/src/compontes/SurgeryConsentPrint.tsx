import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
// import { FormatDateString } from 'src/components/format-date-time';
// import ReportHeader from 'src/components/report-header';

// import { IIndoorRegisterItem } from 'src/types/indoor-register';
Font.register({
    family: 'Gujarati',
    src: './fonts/NotoSansGujarati-Regular.ttf',
});
Font.register({
    family: 'Gujarati1',
    src:  './fonts/NotoSansGujarati-Bold.ttf',
});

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
        height: 30,
    },
    padding: {
        paddingTop: 3,
        paddingBottom: 3,
    },
    title: {
        paddingLeft: 2,
        justifyContent: 'center',
        fontSize: 11,
    },
    font: {
        fontFamily: 'Gujarati',
        fontSize: 13,
    },
    end: {
        borderTop: 2,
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

    e1: { width: '70%', textAlign: 'left', marginLeft: 10, paddingTop: 1 },
    e2: { width: '30%', textAlign: 'left', paddingTop: 1 },

    e3: { width: '15%', textAlign: 'right', paddingTop: 2 },
    e6: { width: '39%', textAlign: 'right', paddingTop: 2 },
    e4: { width: '15%', textAlign: 'center', paddingTop: 2 },
    e5: {
        width: '31%',
        textAlign: 'left',
        marginLeft: 10,
        marginTop: -5,
        paddingLeft: 6,
        paddingTop: 1,
        borderLeft: 2,
        borderTop: 2,
        color: '#000',
    },

    center: {
        width: '100%',
    },
    p1: { paddingLeft: 10, marginTop: 5, borderBottom: 1, borderBottomColor: '#eaeaea' },
    p2: { paddingLeft: 10, marginTop: 5, borderBottom: 1, borderBottomColor: '#eaeaea' },
    p3: { paddingLeft: 40, marginTop: 5, borderBottom: 1, borderBottomColor: '#eaeaea' },
    p4: { height: 17, marginTop: 5, borderBottom: 1, borderBottomColor: '#eaeaea' },

    footer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 2,
        padding: 5,
        borderTop: 2,
        height: 50,
    },

    f1: { fontSize: 25, textAlign: 'right', paddingRight: 20, paddingTop: 10 },
});

// interface IProps {
//   data: IIndoorRegisterItem | null;
// }

export default function OperationOrAnesthesiaPermissionPdf() {
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.container}>
                    {/* <ReportHeader
            reportTitle=""
            visibleFields={{
              name: true,
              address: true,
              phone: true,

              pagination: false,
              date: false,
            }}
            borderStyle="none"
          /> */}

                    <View style={{ flexDirection: 'row', width: '100%' }}>
                        <View
                            style={[
                                {
                                    width: '55%',
                                    marginLeft: 82.5,
                                    fontFamily: 'Gujarati1',
                                    fontSize: 18,
                                    textDecoration: 'underline',
                                    borderLeftWidth: 1,
                                    borderTopWidth: 1,
                                    borderBottomWidth: 1,
                                },
                            ]}
                        >
                            <Text>ઓપરેશન તથા એનેસ્થેસિયા ની સહમતી</Text>
                        </View>
                        <View
                            style={[
                                {
                                    width: '15%',
                                    justifyContent: 'center',
                                    paddingLeft: 3,
                                    fontFamily: 'Gujarati1',
                                    borderLeftWidth: 1,
                                    borderTopWidth: 1,
                                },
                            ]}
                        >
                            <Text>IPD NO:-</Text>
                        </View>
                        <View
                            style={[
                                { width: '15%', paddingLeft: 3, borderLeftWidth: 1, borderTopWidth: 1 },
                                styles.padding,
                            ]}
                        >
                            {/* <Text>{data?.ipdNo || '-'}</Text> */}
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', width: '100%' }}>
                        <View style={[{ width: '70%' }, styles.padding, styles.title]}>
                            <Text>
                                {' '}
                                દર્દી:-{' '}
                                {/* {`${data?.firstName || '-'}  ${data?.middleName || '-'} ${data?.lastName || '-'}`} */}
                            </Text>
                        </View>
                        <View
                            style={[
                                {
                                    width: '15%',
                                    justifyContent: 'center',
                                    fontFamily: 'Gujarati1',
                                    paddingLeft: 3,
                                    borderLeftWidth: 1,
                                    borderTopWidth: 1,
                                },
                                styles.padding,
                            ]}
                        >
                            <Text>DATE:-</Text>
                        </View>
                        <View
                            style={[
                                { width: '15%', borderLeftWidth: 1, paddingLeft: 3, borderTopWidth: 1 },
                                styles.padding,
                            ]}
                        >
                            {/* <Text> {data?.dateOfAdmission ? FormatDateString(data?.dateOfAdmission) : ''}</Text> */}
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', width: '100%' }}>
                        <View style={{ flexDirection: 'row', width: '70%', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                            <View style={[styles.padding, styles.title]}>
                                <Text>ફોન નં:- +91 8567859642</Text>
                            </View>
                            <View style={[styles.padding, styles.title]}>
                                <Text>ADD:-fgthdcjuikekeccdn</Text>
                            </View>
                            <View style={[styles.padding, styles.title]}>
                                <Text>CITY:-ftgnugftdyuikdcdvfbgfegrhytjujuk </Text>
                            </View>
                        </View>

                        <View
                            style={[
                                {
                                    width: '15%',
                                    justifyContent: 'center',
                                    fontFamily: 'Gujarati1',
                                    paddingLeft: 3,
                                    borderBottomWidth: 1,
                                    borderLeftWidth: 1,
                                    borderTopWidth: 1,
                                    height:20,
                                },
                                // styles.padding,
                                styles.title,
                            ]}
                        >
                            <Text>ટાઈમ:- </Text>
                        </View>
                        <View
                            style={[
                                {
                                    width: '15%',
                                    paddingLeft: 3,
                                    borderBottomWidth: 1,
                                    borderLeftWidth: 1,
                                    borderTopWidth: 1,
                                    height:20,
                                },
                                styles.padding,
                            ]}
                        >
                            <Text>ghjkjhyuilhgr</Text>
                        </View>
                    </View>
                    <View style={styles.center}>
                        <View>
                            <Text style={[styles.font, styles.p1]}>
                                અમોને શુદ્ધ ગુજરાતી ભાષામાં જણાવવા માં આવેલ છે,કે અમારા દર્દી શ્રી
                            </Text>
                            <Text style={[styles.font, styles.p4]}></Text>
                        </View>
                        <View>
                            <Text style={[styles.font, styles.p3]}>
                                ને ઓપરેશન કરવું પડશે, તેવું ડોક્ટર સાહેબે જણાવેલ છે. આ ઓપરેશન કરવા માટે દર્દીને આખો
                                બેભાન કરવો{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2, { paddingLeft: 20 }]}>
                                પડે, હાથ અથવા પગ ખોટા કરવા પડે, અથવા જે તે ભાગમાં ઇન્જેક્શન આપીને અગ ખોટું કરવું
                                પડે, તેના માટે વપરાતી{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                દવાઓની આડઅસરો, જોખમો તેમજ એલજિંક રિએક્શનો કોઈ પણ દર્દીને થઇ શકે. અને ચાલુ ઓપરેશને
                                દર્દીને હદય,{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                ફેફસા, કિડની કે લીવર માં તકલીફ થાય, તો દર્દીનું ઓપરેશન ટેબલ પર જાનનું જોખમ થઇ શકે
                                અથવા દર્દીની હાલત{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                ગંભીર થઇ શકે. જો આવું કઈ થાય તો દર્દીને I.C.U. માં રાખવાની ફરજ પડી શકે અથવા આગળ
                                મોકલવા પડી શકે. જે {'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>તકલીફો પર ડોક્ટરનો કોઈ કંટ્રોલ હોતો નથી.</Text>
                        </View>
                        <View>
                            <Text style={[styles.font, styles.p3]}>
                                ઓપરેશનના ટાંકાના ભાગમાં સોજો રહે, ખાલી ચડે, થોડો ઘણો દુખાવો રહે વગેરે દર્દીની તાસીર
                                પર આધારિત {'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                હોય છે.તથા ઓપરેશન કરેલ ભાગમાં રસી થવી એ દર્દીની તાસીર પર આધાર રાખે છે. જેના માટે
                                જરૂર લાગે તો એક{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                અથવા વધુ વખત સાફ-સફાઈ (ડ્રેસિંગ)કરવું પડે અથવા મોંઘા એન્ટિબાયોટિક્સ વાપરવા પડી શકે.
                                અને જરૂર લાગેતો{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                દર્દીને આગળ પણ મોકલવું પડી શકે. જેના માટે થતા ખર્ચની જવાબદારી દર્દીની પોતાની રહે છે.
                                {'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p4]}></Text>
                        </View>
                        <View>
                            <Text style={[styles.font, styles.p3]}>
                                ભાંગી ગયેલા હાડકામાં ઓપરેશન કર્યા પછી હાડકાને જોડાતા લાગતો સમય અદાજિત હોય છે. ઘણી
                                {'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                વખત હાડકું જોડાવામાં મોડું થઇ શકે અથવા ઘણી વખત હાડકું ના પણ જોડાય તેવું પણ બની શકે.
                                તેવા સંજોગો . {'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                માં તેમાં હાડકાનો માવો પૂરવાની અથવા સિન્થેટિક મટીરીયલ ભરવાની જરૂર પડી શકે. જેમાં થતો
                                વધારાનો ખર્ચ{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>દર્દીને જાતે ભોગવવાનો રહેશે.</Text>
                        </View>
                        <View>
                            <Text style={[styles.font, styles.p3]}>
                                આ સંમતિ- પત્ર ની વિગતો મેં ધ્યાનપૂર્વક વાંચી છે./મને વાંચી સંભળાવવા માં આવી છે. અને
                                દર્દીને{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                ઓપરેશન દરમિયાન અને ઓપરેશન પછી થતી નાની અથવા ગંભીર તકલીફોની અમે નોંધ લીધી છે. અને
                                દર્દીના{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                હિતાર્થે અને લાભાર્થે તમામ પ્રામાણિક પ્રયત્નો કરવાની ,ઓપરેશન તેમજ એનેસ્થેસિયા સબંધિત
                                નિર્ણયો લેવાની,{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                તેમજ જરૂર લાગે તો ચાલુ ઓપરેશન દરમિયાન તેમાં જરૂરી ફેરફાર કરવાની ડોક્ટરને તેમજ
                                એનેસ્થેટિક ને સંમતિ{'\n'}
                            </Text>
                            <Text style={[styles.font, styles.p2]}>
                                આપીયે છીએ. પાછળથી ઉભા થતા કોઈ પણ પ્રશ્નો કે તકલીફો માટે ડોક્ટર કે હોસ્પિટલ સ્ટાફ
                                જવાબદાર રહેશે નહિ.{'\n'}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.end}>
                        <View style={styles.set1}>
                            <Text style={[styles.font, styles.e1]}>દર્દીના સગા (૧):-</Text>
                            <Text style={[styles.font, styles.e2]}>સબંધ:-</Text>
                        </View>
                        <View style={styles.set2}>
                            <Text style={[styles.font, styles.e3]}>ફોન ન.:-</Text>
                            <Text style={[styles.font, styles.e6]}></Text>
                            <Text style={[styles.font, styles.e4]}>સગા(૧) ની સહી</Text>
                            <Text style={[styles.font, styles.e5, { color: '#7d7d7d' }]}>
                                જમણા / ડાબા હાથ નો અગુઠો{' '}
                            </Text>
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
                            <Text style={[styles.font, styles.e5, { color: '#7d7d7d' }]}>
                                જમણા / ડાબા હાથ નો અગુઠો
                            </Text>
                        </View>
                    </View>
                    {/* <View style={styles.footer}>
          
            <Text style={{ fontSize: 14, fontWeight: 'bold' }}>
              {[
                data?.underCareDoctor?.doctorNamePrefix ?? '',
                data?.underCareDoctor?.doctorName ?? '',
              ]
                .filter(Boolean)
                .join(' ')}
            </Text>
            {data?.underCareDoctor?.degree && data?.underCareDoctor?.degree !== '-' && (
              <Text
                style={{ fontSize: 10, textAlign: 'right' }}
              >{`(${data.underCareDoctor.degree})`}</Text>
            )}
          </View> */}
                </View>
            </Page>
        </Document>
    );
}
