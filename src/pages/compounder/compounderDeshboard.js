import React, { useState, useEffect, useRef } from 'react';
import { HeartPulse, UserPlus, ClipboardPlus, LogOut, X, LoaderCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios for API calls
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const API_BASE_URL =  process.env.REACT_APP_API_URL; // Centralized API URL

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


const HealthWorkerDashboard = ({setPatientID}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointments, setAppointments] = useState([]); // State for appointments
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(true); // Loading state
  const [appointmentsError, setAppointmentsError] = useState(null); // Error state
  const navigate = useNavigate();

  // Fetch today's appointments on component mount
  useEffect(() => {
    const fetchTodaysAppointments = async () => {
      try {
        setIsLoadingAppointments(true);
        const roleId = localStorage.getItem('roleId');
        const response = await axios.get(`${API_BASE_URL}/appointments/today`,{
          params:{
            healthWorkerId:`${roleId}`
          }
        });
        setAppointments(response.data);
      } catch (err) {
        console.error("Failed to fetch appointments:", err);
        setAppointmentsError("Could not load recent activity.");
      } finally {
        setIsLoadingAppointments(false);
      }
    };

    fetchTodaysAppointments();
  }, []); // Empty dependency array ensures this runs once on mount


  const handleAppointmentClick = () => {
    setIsModalOpen(true);
  };

  const handleRegisterClick = () => {
     navigate('/compounder/registration');
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      
      <main className="w-full p-6 md:p-8">
        <div className="mx-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Health Worker Dashboard</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <TaskCard
              icon={<UserPlus className="h-12 w-12 text-purple-600 mb-4" />}
              title="Register New Patient"
              description="Create a new health profile for a patient or family member."
              onClick={handleRegisterClick}
            />
            <TaskCard
              icon={<ClipboardPlus className="h-12 w-12 text-teal-600 mb-4" />}
              title="Create Appointment"
              description="Start a new encounter for a registered patient."
              onClick={handleAppointmentClick}
            />
          </div>
        </div>
      </main>
      <PreviousAppointments 
        appointments={appointments}
        isLoading={isLoadingAppointments}
        error={appointmentsError}
      />

      {isModalOpen && (
        <AppointmentModal 
            setPatientID={setPatientID}
            onClose={() => setIsModalOpen(false)} 
            onRegisterClick={handleRegisterClick}
        />
      )}
    </div>
  );
};

// --- Sub-Components for Organization ---

const Header = () => {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
  }, []);

  return (
    <header className="bg-white shadow-md px-6 py-4 sticky top-0 z-20">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3"><HeartPulse className="h-8 w-8 text-purple-600" /><h1 className="text-2xl font-bold text-gray-800">Arogya Connect</h1></div>
        <div className="flex items-center space-x-4">
          <div className="text-right hidden sm:block"><p className="font-semibold text-sm text-gray-700">{currentDate}</p><p className="text-xs text-gray-500">Kochi Health Camp</p></div>
          <div className="flex items-center space-x-3">
            <div className="text-right"><p className="font-semibold text-sm">Suresh Kumar</p><p className="text-xs text-gray-500">Health Worker</p></div>
            <button className="text-gray-500 hover:text-red-600"><LogOut className="h-6 w-6" /></button>
          </div>
        </div>
      </div>
    </header>
  );
};

const TaskCard = ({ icon, title, description, onClick }) => (
  <div
    onClick={onClick}
    className="task-card bg-white p-8 rounded-lg shadow cursor-pointer border-l-4 border-transparent transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
  >
    {icon}
    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    <p className="text-gray-600 mt-1">{description}</p>
  </div>
);

// --- MODAL COMPONENT (Updated with API logic) ---
const AppointmentModal = ({ onClose, onRegisterClick,setPatientID }) => {
  const [mobileSearch, setMobileSearch] = useState('');
  const [foundPatients, setFoundPatients] = useState([]);
  const [noPatientFound, setNoPatientFound] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  
  const modalRef = useRef();
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    localStorage.setItem('patientId',selectedPatientId);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      clearTimeout(searchTimeoutRef.current); // Cleanup timeout on unmount
    };
  }, [onClose, selectedPatientId, setPatientID]);
  
  // Implemented backend route logic here
