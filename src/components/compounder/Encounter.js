import React, { useState, useEffect } from 'react';
import { HeartPulse, LogOut, CheckCircle2, LoaderCircle, AlertTriangle } from 'lucide-react';
import axios from 'axios';
import {  useNavigate } from 'react-router-dom';
import { PatientCardHeader } from '../patient/mainDetail';
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const API_BASE_URL =  process.env.REACT_APP_API_URL;



const AppointmentDetails = () => {
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [assessmentData, setAssessmentData] = useState({
    weight: '', height: '', bp: '', pulse: '', respiration: '', notes: '',
  });
  const [selectedDoctor, setSelectedDoctor] = useState('Dr. Rajesh Kumar (General)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchPatient = async () => {
      const patientId = localStorage.getItem('patientId');
      if (!patientId) {
        setError('No patient ID provided.');
        setLoading(false);
        return;
      }
      try {
        const response = await axios.get(`${API_BASE_URL}/patientById`,{
          params:{
            patientId:`${patientId}`
          }
        });
        setPatient(response.data);
      } catch (err) {
        setError('Failed to fetch patient details. Please try again.');
        console.error('Fetch patient error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPatient();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setAssessmentData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const healthWorkerId = localStorage.getItem('roleId') 

    const submissionPayload = {
      patientId: patient._id,
      healthWorkerId: healthWorkerId,
      assessment: assessmentData,
      forwardTo: selectedDoctor,
    };

    try {
      const response = await axios.post(`${API_BASE_URL}/appointmentsbyComp`, submissionPayload);
      console.log('Forwarding to Doctor - Success:', response.data);
      setIsModalOpen(true);
    } catch (err) {
      setError(err.response?.data?.msg || 'An unexpected error occurred. Please try again.');
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    navigate('/compounder');
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><LoaderCircle className="animate-spin h-12 w-12 text-gray-500" /></div>;
  }
  
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <main className="p-6 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Appointment Card</h2>
            {error && !isSubmitting && <ErrorMessage message={error} />}
            
            {patient ? (
              <>
                <div className="border rounded-lg overflow-hidden shadow-sm">
                  <PatientCardHeader patient={patient} />
                  <div className="p-6">
                    <h4 className="font-bold text-gray-800 mb-4">Health Worker's Assessment</h4>
                    <form id="encounter-form" onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div><label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label><input id="weight" type="text" value={assessmentData.weight} onChange={handleChange} className="w-full p-2 border rounded-md" required/></div>
                        <div><label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label><input id="height" type="text" value={assessmentData.height} onChange={handleChange} className="w-full p-2 border rounded-md" required/></div>
                        <div><label htmlFor="bp" className="block text-sm font-medium text-gray-700 mb-1">Blood Pressure</label><input id="bp" type="text" value={assessmentData.bp} onChange={handleChange} className="w-full p-2 border rounded-md" placeholder="e.g., 120/80" required/></div>
                        <div><label htmlFor="pulse" className="block text-sm font-medium text-gray-700 mb-1">Pulse (bpm)</label><input id="pulse" type="text" value={assessmentData.pulse} onChange={handleChange} className="w-full p-2 border rounded-md" required/></div>
                        <div><label htmlFor="respiration" className="block text-sm font-medium text-gray-700 mb-1">Respiration (rpm)</label><input id="respiration" type="text" value={assessmentData.respiration} onChange={handleChange} className="w-full p-2 border rounded-md" required/></div>
                      </div>
                      <div className="mt-6"><label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label><textarea id="notes" rows="3" value={assessmentData.notes} onChange={handleChange} className="w-full p-2 border rounded-md"></textarea></div>
                    </form>
                  </div>
                </div>
                
                <div className="mt-6">
                  <label htmlFor="doctor-select" className="block text-sm font-medium text-gray-700 mb-1">Forward To Doctor</label>
                  <select id="doctor-select" value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)} className="w-full p-2 border rounded-md bg-white">
                    <option value={'Dr. Anjali Sharma'}>Dr. Anjali Sharma</option>
                    <option value={'Dr. Vikram Singh'}>Dr. Vikram Singh</option>
                  </select>
                </div>
                {error && isSubmitting && <ErrorMessage message={error} />}
                <div className="mt-8 text-right">
                  <button type="submit" form="encounter-form" disabled={isSubmitting} className="bg-teal-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-wait w-full sm:w-auto flex items-center justify-center">
                    {isSubmitting ? <><LoaderCircle className="animate-spin mr-2"/> Forwarding...</> : 'Forward to Doctor'}
                  </button>
                </div>
              </>
            ) : (
                 <div className="text-center p-8">
                    <h3 className="text-xl font-semibold text-gray-700">Patient Not Found</h3>
                    <p className="text-gray-500 mt-2">Could not load details for the requested patient.</p>
                </div>
            )}
          </div>
        </div>
      </main>
      {isModalOpen && <SuccessModal onClose={handleCloseModal} patientName={patient?.name || 'the patient'} />}
    </div>
  );
};

const Header = () => (
    <header className="bg-white shadow-md px-6 py-4 sticky top-0 z-20">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3"><HeartPulse className="h-8 w-8 text-purple-600" /><h1 className="text-2xl font-bold text-gray-800">Arogya Connect</h1></div>
        <div className="flex items-center space-x-3"><div className="text-right"><p className="font-semibold text-sm">Suresh Kumar</p><p className="text-xs text-gray-500">Health Worker</p></div><button className="text-gray-500 hover:text-red-600"><LogOut className="h-6 w-6" /></button></div>
      </div>
    </header>
);


const SuccessModal = ({ onClose, patientName }) => (
  <div className="fixed inset-0 z-30 flex items-center justify-center"><div className="absolute inset-0 bg-black bg-opacity-60" onClick={onClose}></div><div className="relative bg-white rounded-lg shadow-2xl w-full max-w-sm p-8 m-4 text-center"><div className="mx-auto bg-green-100 rounded-full h-20 w-20 flex items-center justify-center"><CheckCircle2 className="h-12 w-12 text-green-600" /></div><h3 className="text-2xl font-semibold mt-6 mb-2">Successfully Forwarded!</h3><p className="text-gray-600 mb-6">Appointment card for {patientName} has been sent to the doctor's queue.</p><button onClick={onClose} className="w-full bg-teal-600 text-white font-semibold py-3 rounded-md hover:bg-teal-700">OK</button></div></div>
);

const ErrorMessage = ({ message }) => (
    <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md flex items-center">
        <AlertTriangle className="h-5 w-5 mr-2 flex-shrink-0"/>
        <p className="text-sm">{message}</p>
    </div>
);


export default AppointmentDetails;
