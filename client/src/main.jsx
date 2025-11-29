import { StrictMode } from 'react'
import './index.css'
import { RouterProvider } from "react-router-dom";
import { router } from './routes/Routes.jsx';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Toaster } from 'react-hot-toast';
import { createRoot } from 'react-dom/client';
import { AppProvider } from './Context/AppProvider';




createRoot(document.getElementById('root')).render(
  <StrictMode>

    <AppProvider>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={2000} />
    </AppProvider>


    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        className: '',
        style: {
          background: '#14532d',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
          fontWeight: 'bold',
        },
      }}
    />

  </StrictMode>,
)



