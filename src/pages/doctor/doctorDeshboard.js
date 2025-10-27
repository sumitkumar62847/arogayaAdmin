import React, { useState, useEffect } from "react";
import {
  HeartPulse,
  LogOut,
  ClipboardCheck,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const API_BASE_URL =  process.env.REACT_APP_API_URL;

// --- Configuration ---

// --- Helper Function ---
const calculateAge = (dobString) => {
    if (!dobString) return 'N/A';
    const birthDate = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};


const DoctorPortal = () => {
  const [queueFilter, setQueueFilter] = useState("waiting"); // 'waiting', 'all'
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  
  // Hardcoded doctor name for this example
  const doctorName = "Dr. Vikram Singh"; 

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await axios.get(`${API_BASE_URL}/doctor/appointments`, {
          params: { doctorName }
        });
        setAppointments(response.data);
      } catch (err) {
        console.error("Failed to fetch appointments:", err);
        setError("Could not load patient queue. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchAppointments();
  }, [doctorName]);


  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Header navigate={navigate} doctorName={doctorName} />
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className=" mx-auto max-w-4xl">
          <DashboardView
            queueFilter={queueFilter}
            setQueueFilter={setQueueFilter}
            appointments={appointments}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>
    </div>
  );
};

// --- Sub-Components ---

const Header = ({navigate, doctorName}) => (
  <header className="bg-white shadow-md px-6 py-4 sticky top-0 z-10">
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <HeartPulse className="h-8 w-8 text-green-700" />
        <h1 className="text-2xl font-bold text-gray-800">Arogya Connect</h1>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <img
            src="https://placehold.co/40x40/E2E8F0/4A5568?text=D"
            alt="Doctor"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold text-sm">{doctorName}</p>
            <p className="text-xs text-gray-500">General Physician</p>
          </div>
        </div>
        <button onClick={()=>{navigate('/'); localStorage.clear()}} className="text-gray-500 hover:text-red-600">
          <LogOut className="h-6 w-6" />
        </button>
      </div>
    </div>
  </header>
);

const DashboardView = ({ queueFilter, setQueueFilter, appointments, isLoading, error }) => {
  const waitingPatients = appointments.filter(appt => appt.status === 'Pending Doctor');
  const patientList = queueFilter === 'waiting' ? waitingPatients : appointments;

  const queueTitles = {
    waiting: "Pending Assessment",
    all: "All Patients Today",
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Doctor's Dashboard
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <StatusCard
          
          title="Patients Waiting"
          count={isLoading ? '...' : waitingPatients.length}
          color="yellow"
          onClick={() => setQueueFilter("waiting")}
          isActive={queueFilter === "waiting"}
        />
        <StatusCard
          icon={<ClipboardCheck className="h-8 w-8 text-green-600" />}
          title="Total Patients Today"
          count={isLoading ? '...' : appointments.length}
          color="green"
          onClick={() => setQueueFilter("all")}
          isActive={queueFilter === "all"}
        />
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          {queueTitles[queueFilter]}
        </h3>
        {isLoading ? (
          <div className="flex justify-center p-8"><LoaderCircle className="animate-spin text-gray-400" size={32} /></div>
        ) : error ? (
            <div className="flex flex-col items-center p-8 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="h-8 w-8 text-red-500 mb-2" />
                <p className="text-red-600 font-semibold">{error}</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 gap-6">
            {patientList.length > 0 ? patientList.map((appointment) => (
                <PatientQueueCard
                key={appointment._id}
                appointment={appointment}
                filter={queueFilter}
                />
            )) : <p className="text-center text-gray-500 p-8">No patients in this queue.</p>}
            </div>
        )}
      </div>
    </div>
  );
};



// --- Helper & UI Components ---

const StatusCard = ({ icon, title, count, color, onClick, isActive }) => {
  const activeClasses = isActive
    ? `border-2 shadow-lg ${
        color === "yellow" ? "border-yellow-500" : "border-green-500"
      }`
    : "border-2 border-transparent";

  return (
    <div
      onClick={onClick}
      className={`status-card bg-white p-6 rounded-lg flex items-center space-x-4 cursor-pointer transition-all duration-200 ${activeClasses}`}
    >
       {icon && <div className={`bg-${color}-100 p-3 rounded-full`}>{icon}</div>}
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-3xl font-bold">{count}</p>
      </div>
    </div>
  );
};

const PatientQueueCard = ({ appointment, filter }) => {
  const navigate = useNavigate();
  const patient = appointment.patient;

  
  
  if (!patient) return null; // Don't render if patient data is missing

  // Determine border color based on the filter prop
  const borderColorClass =
    appointment.status === "Pending Doctor" ? "border-yellow-500" : "border-green-500";

  const statusBadge = appointment.status ? (
    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full font-semibold">
      {appointment.status}
    </span>
  ) : null;
  const clickHandle = (e) => {
    localStorage.setItem('appointmentId', appointment._id );
    navigate(`/doctor/appointment`)
  }

  

  const tempValue = parseFloat(appointment.assessment?.temp);
  let tempColor = "text-green-600";
  if (tempValue > 100) tempColor = "text-red-600";
  else if (tempValue > 99) tempColor = "text-orange-600";


  return (
    <div
      onClick={clickHandle}
      className={`bg-white rounded-lg shadow-sm ${borderColorClass} border-l-4 cursor-pointer hover:shadow-md transition-shadow duration-200`}
    >
      <div className="p-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-lg">{patient.fullName}</p>
            <p className="text-sm text-gray-600">
              ID: {patient._id.slice(-6)} • Age: {calculateAge(patient.dob)}
            </p>
          </div>
          {statusBadge}
        </div>
        <div className="mt-3 border-t pt-3">
          <p className="text-xs text-gray-500 font-semibold mb-1">
            REASON FOR VISIT
          </p>
          <p className="text-sm text-gray-700">{appointment.assessment?.notes || 'N/A'}</p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xs text-gray-500">Temp</p>
            <p className={`font-bold ${tempColor}`}>
              {appointment.assessment?.temp ? `${appointment.assessment.temp}°F` : 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Pulse</p>
            <p className="font-bold">{appointment.assessment?.pulse || 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">BP</p>
            <p className="font-bold">{appointment.assessment?.bp || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};



export default DoctorPortal;