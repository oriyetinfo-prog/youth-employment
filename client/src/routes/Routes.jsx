import React from 'react';
import { createBrowserRouter } from "react-router-dom";
import Root from '../Root/Root';
import Home from '../pages/Home/Home';
import ErrorPage from '../pages/Error/ErrorPage';
import AdminRoot from './../admin/AdminRoot/AdminRoot';
import AddSession from '../admin/AddSession/AddSession';
import AllSpeakers from '../admin/AllSpeakers/AllSpeakers';
import AddSpeaker from '../admin/AddSpeaker/AddSpeaker';
import SessionDetails from '../pages/SessionDetails/SessionDetails';
import AboutOriyet from '../pages/About/About';
import Payment from '../pages/payment/Payment';
import PaymentSuccess from '../pages/payment/PaymentSuccess';
import PaymentFailed from '../pages/payment/PaymentFailed';
import Certificate from '../pages/Certificate/Certificate';
import Contact from '../pages/Contact/Contact';
import SessionsAll from '../pages/SessionsAll/SessionsAll';
import Archive from '../pages/Archive/Archive';
import CollectCertificate from '../pages/CollectCertificate/CollectCertificate';



export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', index: true, element: <Home /> },
      { path: 'about', element: <AboutOriyet /> },
      { path: 'session/:id', element: <SessionDetails /> },
      { path: 'certificate', element: <Certificate /> },
      { path: 'sessions', element: <SessionsAll /> },
      { path: 'archive', element: <Archive /> },
      { path: 'collect-certificate', element: <CollectCertificate /> },
      { path: 'contact', element: <Contact /> }
    ]
  },
  // Payment related routes
  { path: '/payment/:sessionId/:email', element: <Payment /> },
  { path: '/payment/success', element: <PaymentSuccess /> },
  { path: '/payment/failed', element: <PaymentFailed /> },

  {
    path: "/admin",
    element: <AdminRoot />,
    errorElement: <ErrorPage />,
    children: [
      { path:'add-session', element: <AddSession/> },
      { path:'all-speakers', element: <AllSpeakers/> },
      { path:'add-speaker', element: <AddSpeaker/> }
    ]
  }
]);

