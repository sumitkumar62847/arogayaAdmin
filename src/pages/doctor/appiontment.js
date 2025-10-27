import React, { useState, useEffect } from "react";
import { CheckCircle2, LoaderCircle, AlertCircle, HeartPulse, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { PatientCardHeader } from "../../components/patient/mainDetail";
import DoctorApiont from '../../components/doctor/DoctorApiont.js';
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const API_BASE_URL =  process.env.REACT_APP_API_URL;


// --- Helper Components (Moved into this file to resolve import errors) ---

const Header = () => (
  <header className="bg-white shadow-md px-6 py-4 sticky top-0 z-20">
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <HeartPulse className="h-8 w-8 text-purple-600" />
        <h1 className="text-2xl font-bold text-gray-800">Arogya Connect</h1>
      </div>
      <div className="flex items-center space-x-3">
        <div className="text-right">
          <p className="font-semibold text-sm">Dr. Rajesh Kumar</p>
          <p className="text-xs text-gray-500">General Physician</p>
        </div>
        <button className="text-gray-500 hover:text-red-600"><LogOut className="h-6 w-6" /></button>
      </div>
    </div>
  </header>
);




const ComponderAppiont = ({ assessment }) => (
  <div className="p-6 border-b">
    <h4 className="font-bold text-gray-800 mb-4">Health Worker's Assessment</h4>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
      <div><p className="text-gray-500">Weight</p><p className="font-semibold">{assessment.weight} kg</p></div>
      <div><p className="text-gray-500">Height</p><p className="font-semibold">{assessment.height} cm</p></div>
      <div><p className="text-gray-500">Blood Pressure</p><p className="font-semibold">{assessment.bp}</p></div>
      <div><p className="text-gray-500">Pulse</p><p className="font-semibold">{assessment.pulse} bpm</p></div>
    </div>
    <div className="mt-4">
      <p className="text-gray-500 text-sm">Notes</p>
      <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded-md">{assessment.notes}</p>
    </div>
  </div>
);


// --- Main Component ---

export const AppointmentCardView = () => {
  const [appointmentData, setAppointmentData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointmentDetails = async () => {
      const appointmentId = localStorage.getItem("appointmentId");
      if (!appointmentId) {
        setError("No appointment ID found. Please select a patient first.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_BASE_URL}/getappointmentbtId`,{
          params:{
            id:`${appointmentId}`
          }
        });
        setAppointmentData(response.data);
      } catch (err) {
        console.error("Failed to fetch appointment details:", err);
        setError("Could not load appointment details. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointmentDetails();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <LoaderCircle className="animate-spin text-gray-500" size={48} />
      </div>
    );
  }

  if (error || !appointmentData) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <p className="text-red-600 font-semibold text-lg">{error || "Appointment data could not be loaded."}</p>
        <button
          onClick={() => navigate('/doctor')}
          className="mt-4 bg-blue-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Header />
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className=" mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
            <div className="border rounded-lg overflow-hidden shadow-sm">
              {/* Pass patient data to the header */}
              {appointmentData.patient && (
                <PatientCardHeader patient={appointmentData.patient} />
              )}
              {/* Pass assessment data to the compounder section */}
              {appointmentData.assessment && (
                <ComponderAppiont assessment={appointmentData.assessment} />
              )}
              {/* Pass appointment and patient data to the doctor section */}
              <DoctorApiont
                setIsModalOpen={setIsModalOpen}
                appointment={appointmentData}
              />
            </div>
          </div>
          {isModalOpen && (
            <SuccessModal
              onClose={() => {
                navigate("/doctor");
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
};

const SuccessModal = ({ onClose }) => (
  <div className="modal-content fixed inset-0 z-30 flex items-center justify-center">
    <div
      className="absolute inset-0 bg-black bg-opacity-60"
      onClick={onClose}
    ></div>
    <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-sm p-8 m-4 text-center">
      <div className="mx-auto bg-green-100 rounded-full h-20 w-20 flex items-center justify-center">
        <CheckCircle2 className="h-12 w-12 text-green-600" />
      </div>
      <h3 className="text-2xl font-semibold mt-6 mb-2">
        Submission Successful!
      </h3>
      <p className="text-gray-600 mb-6">
        Patient's record updated. Orders sent to respective departments.
      </p>
      <button
        onClick={onClose}
        className="w-full bg-green-600 text-white font-semibold py-3 rounded-md hover:bg-green-700"
      >
        Return to Queue
      </button>
    </div>
  </div>
);

