import React, { useState, useEffect } from 'react';
import {
  Pill,
  LogOut,
  Clock,
  PackageCheck,
  Package,
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  LoaderCircle
} from 'lucide-react';
import axios from 'axios';
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const API_BASE_URL =  process.env.REACT_APP_API_URL;


// --- Main Portal Component ---
const DispenserPortal = () => {
  const [view, setView] = useState('dashboard');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (view === 'dashboard') {
      fetchPendingPrescriptions();
    }
  }, [view]);

  const fetchPendingPrescriptions = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${API_BASE_URL}/dispenser/pending`);
      setAppointments(response.data);
    } catch (err) {
      console.error("Failed to fetch prescriptions:", err);
      setError('Could not load prescriptions. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (appointment) => {
    setSelectedAppointment(appointment);
    setView('details');
  };

  const handleBackToDashboard = () => {
    setSelectedAppointment(null);
    setView('dashboard');
  };
  
  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Header />
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {view === 'dashboard' ? (
            <DashboardView
              appointments={appointments}
              isLoading={isLoading}
              error={error}
              onViewDetails={handleViewDetails}
            />
          ) : (
            <PrescriptionDetailsView
              appointment={selectedAppointment}
              onBack={handleBackToDashboard}
            />
          )}
        </div>
      </main>
    </div>
  );
};

// --- Sub-Components ---

const Header = () => {
    return (
        <header className="bg-white shadow-md px-6 py-4 sticky top-0 z-10">
            <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <Pill className="h-8 w-8 text-blue-600" />
                    <h1 className="text-2xl font-bold text-gray-800">Arogya Connect | Pharmacy</h1>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <img src="https://placehold.co/40x40/E2E8F0/4A5568?text=P" alt="Pharmacist" className="w-10 h-10 rounded-full" />
                        <div>
                            <p className="font-semibold text-sm">Ravi Sharma</p>
                            <p className="text-xs text-gray-500">Pharmacist</p>
                        </div>
                    </div>
                    <button className="text-gray-500 hover:text-red-600"><LogOut className="h-6 w-6" /></button>
                </div>
            </div>
        </header>
    );
};

const DashboardView = ({ appointments, isLoading, error, onViewDetails }) => {
    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Pharmacy Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <StatusCard icon={<Clock className="h-8 w-8 text-orange-600" />} title="Pending Prescriptions" count={isLoading ? '...' : appointments.length} />
                <StatusCard icon={<Package className="h-8 w-8 text-blue-600" />} title="Dispensed Today" count={0} /> {/* Static for now */}
            </div>
            <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-4">Pending Prescriptions</h3>
                {isLoading ? (<div className="flex justify-center p-8"><LoaderCircle className="animate-spin text-gray-400" size={32} /></div>)
                 : error ? (<p className="text-red-500 text-center">{error}</p>)
                 : appointments.length === 0 ? (<p className="text-center text-gray-500 p-8">No prescriptions are currently pending.</p>)
                 : (<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">{appointments.map(app => <PrescriptionCard key={app._id} appointment={app} onViewDetails={() => onViewDetails(app)} />)}</div>)
                }
            </div>
        </div>
    );
};

const PrescriptionDetailsView = ({ appointment, onBack }) => {
    const [notes, setNotes] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [medicinesStatus, setMedicinesStatus] = useState(() => {
        const initialStatus = {};
        if (appointment && appointment.doctorNotes && appointment.doctorNotes.prescriptions) {
            appointment.doctorNotes.prescriptions.forEach(med => {
                initialStatus[med.name] = true; // Assume all available initially
            });
        }
        return initialStatus;
    });

    const handleToggleMedicine = (medName) => {
        setMedicinesStatus(prev => ({ ...prev, [medName]: !prev[medName] }));
    };

    const handleFinalizeDispense = async () => {
        setIsSubmitting(true);
        const dispensedMedicines = appointment.doctorNotes.prescriptions.filter(med => medicinesStatus[med.name]);
        
        try {
            await axios.put(`${API_BASE_URL}/dispenser/dispense`,{
                notes,
                dispensedMedicines
            },{
                params:{
                    appointmentId:`${appointment._id}`
                }
            });
            setIsModalOpen(true);
        } catch (err) {
            console.error("Error finalizing dispense:", err);
            alert('Failed to submit. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const allPrescribed = appointment.doctorNotes?.prescriptions || [];

    return (
        <div>
            <button onClick={onBack} className="flex items-center text-sm font-semibold text-gray-600 hover:text-black mb-4"><ArrowLeft className="h-4 w-4 mr-2" />Back to Queue</button>
            <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
                <div className="border rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-gray-50 p-4 border-b"><div className="flex justify-between items-center"><div><p className="font-bold text-xl">{appointment.patient.fullName}</p><p className="text-sm text-gray-600">ID: {appointment.patient._id.slice(-6)} • Age: {new Date().getFullYear() - new Date(appointment.patient.dob).getFullYear()}</p></div><span className="px-3 py-1 text-sm font-semibold text-orange-800 bg-orange-100 rounded-full">Status: {appointment.status}</span></div></div>
                    {appointment.patient.allergies && <div className="p-4 bg-red-50 border-b border-red-200"><h4 className="font-bold text-red-800 flex items-center text-sm"><AlertTriangle className="h-5 w-5 mr-2" />Drug Allergy Alert</h4><p className="text-sm text-gray-700 mt-2">Patient has a known allergy to <strong>{appointment.patient.allergies}</strong>.</p></div>}
                    <div className="p-6 bg-blue-50 border-b"><h4 className="font-bold text-gray-600 mb-4 text-sm uppercase">Doctor's Diagnosis ({appointment.forwardTo})</h4><div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm"><div><p className="text-gray-500">Primary Diagnosis</p><p className="font-semibold text-lg">{appointment.doctorNotes?.diagnosis}</p></div><div><p className="text-gray-500">Prescription Date</p><p className="font-semibold">{new Date(appointment.createdAt).toLocaleString()}</p></div></div><div className="mt-4"><p className="text-gray-500 text-sm">Doctor's Notes:</p><p className="text-sm p-2 bg-white rounded-md border">{appointment.doctorNotes?.notes || 'N/A'}</p></div></div>
                    <div className="p-6">
                        <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase">Pharmacy Dispensing (Ravi Sharma)</h4>
                        <div className="bg-green-50 p-4 rounded-md mb-6"><h4 className="font-semibold mb-4 flex items-center text-gray-700"><Pill className="h-5 w-5 mr-2 text-green-600" />Prescribed Medicines</h4><div className="space-y-3">{allPrescribed.map((med, i) => <MedicineItem key={i} medicine={med} isChecked={medicinesStatus[med.name]} onToggle={() => handleToggleMedicine(med.name)} />)}</div></div>
                        <div className="bg-gray-50 p-4 rounded-md mb-6"><label htmlFor="pharmacist-notes" className="block text-sm font-medium text-gray-700 mb-2">Pharmacist Notes (Optional)</label><textarea id="pharmacist-notes" rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" placeholder="Add notes..."></textarea></div>
                        <div className="mt-8 text-right"><button onClick={handleFinalizeDispense} disabled={isSubmitting} className="w-full bg-green-600 text-white font-semibold py-3 rounded-md hover:bg-green-700 flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed"><PackageCheck className="h-5 w-5 mr-2" /> {isSubmitting ? <LoaderCircle className="animate-spin" /> : 'Complete Dispensing'}</button></div>
                    </div>
                </div>
            </div>
            {isModalOpen && <SuccessModal message={`Medicines dispensed for ${appointment.patient.fullName}.`} onClose={() => { setIsModalOpen(false); onBack(); }} />}
        </div>
    );
};

const StatusCard = ({ icon, title, count }) => {
    return (
        <div className="status-card bg-white p-6 rounded-lg shadow-sm flex items-center space-x-4">
            {icon}
            <div>
                <p className="text-sm text-gray-500">{title}</p>
                <p className="text-3xl font-bold">{count}</p>
            </div>
        </div>
    );
};

const PrescriptionCard = ({ appointment, onViewDetails }) => {
    return (
        <div onClick={onViewDetails} className="bg-white rounded-lg shadow-sm border-orange-500 border-l-4 cursor-pointer hover:shadow-md transition-shadow">
            <div className="p-4">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="font-bold text-lg">{appointment.patient.fullName}</p>
                        <p className="text-sm text-gray-600">ID: {appointment.patient._id.slice(-6)}</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800">{appointment.status}</span>
                </div>
                <div className="mt-3 border-t pt-3">
                    <p className="text-xs text-gray-500 font-semibold mb-1">DIAGNOSIS</p>
                    <p className="text-sm text-gray-700 font-semibold">{appointment.doctorNotes?.diagnosis}</p>
                </div>
                <div className="mt-3">
                    <p className="text-xs text-gray-500 font-semibold mb-1">MEDICINES ({appointment.doctorNotes?.prescriptions?.length || 0})</p>
                </div>
            </div>
            <div className="bg-gray-50 px-4 py-2 rounded-b-lg">
                <p className="text-xs text-blue-600 font-semibold">View & Dispense</p>
            </div>
        </div>
    );
};

const MedicineItem = ({ medicine, isChecked, onToggle }) => {
    return (
        <div className="medicine-item border rounded-md p-3 bg-white border-gray-200">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <p className="font-semibold text-gray-800">{medicine.name}</p>
                    <div className="grid grid-cols-2 gap-4 mt-2 text-sm text-gray-600">
                        <div>
                            <p className="text-xs text-gray-500">Dosage</p>
                            <p className="font-medium">{medicine.dosage}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Frequency</p>
                            <p className="font-medium">{medicine.freq}</p>
                        </div>
                    </div>
                </div>
                <div className="ml-4">
                    <input type="checkbox" className="h-6 w-6 text-green-600 rounded focus:ring-green-500 cursor-pointer" checked={isChecked} onChange={onToggle} />
                </div>
            </div>
        </div>
    );
};

const SuccessModal = ({ message, onClose }) => {
    return (
        <div className="modal-content fixed inset-0 z-30 flex items-center justify-center">
            <div className="absolute inset-0 bg-black bg-opacity-60" onClick={onClose}></div>
            <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-sm p-8 m-4 text-center">
                <div className="mx-auto bg-green-100 rounded-full h-20 w-20 flex items-center justify-center">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-semibold mt-6 mb-2">Dispensing Complete!</h3>
                <p className="text-gray-600 mb-6">{message}</p>
                <button onClick={onClose} className="w-full bg-green-600 text-white font-semibold py-3 rounded-md hover:bg-green-700">Return to Queue</button>
            </div>
        </div>
    );
};

export default DispenserPortal;
