import React, { useState, useRef } from 'react';
import {
  Beaker,
  LogOut,

  RefreshCw,
  ArrowLeft,
  UploadCloud,
  FileText,
  X,
  CheckCircle2
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_TEST_DATA = [
    { id: 'AC-54321', name: 'Lakhan Murmu', age: 42, test: 'Complete Blood Count (CBC)', date: 'Aug 31, 2025', status: 'pending', diagnosis: 'Suspected Viral Infection' },
    { id: 'AC-11223', name: 'Geeta Devi', age: 35, test: 'Lipid Profile', date: 'Aug 31, 2025', status: 'pending', diagnosis: 'Cardiovascular Risk Assessment' },
    { id: 'AC-44556', name: 'Sanjay Yadav', age: 28, test: 'Blood Sugar (Fasting)', date: 'Aug 31, 2025', status: 'in-progress', diagnosis: 'Diabetes Screening' },
    { id: 'AC-78901', name: 'Rahul Singh', age: 38, test: 'Kidney Function Test', date: 'Aug 30, 2025', status: 'completed', diagnosis: 'Hypertension Follow-up' }
];

const LaboratoryPortal = () => {
  const [view, setView] = useState('dashboard'); // 'dashboard' or 'resultsEntry'
  const [contentView, setContentView] = useState('queue'); // 'queue', 'pending', 'completed'
  const [testOrders, setTestOrders] = useState(INITIAL_TEST_DATA);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState('all');

  const navigateToResults = (order) => {
    setSelectedOrder(order);
    setView('resultsEntry');
  };

  const navigateToDashboard = () => {
    setSelectedOrder(null);
    setView('dashboard');
  };
  
  const handleReportSubmit = (orderId) => {
    // Update the status of the submitted test
    setTestOrders(prevOrders => 
        prevOrders.map(order => 
            order.id === orderId ? { ...order, status: 'completed' } : order
        )
    );
    navigateToDashboard();
    setContentView('queue'); // Return to the main queue after submission
  };

  const renderView = () => {
    if (view === 'resultsEntry' && selectedOrder) {
      return <ResultsEntryView order={selectedOrder} onBack={navigateToDashboard} onSubmitSuccess={handleReportSubmit} />;
    }
    return <DashboardView orders={testOrders} onNavigate={navigateToResults} contentView={contentView} setContentView={setContentView} filter={filter} setFilter={setFilter} />;
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Header />
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

// --- Sub-Components ---

const Header = () => (
  <header className="bg-white shadow-md px-6 py-4 sticky top-0 z-10">
    <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3"><Beaker className="h-8 w-8 text-indigo-600" /><h1 className="text-2xl font-bold text-gray-800">Arogya Connect | Laboratory</h1></div>
        <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2"><img src="https://placehold.co/40x40/E2E8F0/4A5568?text=L" alt="Lab Tech" className="w-10 h-10 rounded-full" /><div><p className="font-semibold text-sm">Priya Sharma</p><p className="text-xs text-gray-500">Lab Technician</p></div></div>
            <button className="text-gray-500 hover:text-red-600"><LogOut className="h-6 w-6" /></button>
        </div>
    </div>
  </header>
);

const DashboardView = ({ orders, onNavigate, filter, setFilter }) => {

    const renderContent = () => {
        // Default to the queue view
        return <TestQueueTable orders={orders} onNavigate={onNavigate} filter={filter} setFilter={setFilter} />;
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6"><h2 className="text-3xl font-bold text-gray-800">Lab Dashboard</h2><button className="flex items-center space-x-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"><RefreshCw className="h-4 w-4" /><span>Refresh</span></button></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"></div>
            <div className="bg-white p-6 rounded-lg shadow-sm">{renderContent()}</div>
        </div>
    );
};

const ResultsEntryView = ({ order, onBack, onSubmitSuccess }) => {
    const [labNotes, setLabNotes] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const handleFileChange = (files) => {
        const newFiles = Array.from(files).map(file => ({
            id: Date.now() + Math.random(),
            name: file.name,
            size: file.size,
            file: file,
        }));
        setUploadedFiles(prev => [...prev, ...newFiles]);
    };

    const handleRemoveFile = (id) => {
        setUploadedFiles(prev => prev.filter(f => f.id !== id));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (uploadedFiles.length === 0) {
            alert('Please upload at least one test report file.');
            return;
        }
        setIsModalOpen(true);
    };

    return (
         <div>
            <button onClick={onBack} className="flex items-center text-sm font-semibold text-gray-600 hover:text-black mb-4"><ArrowLeft className="h-4 w-4 mr-2" />Back to Test Queue</button>
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
                <div className="border rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-gray-50 p-4 border-b"><div className="flex justify-between items-center"><div><p className="font-bold text-xl">{order.name}</p><p className="text-sm text-gray-600">ID: {order.id} • Age: {order.age}</p></div><span className="px-3 py-1 text-sm font-semibold text-blue-800 bg-blue-100 rounded-full">Status: Processing</span></div></div>
                    <div className="p-6 bg-gray-50 border-b"><h4 className="font-bold text-gray-600 mb-2 text-sm uppercase">Doctor's Context</h4><div className="text-sm"><p><strong>Test Ordered:</strong> <span className="font-semibold">{order.test}</span></p><p><strong>Doctor's Provisional Diagnosis:</strong> <span className="font-semibold">{order.diagnosis}</span></p></div></div>
                    <div className="p-6">
                        <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase">Lab Technician's Report (Priya Sharma)</h4>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-6"><label htmlFor="lab-notes" className="block text-sm font-medium text-gray-700 mb-1">Lab Reporter's Notes (Optional)</label><textarea id="lab-notes" rows="4" value={labNotes} onChange={e => setLabNotes(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" placeholder="Add any observations or notes..."></textarea></div>
                            <FileUpload onFileChange={handleFileChange} uploadedFiles={uploadedFiles} onRemoveFile={handleRemoveFile} />
                            <div className="mt-8 text-right"><button type="submit" className="bg-indigo-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-indigo-700">Finalize & Submit Report</button></div>
                        </form>
                    </div>
                </div>
            </div>
            {isModalOpen && <SuccessModal patientName={order.name} onClose={() => { setIsModalOpen(false); onSubmitSuccess(order.id); }} />}
        </div>
    );
};

// --- Helper & UI Components ---


const TestQueueTable = ({ orders, onNavigate, filter, setFilter }) => {
    const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

    return (
         <div className="fade-in">
            <div className="flex items-center justify-between mb-4"><h3 className="text-xl font-semibold text-gray-700">Test Order Queue</h3><select value={filter} onChange={e => setFilter(e.target.value)} className="text-sm border border-gray-300 rounded-md px-3 py-1"><option value="all">All Tests</option><option value="pending">Pending</option><option value="in-progress">In Progress</option><option value="completed">Completed</option></select></div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm"><thead className="bg-gray-50 text-gray-600"><tr><th className="p-3">Order Date</th><th className="p-3">Patient</th><th className="p-3">Test Ordered</th><th className="p-3">Action</th></tr></thead>
                <tbody className="divide-y">
                    {filteredOrders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50">
                            <td className="p-3">{order.date}</td><td className="p-3 font-semibold">{order.name} <span className="font-normal text-xs text-gray-500">({order.id})</span></td><td className="p-3">{order.test}</td>
                            <td className="p-3">
                                {order.status === 'completed' ? <button className="text-sm bg-gray-400 text-white px-3 py-1 rounded-md cursor-not-allowed" disabled>Completed</button> : <button onClick={() => onNavigate(order)} className="text-sm bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700">Process Order</button>}
                            </td>
                        </tr>
                    ))}
                </tbody></table>
            </div>
        </div>
    );
};



const FileUpload = ({ onFileChange, uploadedFiles, onRemoveFile }) => {
    const fileInputRef = useRef();
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFileChange(e.dataTransfer.files);
        }
    };
    
    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload Test Reports (PDF)</label>
            <div onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}>
                <div className="space-y-1 text-center">
                    <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600"><label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500"><span>Upload files</span><input ref={fileInputRef} type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={e => onFileChange(e.target.files)} className="sr-only" /></label></div>
                    <p className="text-xs text-gray-500">PDF, JPG, PNG up to 5MB each</p>
                </div>
            </div>
            {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2"><h5 className="text-sm font-medium text-gray-700">Uploaded Files:</h5>
                    <div className="space-y-2">
                        {uploadedFiles.map(file => (
                            <div key={file.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-md border">
                                <div className="flex items-center space-x-2"><FileText className="h-4 w-4 text-gray-500" /><span className="text-sm font-medium">{file.name}</span><span className="text-xs text-gray-500">({(file.size / 1024).toFixed(1)} KB)</span></div>
                                <button type="button" onClick={() => onRemoveFile(file.id)} className="text-red-500 hover:text-red-700"><X className="h-4 w-4" /></button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const SuccessModal = ({ patientName, onClose }) => (
    <div className="modal-content fixed inset-0 z-30 flex items-center justify-center">
        <div className="absolute inset-0 bg-black bg-opacity-60" onClick={onClose}></div>
        <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-sm p-8 m-4 text-center transform scale-100 opacity-100">
            <div className="mx-auto bg-green-100 rounded-full h-20 w-20 flex items-center justify-center"><CheckCircle2 className="h-12 w-12 text-green-600" /></div>
            <h3 className="text-2xl font-semibold mt-6 mb-2">Report Submitted!</h3>
            <p className="text-gray-600 mb-6">Results for {patientName} have been added to their record and the doctor has been notified.</p>
            <button onClick={onClose} className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-md hover:bg-indigo-700">Return to Queue</button>
        </div>
    </div>
);

export default LaboratoryPortal;