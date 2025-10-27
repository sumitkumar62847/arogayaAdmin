

// --- Mock Data ---
// In a real application, this data would be fetched from an API or passed as a prop.
const MOCK_PATIENT_DATA = {
  id: 'AC-12345',
  name: 'Amit Singh',
  age: 28,
  status: 'Pending',
  bloodGroup: 'O+',
  gender: 'Male',
  mobile: '9876543210',
  isMigrant: 'Yes',
};

export const PatientCardHeader = ({patient}) =>{ 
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

    return (
  <div className="bg-gray-50 p-4 border-b">
    <div className="flex justify-between items-center">
      <div>
        <p className="font-bold text-xl">{patient.fullName}</p>
        <p className="text-sm text-gray-600">ID: {patient.id}</p>
      </div>
      <span className="px-3 py-1 text-sm font-semibold text-yellow-800 bg-yellow-100 rounded-full">Status: {patient.status}</span>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-xs">
      <div><p className="text-gray-500">Blood Group</p><p className="font-semibold">{patient.bloodGroup}</p></div>
      <div><p className="text-gray-500">Gender</p><p className="font-semibold">{patient.gender}</p></div>
      <div><p className="text-gray-500">Mobile</p><p className="font-semibold">{patient.mobile}</p></div>
      <div><p className="text-gray-500">Migrant Worker</p><p className="font-semibold">{patient.isMigrant}</p></div>
    </div>
  </div>
)}