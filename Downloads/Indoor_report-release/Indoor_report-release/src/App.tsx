import { useState } from 'react';
import './App.css';

import Modal from 'react-modal';
import { PDFViewer } from '@react-pdf/renderer';

import IndoorFilePrint from './compontes/IndoorFilePrint';
import PostOpTalkPrint from './compontes/PostOpTalkPrint';
import SurgeryConsentPrint from './compontes/SurgeryConsentPrint';
import CertificatePrint from './compontes/CertificatePrint';
import VitalChartPrint from './compontes/VitalChartPrint';
import DoctorNotePrint from './compontes/DoctorNotePrint';

function DrMasterModal({
  isOpen,
  onRequestClose,
  pageType
}: {
  isOpen: boolean;
  onRequestClose: () => void;
  pageType: string;
}) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Dr. Master Modal"
      ariaHideApp={false}
      style={{
        content: {
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          padding: 0,
          margin: 0,
          border: 'none',
          borderRadius: 0,
          backgroundColor: '#fff',
        },
        overlay: {
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1000,
        },
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ padding: 10, borderBottom: '1px solid #ccc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onRequestClose} style={{ padding: '8px 16px', cursor: 'pointer' }}>Close</button>
        </div>

        <div style={{ flex: 1, overflow: 'hidden' }}>
          <PDFViewer style={{ width: '100%', height: '100%', border: 'none' }} showToolbar={false}>
            
            {pageType === 'indoor' && <IndoorFilePrint />}
            {pageType === 'talk' && <PostOpTalkPrint />}
            {pageType === 'consent' && <SurgeryConsentPrint />}
            {pageType === 'certificate' && <CertificatePrint />}
            {pageType === 'note' && <DoctorNotePrint />}
            {pageType === 'Chart' && <VitalChartPrint />}

          </PDFViewer>
        </div>
      </div>
    </Modal>
  );
}

function App() {
  const [isDrMasterModalOpen, setDrMasterModalOpen] = useState(false);

  const [pageType, setPageType] = useState('');

  return (
    <div style={{ padding: 32 }}>
      <h1>Professional Setup</h1>

      <div style={{ marginBottom: 24 }}>
        <button
          style={{ marginLeft: 8, padding: '10px 20px', fontSize: 16, cursor: 'pointer' }}
          onClick={() => {
            setPageType('indoor');
            setDrMasterModalOpen(true);
          }}
        >
          Indoor File Print
        </button>
        <button
          style={{ marginLeft: 8, padding: '9px 20px', fontSize: 15, cursor: 'pointer' }}
          onClick={() => {
            setPageType('talk');
            setDrMasterModalOpen(true);
          }}
        >
          મૌખિક રજૂઆત
        </button>
        <button
          style={{ marginLeft: 8, padding: '9px 20px', fontSize: 15, cursor: 'pointer' }}
          onClick={() => {
            setPageType('consent');
            setDrMasterModalOpen(true);
          }}
        >
         ઓપરેશન તથા એનેસ્થેસિયા ની સહમતી
        </button>
        <button
          style={{ marginLeft: 8, padding: '9px 20px', fontSize: 15, cursor: 'pointer' }}
          onClick={() => {
            setPageType('certificate');
            setDrMasterModalOpen(true);
          }}
        >
         સર્ટિફિકેટ
        </button>
        <button
          style={{ marginLeft: 8, padding: '10px 20px', fontSize: 16, cursor: 'pointer' }}
          onClick={() => {
            setPageType('note');
            setDrMasterModalOpen(true);
          }}
        >
         DOCTOR NOTE
        </button>
        <button
          style={{ marginLeft: 8, padding: '10px 20px', fontSize: 16, cursor: 'pointer' }}
          onClick={() => {
            setPageType('Chart');
            setDrMasterModalOpen(true);
          }}
        >
         VITAL CHART
        </button>

      </div>

      <DrMasterModal
        isOpen={isDrMasterModalOpen}
        onRequestClose={() => setDrMasterModalOpen(false)}
        pageType={pageType}
      />
    </div>
  );
}

export default App;