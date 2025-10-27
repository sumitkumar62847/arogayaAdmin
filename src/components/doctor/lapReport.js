import React from 'react';
import { Clipboard, FileText, Eye, } from 'lucide-react';



// --- PDF Worker Configuration ---


// --- Main Component ---
const LabReportPreview = () => {
  // Default report data if none is provided via props
  const defaultReport = {
    reportName: 'Complete Blood Count (CBC)',
    orderedOn: '2025-09-12',
    labId: 'LAB-2025-001',
    status: 'Completed',
    notes: 'Sample quality good. All parameters within normal limits except slightly elevated WBC count. Recommend follow-up if symptoms persist. Report reviewed by Dr. Priya Sharma, Lab Director.',
    fileName: 'CBC_Report_AC12345_Sep2025.pdf',
    fileSize: '2.3 MB',
    generatedOn: '2025-09-12',
    // In a real app, this URL would come from your database
    fileUrl: 'https://res.cloudinary.com/ddl9s5ams/image/upload/v1757684826/arogya-connect/health-records/123123123123-1757684820629.pdf',
  };
  const currentReport = defaultReport;

  return (
    <>{currentReport &&
      <div className="lab-report-preview bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 text-lg mb-1">{currentReport.reportName}</h4>
            <p className="text-sm text-gray-500">Ordered on: {new Date(currentReport.orderedOn).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r-md">
            <div className="flex items-start">
              <Clipboard className="h-4 w-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-blue-800 mb-1">Lab Technician Notes:</p>
                <p className="text-sm text-gray-700">{currentReport.notes}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-2 rounded-lg">
                <FileText className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">{currentReport.fileName}</p>
                <p className="text-xs text-gray-500">{currentReport.fileSize} • Generated on {new Date(currentReport.generatedOn).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button  className="flex items-center space-x-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors text-sm font-medium">
                <Eye className="h-4 w-4" />
                <span>Preview</span>
              </button>
            </div>
          </div>
        </div>
      </div>}
    </>
  );
};


export default LabReportPreview;

