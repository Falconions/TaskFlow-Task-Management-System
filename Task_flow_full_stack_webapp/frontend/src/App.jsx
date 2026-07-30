import { ToastContainer } from 'react-toastify';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return <AuthProvider><AppRoutes /><ToastContainer theme="dark" position="bottom-right" /></AuthProvider>;
}
