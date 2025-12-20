import { BrowserRouter, Routes , Route} from 'react-router-dom';
import { HomePage } from './components/pages/HomePage';
import { LoginPage } from './components/pages/LoginPage';
import { RegisterPage } from './components/pages/RegisterPage';
import { ContactsFormPage } from './components/pages/ContactsFormPage';
function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<HomePage />}/>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/contacts" element={<ContactsFormPage />} />
   </Routes>
   </BrowserRouter>
  );
}

export default App;
