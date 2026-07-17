import { useEffect, useState } from "react";

import { ensureCsrfToken, login, logout } from "./api/client";
import Calculator from "./components/Calculator";
import HistoryPanel from "./components/HistoryPanel";
import Login from "./components/Login";
import ThemeToggle from "./themes/classic/ThemeToggle";
import "./App.css";

const USER_KEY = "calculator-username";

const App = () => {
  const [username, setUsername] = useState(
    () => sessionStorage.getItem(USER_KEY) || ""
  );
  const [historyRefresh, setHistoryRefresh] = useState(0);

  useEffect(() => {
    ensureCsrfToken();
  }, []);

  const handleLogin = async (user, password) => {
    const ok = await login(user, password);
    if (ok) {
      sessionStorage.setItem(USER_KEY, user);
      setUsername(user);
    }
    return ok;
  };

  const handleLogout = async () => {
    await logout();
    sessionStorage.removeItem(USER_KEY);
    setUsername("");
  };

  if (!username) {
    return (
      <div className="app-shell app-shell--login">
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="app-toolbar">
        <div className="app-toolbar__left">
          <span className="app-toolbar__user">Signed in as {username}</span>
          <ThemeToggle />
        </div>
        <div className="app-toolbar__actions">
          <button type="button" className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      <div className="app-layout">
        <Calculator onCalculationSaved={() => setHistoryRefresh((key) => key + 1)} />
        <HistoryPanel refreshKey={historyRefresh} />
      </div>
    </div>
  );
};

export default App;
