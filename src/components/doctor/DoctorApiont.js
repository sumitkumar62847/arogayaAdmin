import React, { useState } from "react";
import {
  Sparkles,
  PlusCircle,
  Trash2,
  LoaderCircle,
} from "lucide-react";
import axios from 'axios';
// import dotenv from 'dotenv';
// dotenv.config(); 
// --- Configuration ---
const API_BASE_URL =  process.env.REACT_APP_API_URL;


// --- Placeholder for the LabReportPreview component ---
// This placeholder resolves the import error. 
// It can be replaced with the full component logic later.
const LabReportPreview = () => {
  return (
    <div className="bg-gray-100 p-4 rounded-lg my-4 border border-dashed">
      <p className="text-center text-sm text-gray-500">
        Lab Report Preview Section
      </p>
    </div>
  );
};


function DoctorApiont({ setIsModalOpen, appointment }) {

  const data = appointment?.doctorNotes;
  // console.log(data?.labTests);
  const [formData, setFormData] = useState({ diagnosis: data?.diagnosis ||  "",  notes:data?.notes || "" });
  // const [labTests, setLabTests] = useState(data?.labTests || ['bcjdhwbcw']);
  const [labTests, setLabTests] = useState(
  (data?.labTests && data.labTests.length > 0)
    ? data.labTests.map(test => 
        typeof test === "string" ? { id: Date.now() + Math.random(), name: test } : test
      )
    : [{ id: Date.now(), name: "" }]
);
  const [prescriptions, setPrescriptions] = useState(data?.prescriptions || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // console.log(appointment);
  


  // --- Dynamic List Handlers ---
  const addLabTest = () => setLabTests([...labTests, { id: Date.now(), name: "" }]);
  const removeLabTest = (id) => setLabTests(labTests.filter((t) => t.id !== id));
  const handleLabTestChange = (id, value) => {
    setLabTests(labTests.map(test => test.id === id ? { ...test, name: value } : test));
  };

  const addPrescription = () => setPrescriptions([...prescriptions, { id: Date.now(), name: "", dosage: "", freq: "" }]);
  const removePrescription = (id) => setPrescriptions(prescriptions.filter((p) => p.id !== id));
  const handlePrescriptionChange = (id, field, value) => {
    setPrescriptions(prescriptions.map(p => p.id === id ? { ...p, [field]: value } : p));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    const AppId = localStorage.getItem('appointmentId');

    // Prepare payload for the backend
    const payload = {
      ...formData,
      labTests: labTests.map(t => t.name).filter(name => name.trim() !== ''), // Send only non-empty test names
      prescriptions: prescriptions.filter(p => p.name.trim() !== ''), // Send only non-empty prescriptions
    };

    try {
      await axios.put(`${API_BASE_URL}/appointments/doctor`, payload,{
        params:{
          id:`${AppId}`
        }
      });
      setIsModalOpen(true); // Show success modal on success
    } catch (err) {
      console.error("Failed to submit doctor's notes:", err);
      setSubmitError('Submission failed. Please check the details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase">
        Doctor's Section (Dr. Rajesh Kumar)
      </h4>
      <form id="doctor-form" onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="diagnosis" className="block text-sm font-medium text-gray-700 mb-1 required">Diagnosis</label>
          <input
            type="text"
            id="diagnosis"
            value={formData.diagnosis}
            onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
            className="w-full p-2 border rounded-md"
            required
          />
        </div>
        <div className="bg-gray-50 p-4 rounded-md mb-4 border border-gray-200">
           <h4 className="font-semibold mb-2 flex items-center text-gray-700 text-sm">
              <Sparkles className="h-4 w-4 mr-2 text-purple-500" /> AI Disease Assistant
            </h4>
            <p className="text-xs text-gray-500 mb-3">Suggestions are AI-generated. Clinical judgment is required.</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setFormData({ ...formData, diagnosis: "Viral Fever" })} className="suggestion-btn text-xs bg-white border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-100">Viral Fever <span className="font-semibold text-purple-600">(75%)</span></button>
              <button type="button" onClick={() => setFormData({ ...formData, diagnosis: "Bronchitis" })} className="suggestion-btn text-xs bg-white border border-gray-300 rounded-full px-3 py-1 hover:bg-gray-100">Bronchitis <span className="font-semibold text-purple-600">(15%)</span></button>
            </div>
        </div>
        <div className="mb-4">
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">Doctor's Notes</label>
          <textarea
            id="notes"
            rows="3"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full p-2 border rounded-md"
          ></textarea>
        </div>
        
        {/* Assuming LabReportPreview exists and is imported */}
        <LabReportPreview />

        <div className="bg-blue-50 p-4 rounded-md my-4">
          <h4 className="font-semibold mb-2">Laboratory Investigations</h4>
          <div className="space-y-3">
            {labTests.map((test) => (
              <div key={test.id} className="flex items-center space-x-2 text-sm">
                <input
                  value={test.name}
                  onChange={(e) => handleLabTestChange(test.id, e.target.value)}
                  placeholder="e.g., Complete Blood Count (CBC)"
                  className="w-full p-2 border rounded-md"
                />
                <button type="button" onClick={() => removeLabTest(test.id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addLabTest} className="text-sm text-blue-600 font-semibold mt-3 flex items-center hover:text-blue-800"><PlusCircle className="h-4 w-4 mr-1" /> Add Test</button>
        </div>

        <div className="bg-green-50 p-4 rounded-md">
          <h4 className="font-semibold mb-2">Prescription</h4>
          <div className="space-y-3">
            {prescriptions.map((p) => (
              <div key={p.id} className="grid grid-cols-10 gap-2 items-center text-sm">
                <input value={p.name} onChange={(e) => handlePrescriptionChange(p.id, 'name', e.target.value)} placeholder="Medicine Name" className="col-span-4 p-2 border rounded-md" />
                <input value={p.dosage} onChange={(e) => handlePrescriptionChange(p.id, 'dosage', e.target.value)} placeholder="Dosage (e.g., 500mg)" className="col-span-2 p-2 border rounded-md" />
                <input value={p.freq} onChange={(e) => handlePrescriptionChange(p.id, 'freq', e.target.value)} placeholder="Frequency (e.g., 1-0-1)" className="col-span-3 p-2 border rounded-md" />
                <button type="button" onClick={() => removePrescription(p.id)} className="text-red-500 hover:text-red-700 justify-self-center"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addPrescription} className="text-sm text-green-600 font-semibold mt-3 flex items-center hover:text-green-800"><PlusCircle className="h-4 w-4 mr-1" /> Add Medicine</button>
        </div>
        
        {submitError && <p className="text-red-500 text-sm text-center mt-4">{submitError}</p>}

        <div className="mt-8 text-right">
          <button type="submit" className="bg-green-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-green-700 flex items-center justify-center min-w-[150px]" disabled={isSubmitting}>
            {isSubmitting ? <LoaderCircle className="animate-spin" /> : 'Finalize & Submit'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default DoctorApiont;