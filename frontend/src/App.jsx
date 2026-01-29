import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import routes from './routes';

function App() {
  return (
    <Router>
      {/* <LanguageProvider> */}
        <AuthProvider>
          <Routes>
            {routes.map((route, index) => (
              <Route key={index} path={route.path} element={route.element} />
            ))}
          </Routes>
        </AuthProvider>
      {/* </LanguageProvider> */}
    </Router>
  );
}

export default App;
