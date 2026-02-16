import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MyAppointments from './pages/MyAppointments'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminLogin from './pages/Admin/Login.jsx'
import DoctorLogin from './pages/Doctor/DoctorLogin'
import { AdminContext } from './context/AdminContext'
import { DoctorContext } from './context/DoctorContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Admin/Dashboard'
import AllAppointments from './pages/Admin/AllAppointments'
import AddDoctor from './pages/Admin/AddDoctor'
import DoctorsList from './pages/Admin/DoctorsList'
import DoctorDashboard from './pages/Doctor/DoctorDashboard'
import DoctorAppointments from './pages/Doctor/DoctorAppointments'
import DoctorProfile from './pages/Doctor/DoctorProfile'
import Services from './pages/Services'
import { assets } from './assets/assets'
import Verify from './pages/Verify.jsx'

const App = () => {

  const { aToken, setAToken } = useContext(AdminContext)
  const { dToken, setDToken } = useContext(DoctorContext)

  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer />
      {
        !(aToken || dToken)
          ? <Navbar />
          : <div className='flex items-center justify-between py-2 border-b border-gray-400 mb-5 bg-white'>
            <div className='flex items-center gap-2 text-xs'>
              <img className='w-36 cursor-pointer sm:w-40' src={assets.logo} alt="" />
              <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>{aToken ? 'Admin' : 'Doctor'}</p>
            </div>
            <button onClick={() => {
              if (aToken) {
                setAToken(false);
                localStorage.removeItem('aToken');
              } else {
                setDToken(false);
                localStorage.removeItem('dToken');
              }
            }} className='bg-primary text-white text-sm px-10 py-2 rounded-full'>Logout</button>
          </div>
      }

      <div className='flex items-start'>
        {
          (aToken || dToken) && <Sidebar />
        }
        <div className={(aToken || dToken) ? 'w-full ml-5' : 'w-full'}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/doctors' element={<Doctors />} />
            <Route path='/doctors/:speciality' element={<Doctors />} />
            <Route path='/login' element={<Login />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/services' element={<Services />} />
            <Route path='/my-profile' element={<MyProfile />} />
            <Route path='/my-appointments' element={<MyAppointments />} />
            <Route path='/appointment/:docId' element={<Appointment />} />
            <Route path='/verify' element={<Verify />} />
            <Route path='/admin-login' element={<AdminLogin />} />
            <Route path='/doctor-login' element={<DoctorLogin />} />

            {/* Admin Routes */}
            <Route path='/admin-dashboard' element={<Dashboard />} />
            <Route path='/all-appointments' element={<AllAppointments />} />
            <Route path='/add-doctor' element={<AddDoctor />} />
            <Route path='/doctor-list' element={<DoctorsList />} />

            {/* Doctor Routes */}
            <Route path='/doctor-dashboard' element={<DoctorDashboard />} />
            <Route path='/doctor-appointments' element={<DoctorAppointments />} />
            <Route path='/doctor-profile' element={<DoctorProfile />} />
          </Routes>
        </div>
      </div>

      {
        !(aToken || dToken) && <Footer />
      }
    </div>
  )
}

export default App
