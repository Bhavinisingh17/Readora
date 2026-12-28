import { createContext, useContext, useState , useEffect} from "react";

const AuthContext = createContext();
import {
  registerUser,
  loginUser,
  getProfile
} from "../services/authService";
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


   useEffect(() => {
    const checkUser = async () => {
      try {
        const data = await getProfile();
        setUser(data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  // Register
  const register = async (userData) => {
    await registerUser(userData);

    const data = await getProfile();
    setUser(data.user);

    return data;
  };

  //login

  const login = async (userData) => {
    await loginUser(userData);

    const data = await getProfile();
    setUser(data.user);

    return data;
  };

  return (
    <AuthContext.Provider value={{ user, setUser, register, login }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);