const handleMobileSearch = (e) => {
  const mobile = e.target.value;
  setMobileSearch(mobile);
  setSelectedPatientId(null);
  setFoundPatients([]);
  setNoPatientFound(false);
  setSearchError('');
  clearTimeout(searchTimeoutRef.current);

  if (mobile.length === 10) {
    setIsLoading(true);

    searchTimeoutRef.current = setTimeout(async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/find-patient`, {
          params: {
            mobileNumber: mobile.toString(), // ✅ always string
          }
        });

        const patientData = response.data;

        const formattedPatient = {
          id: patientData._id,
          name: patientData.fullName,
          age: calculateAge(patientData.dob),
          relation: 'Registered Patient'
        };

        setFoundPatients([formattedPatient]);
        setNoPatientFound(false);
      } catch (error) {
        if (error.response && error.response.status === 404) {
          setNoPatientFound(true);
          setFoundPatients([]);
        } else {
          console.error("Error searching for patient:", error);
          setSearchError('Could not perform search. Please try again.');
        }
      } finally {
        setIsLoading(false);
      }
    }, 500);
  } else {
    setIsLoading(false);
  }
};


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
      <div ref={modalRef} className="relative w-full max-w-4xl bg-white p-8 rounded-lg shadow-lg">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
            <X size={24} />
        </button>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Create New Appointment</h2>
        <div className="mb-6">
          <label htmlFor="mobile-search" className="block text-lg font-semibold text-gray-700 mb-2">Find Patient by Mobile Number</label>
          <div className="flex items-center space-x-2 relative">
            <input id="mobile-search" type="tel" value={mobileSearch} onChange={handleMobileSearch} className="w-full p-3 border rounded-md" placeholder="Enter 10-digit mobile number" maxLength="10" />
            {isLoading && <LoaderCircle className="absolute right-3 animate-spin text-gray-400" />}
          </div>
        </div>
        
        {searchError && <p className="text-red-500 text-center text-sm">{searchError}</p>}
        
        {(foundPatients.length > 0 || noPatientFound) && (
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Patient Profile</label>
            <div className="grid grid-cols-1 gap-4">
              {foundPatients.map(patient => (
                <PatientCard 
                  key={patient.id} 
                  patient={patient}
                  isSelected={selectedPatientId === patient.id}
                  onSelect={() => setSelectedPatientId(patient.id)}
                />
              ))}
            </div>
            
            {noPatientFound && (
              <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-gray-700">No patients found for this number.</p>
                <button onClick={() => {
                    onClose(); 
                    onRegisterClick();
                }} className="mt-2 bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full hover:bg-purple-700">Register this Number</button>
              </div>
            )}

            <div className="mt-8 text-right">
              {selectedPatientId && (
                 <Link to={`/compounder/encounter`} className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-blue-700">
                    Next: Fill Appointment Details →
                 </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const PatientCard = ({ patient, isSelected, onSelect }) => (
  <div onClick={onSelect} className={`patient-card border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${isSelected ? 'selected' : ''}`}>
    <style jsx>{`
      .patient-card.selected {
        border-color: #8B5CF6;
        background-color: #F5F3FF;
        transform: scale(1.02);
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
      }
    `}</style>
    <p className="font-semibold text-lg">{patient.name}</p>
    <p className="text-sm text-gray-500">Age: {patient.age}, {patient.relation}</p>
  </div>
);

const PreviousAppointments = ({ appointments, isLoading, error }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending Doctor':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pending Dispenser':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="px-6 md:px-8 pb-8">
      <h2 className="text-xl font-semibold text-gray-700 ">Recent Activity (today)</h2>
      <div className="bg-white  rounded-lg shadow-lg">
        {isLoading ? (
          <div className="flex justify-center items-center p-8">
            <LoaderCircle className="animate-spin text-gray-400" size={32} />
          </div>
        ) : error ? (
          <p className="text-center text-red-500 p-8">{error}</p>
        ) : appointments.length > 0 ? (
          <div className="">
            {appointments.map(appt => (
              <div key={appt._id} className="flex justify-between items-center hover:border border-b hover:bg-slate-50 p-4 ">
                <div>
                  <p className="font-semibold text-gray-800">{appt.patient.fullName}</p>
                  <p className="text-sm text-gray-500">Age: {calculateAge(appt.patient.dob)}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadge(appt.status)}`}>
                  {appt.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 p-8">No recent activity.</p>
        )}
      </div>
    </div>
  );
};

export default HealthWorkerDashboard;

