import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { FormComponent } from './assets/presentation/pages/FormComponent'
import { UsersComponent } from './assets/presentation/pages/UsersComponent';
import { RouterData } from './assets/core/data/routerData';
import { UserProviders } from './assets/presentation/providers/UserProviders';

function App() {

  return (
    <UserProviders>
      <BrowserRouter>
        <nav>
          <ul>
            {
              RouterData.map((r) => (
                <li><Link to={r.path}>{r.name}</Link></li>
              ))
            }
          </ul>
        </nav>
        <Routes>
          <Route path='/form' element={<FormComponent />}></Route>
          <Route path='/users' element={<UsersComponent />}></Route>
        </Routes>
      </BrowserRouter>
    </UserProviders>
  )
}

export default App
