/**
 * Hospital Report Configuration
 */

export interface HospitalInfo {
  name?: string;
  logo?: string;
  address?: string;
  phone?: string;
  mobile?: string;
  email?: string;
  website?: string;
  rohiniid?: string;
  gst?: string;
}

export interface ReportStyle {
  fontWeightHospital: string;
  fontSizeHospital?: number;
  fontSizeReport?: number;
  fontSizeContact?: number;
  fontSizeMeta?: number;
  fontSizeMetaBold?: number;
  primaryColor?: string;
}

export interface HospitalReportConfig {
  hospital: HospitalInfo;
  style: ReportStyle;
}

/**
 * Get hospital report configuration (dummy implementation)
 */
export const getHospitalReportConfiguration = (): HospitalReportConfig | null => {
  return {
    hospital: {
      name: 'Sample Hospital',
      address: '123 Main Street, City, State',
      phone: '+1-234-567-8900',
      mobile: '+1-987-654-3210',
      email: 'info@hospital.com',
      website: 'www.hospital.com',
      rohiniid: 'RH-2024-001',
      gst: '27XXXXX0000A1Z0',
    },
    style: {
      fontWeightHospital: 'bold',
      fontSizeHospital: 14,
      fontSizeReport: 12,
      fontSizeContact: 7,
      fontSizeMeta: 6,
      fontSizeMetaBold: 8,
      primaryColor: '#000000',
    },
  };
};
