import { useState, useEffect } from "react";
import { UserProvider } from "./context/UserContext.jsx";
import { AppProvider } from "./context/AppContext.jsx";
import Layout from "./components/Layout.jsx";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-slate-100">Loading...</div>
      </div>
    );
  }

  return (
    <UserProvider>
      <AppProvider>
        <Layout />
      </AppProvider>
    </UserProvider>
  );
}

export default App;
