import type { IIndoorRegisterItem } from 'src/types/indoor-register';

import { Page, View, Text, Font, Document, StyleSheet } from '@react-pdf/renderer';

import ReportHeader from 'src/components/report-header';

// Register carlito font
Font.register({
  family: 'carlito',
  fonts: [
    { src: '/fonts/carlito/Carlito-Regular.ttf' },
    { src: '/fonts/carlito/Carlito-Bold.ttf', fontWeight: 'bold' },
  ],
});

const styles = StyleSheet.create({
  page: {
    fontSize: 8,
    padding: 20,
    fontFamily: 'carlito',
    lineHeight: 1.5,
  },
  secondHeader: {
    textAlign: 'center',
    fontSize: 10,
    paddingVertical: 4,
    marginVertical: 4,
  },
  tableRow: {
    flexDirection: 'row',
    borderTop: '1 solid black',
  },
  tableCol: {
    fontSize: 9,
    borderRight: '1 solid black',
    padding: 2,
    justifyContent: 'center',
    fontWeight: 'bold',
    minHeight: 10,
  },
  headerText: {
    fontWeight: 'bold',
  },
});

type TextAlign = 'left' | 'center' | 'right' | 'justify';

const TABLE_HEAD: { label: string; width: string; align: TextAlign }[] = [
  { label: 'SrNo.', width: '5%', align: 'center' },
  { label: 'INVESTIGATIONS TEST', width: '35%', align: 'left' },
  { label: 'Date', width: '10%', align: 'center' },
  { label: 'Date', width: '10%', align: 'center' },
  { label: 'Date', width: '10%', align: 'center' },
  { label: 'Date', width: '10%', align: 'center' },
  { label: 'Date', width: '10%', align: 'center' },
  { label: 'Date', width: '10%', align: 'center' },
];

const TABLE_BODY = [
  ['1', 'HB_', '', '', '', '', '', ''],
  ['2', 'TC', '', '', '', '', '', ''],
  ['3', 'ESR', '', '', '', '', '', ''],
  ['4', 'M.P', '', '', '', '', '', ''],
  ['5', 'Platelet', '', '', '', '', '', ''],
  ['6', 'PT/INR', '', '', '', '', '', ''],
  ['7', 'S.Creatinine', '', '', '', '', '', ''],
  ['8', 'APTT', '', '', '', '', '', ''],
  ['9', 'S.Electrolytes Na+', '', '', '', '', '', ''],
  ['10', 'K+', '', '', '', '', '', ''],
  ['11', 'Cl-', '', '', '', '', '', ''],
  ['12', 'RBS', '', '', '', '', '', ''],
  ['13', 'FBS', '', '', '', '', '', ''],
  ['', 'PP BS', '', '', '', '', '', ''],
  ['', 'LET', '', '', '', '', '', ''],
  ['', 'S. bilirubin Total', '', '', '', '', '', ''],
  ['', 'S. bilirubin D/ID', '', '', '', '', '', ''],
  ['', 'SGOT', '', '', '', '', '', ''],
  ['', 'SGPT', '', '', '', '', '', ''],
  ['', 'S. ALKPO', '', '', '', '', '', ''],
  ['14', 'S. Protein Total', '', '', '', '', '', ''],
  ['', 'Albumin/Globulin', '', '', '', '', '', ''],
  ['15', 'BUN / Bl. Urea', '', '', '', '', '', ''],
  ['16', 'S. Calcium', '', '', '', '', '', ''],
  ['17', 'S. Uric Acid', '', '', '', '', '', ''],
  ['18', 'CRP', '', '', '', '', '', ''],
  ['', 'Lipid Profile', '', '', '', '', '', ''],
  ['', 'S. Cholesterol', '', '', '', '', '', ''],
  ['', 'S. Triglyceride', '', '', '', '', '', ''],
  ['', 'S. HDL', '', '', '', '', '', ''],
  ['', 'S. LDL', '', '', '', '', '', ''],
  ['19', 'S. Widal-O', '', '', '', '', '', ''],
  ['', '-H', '', '', '', '', '', ''],
];

const TableHeader = () => (
  <View style={[styles.tableRow, { backgroundColor: '#f3f4f6' }]}>
    {TABLE_HEAD.map((col, idx) => (
      <View key={idx} style={[styles.tableCol, { width: col.width }]}>
        <Text style={[styles.headerText, { textAlign: col.align }]}>{col.label}</Text>
      </View>
    ))}
  </View>
);

interface Props {
  data?: IIndoorRegisterItem | null;
}

export function PatientInvestigationSheetPdfForm({ data }: Props) {
  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        {/* Address */}
        <ReportHeader
          reportTitle=""
          visibleFields={{
            name: true,
            address: true,
            phone: true,

            pagination: false,
            date: false,
          }}
          borderStyle="none"
        />

        {/* Investigation Chart Title */}
        <View fixed style={styles.secondHeader}>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 14,
              alignSelf: 'center',
              backgroundColor: '#e5e7eb',
              paddingHorizontal: 4,
            }}
          >
            INVESTIGATION CHART
          </Text>
        </View>

        {/* ID Code */}
        <View fixed style={{ textAlign: 'center' }}>
          <Text style={{ fontWeight: 'bold', fontSize: 10 }}>{data?.bedCode}</Text>
        </View>

        {/* Patient Info */}
        <View style={{ border: '1 solid black', padding: 6 }} fixed>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <Text style={{ fontWeight: 'bold' }}>IPD No.:</Text>
              <Text>{data?.id}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <Text style={{ fontWeight: 'bold' }}>Patient Name:</Text>
              <Text>
                {data?.patientDetails?.firstName} {data?.patientDetails?.middleName}{' '}
                {data?.patientDetails?.lastName}
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <Text style={{ fontWeight: 'bold' }}>Dr Name:</Text>
              <Text>
                {data?.underCareDoctor?.doctorNamePrefix} {data?.underCareDoctor?.doctorName}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <Text style={{ fontWeight: 'bold' }}>Age/Sex:</Text>
              <Text>
                {data?.age}/ {data?.gender}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 5 }}>
              <Text style={{ fontWeight: 'bold' }}>Blood Group:</Text>
              <Text>-</Text>
            </View>
          </View>
        </View>

        {/* Table Content */}
        <View style={{ borderLeft: '1 solid black', borderBottom: '1 solid black', marginTop: 4 }}>
          <TableHeader />
          {TABLE_BODY.map((row, index) => (
            <View key={index} style={styles.tableRow}>
              <View style={[styles.tableCol, { width: '5%', textAlign: 'center' }]}>
                <Text>{row[0]}</Text>
              </View>
              <View style={[styles.tableCol, { width: '35%' }]}>
                <Text>{row[1]}</Text>
              </View>
              {row.slice(2).map((cell, i) => (
                <View key={i} style={[styles.tableCol, { width: '10%' }]}>
                  <Text>{cell}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
