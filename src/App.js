import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/comman/ScrollHandle';
import ProtectedRoute from './components/comman/ProtectedRoute'; // Import the protector

// Import Pages
import Home from './pages/home/home';
import NewPatientRegistration from './components/compounder/NewRegistrationForm';
import AppointmentDetails from './components/compounder/Encounter';
import HealthWorkerDashboard from './pages/compounder/compounderDeshboard';
import DoctorPortal from './pages/doctor/doctorDeshboard';
import LaboratoryPortal from './pages/lab/labReport';
import { AppointmentCardView } from './pages/doctor/appiontment';
import DeshboardAd from './pages/admin/adminDeshboard';
import Unauthorized from './pages/Unauthorized'; // Import the new page
import DispenserPortal from './pages/Dispenser/DispenserPotel';

function App() {

  return (
    <div>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Public Route */}
          <Route path='/' element={<Home />} />

          {/* Admin Routes */}
          {/* <Route element={<ProtectedRoute allowedRoles={['Admin']} />}> */}
            <Route path='/admin' element={<DeshboardAd />} />
          {/* </Route> */}
          
          {/* Doctor Routes */}
          <Route element={<ProtectedRoute allowedRoles={['Doctor']} />}>
            <Route path='/doctor' element={<DoctorPortal />} />
            <Route path='/doctor/appointment' element={<AppointmentCardView />} />
          </Route>

          {/* Lab Technician Routes */}
          <Route element={<ProtectedRoute allowedRoles={['Laboratorian']} />}>
            <Route path='/lab' element={<LaboratoryPortal />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['Dispenser']} />}>
            <Route path='/dispenser' element={<DispenserPortal/>} />
          </Route>
          
          {/* Compounder (Health Worker) Routes */}
          <Route element={<ProtectedRoute allowedRoles={['Compounder']} />}>
            <Route path='/compounder' element={<HealthWorkerDashboard/>} />
            <Route path="/compounder/registration" element={<NewPatientRegistration />} />
            <Route path={`/compounder/encounter`} element={<AppointmentDetails />} />
          </Route>
          
          {/* Unauthorized Route */}
          <Route path='/unauthorized' element={<Unauthorized />}/>

        </Routes>
      </Router>
    </div>
  );
}

export default App;