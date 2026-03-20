import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// Provide a small helper hook for consuming auth state in components.
export const useAuth = () => useContext(AuthContext);
