import './App.css'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from '../src/components/common/Navbar'
import Home from '../src/pages/public/Home'
import Footer from '../src/components/common/Footer'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/public/Login'
import Register from './pages/public/Register'
import Contact from './pages/public/Contact'
// import ProtectedRoute from './components/common/Protectedroutes'
import Admindashboard from './pages/admin/Admindashboard'
import Complaintcategories from './pages/admin/Complaintcategories'
import Managedepartments from './pages/admin/Managedepartments'
import Manageusers from './pages/admin/Manageusers'
// import Permittype from './pages/admin/Permittype'
import Reports from './pages/admin/Reports'
import Settings from './pages/admin/Settings'
import Citizendashborad from './pages/citizen/Citizendashborad'
import Applypermit from './pages/citizen/Applypermit'
import Raisecomplaint from './pages/citizen/Raisecomplaint'
import Mypermit from './pages/citizen/Mypermit'
import Mycomplaints from './pages/citizen/Mycomplaints'
import Permitdetails from './pages/citizen/Permitdetails'
import Complaintdetails from './pages/citizen/Complaintdetails'
import Profile from './pages/citizen/Profile'
import Notification from './pages/citizen/Notification'
import Officerdashboard from './pages/officer/Officerdashboard'
import Assignedcomplaints from './pages/officer/Assignedcomplaints'
import Complaintaction from './pages/officer/Complaintaction'
import Officerprofile from './pages/officer/Officerprofile'
import Permitrequests from './pages/officer/Permitrequests'
import Permitreview from './pages/officer/Permitreview'
import Managepermit from './pages/admin/Managepermit';
import Paymentsuccess from './pages/citizen/Paymentsuccess';
function App() {

  return (
    <>
      <Navbar />
      <ToastContainer position="top-center" theme="colored" />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/payment-success' element={<Paymentsuccess/>}/>

        {/* citizen */}
        <Route path="/citizen">
          <Route path="dashboard" element={<Citizendashborad />} />
          <Route path="apply-permit" element={<Applypermit />} />
          <Route path="raise-complaint" element={<Raisecomplaint />} />
          <Route path="my-permits" element={<Mypermit />} />
          <Route path="my-complaints" element={<Mycomplaints />} />
          <Route path="permit-details/:id" element={<Permitdetails />} />
          <Route path="complaint/:id" element={<Complaintdetails />} />
          <Route path="notifications" element={<Notification />} />
          <Route path="profile" element={<Profile />} />
          
        </Route>

        {/* officer */}
        <Route path="/officer">
          <Route path="dashboard" element={<Officerdashboard />} />
          <Route path="assigned-complaints" element={<Assignedcomplaints />} />
          <Route path="complaint-action/:id" element={<Complaintaction />} />
          <Route path="profile" element={<Officerprofile />} />
          <Route path='permit-requests' element={<Permitrequests />} />
          <Route path="permit-review/:id" element={<Permitreview />} />
        </Route>

        {/* admin */}
        <Route path="/admin">
          <Route path="dashboard" element={<Admindashboard />} />
          <Route path="complaint-categories" element={<Complaintcategories />} />
          <Route path="departments" element={<Managedepartments />} />
          <Route path="users" element={<Manageusers />} />
          <Route path="permits" element={<Managepermit />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>

      <Footer />
    </>
  )
}

export default App
