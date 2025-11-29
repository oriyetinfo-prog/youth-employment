import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import SessionRoutes from './Routes/session.routes.js';
import SpeakerRoutes from './Routes/speaker.routes.js';
import RegistrationRoutes from './Routes/verification.routes.js'
import DetailsRoutes from "./Routes/details.routes.js";
import CertificateRoutes from './Routes/certificate.routes.js';
import PaymentRoutes from './Routes/payment.routes.js';
const app = express();
app.use(express.json());
app.use(cors());
dotenv.config();
const port = process.env.PORT || 3000;




app.use('/api/speaker', SpeakerRoutes);
app.use('/api/session', SessionRoutes);
app.use('/api/session/registration', RegistrationRoutes)
app.use("/api/email", DetailsRoutes);
app.use('/api/certificate', CertificateRoutes);

app.use('/api/payments', PaymentRoutes);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});