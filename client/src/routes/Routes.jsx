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
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', index: true, Component: Home },
      { path: 'about', Component: AboutOriyet },
      { path: 'session/:id', Component: SessionDetails },
      { path: 'certificate', Component: Certificate },
      { path: 'sessions', Component: SessionsAll },
      { path: 'archive', Component: Archive },
      { path: 'collect-certificate', Component: CollectCertificate },
      { path: 'contact', Component: Contact }
    ]
  },
  // Payment related routes (client-side landing pages for gateway redirects)
  { path: '/payment/:sessionId/:email', Component: Payment },
  { path: '/payment/success', Component: PaymentSuccess },
  { path: '/payment/failed', Component: PaymentFailed },
  {
    path: "/admin",
    Component: AdminRoot,
    errorElement: <ErrorPage />,
    children: [
      {
        path:'add-session',
        element: <AddSession/>
      },
      {
        path:'all-speakers',
        element: <AllSpeakers/>
      },
      {
        path:'add-speaker',
        element: <AddSpeaker/>
      }
    ]
  }
]);
