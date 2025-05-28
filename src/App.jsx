
import { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import API from './Api';
import Localcase from './components/Localcase';
import Home from './components/Home';
import Vac from './components/Vac';
import ErrorBoundary from './components/ErrorBoundary';
import "../src/index.css";
import Icu from './components/Icu';
import Util from './components/Util';


function App() {
  const [localCase, setLocalCase] = useState([]);
  const [vac, setVac] = useState([]);
  const [icu, setIcu] = useState([]);
  const [util, setUtil] = useState([]);

  useEffect(() => {
    getAsyncData1();
    getAsyncData2();
    getAsyncData3();
    getAsyncData4();
  }, []);

  const getAsyncData1 = async () => {
    const datasetId1 = "d_f431af082e77221c453895ebdc3e57ba"

    const resp = await API.get(
      "/api/action/datastore_search?resource_id=" + datasetId1
    ); 
      if (resp.status === 200) {
        console.log(resp);
        setLocalCase(resp.data.result.records);
      }
    };

    const getAsyncData2 = async () => {
      const datasetId2 = "d_713e8c4fd88c64a7b7e55e9c2643e936"

      const resp = await API.get(
        "/api/action/datastore_search?resource_id=" + datasetId2
    );
      if (resp.status === 200) {
        console.log(resp);
        setVac(resp.data.result.records);
      };
    };

    const getAsyncData3 = async () => {
      const datasetId3 = "d_98e8d8ba612a748413c439550c3c6942"

      const resp = await API.get(
        "/api/action/datastore_search?resource_id=" + datasetId3
      );
      if (resp.status === 200) {
        console.log(resp);
        setIcu(resp.data.result.records);
      };
    };

    const getAsyncData4 = async () => {
      const datasetId4 = "d_ac42b0ea4ae0528bc9dbef90f0658f2b"

      const resp = await API.get(
        "/api/action/datastore_search?resource_id=" + datasetId4
      );
      if (resp.status === 200) {
        console.log(resp);
        setUtil(resp.data.result.records);
      };
    };



  return (
    <div className="App-header">
      <Router>
        <div className='tab-selection'>
          <div>Covid-19</div>
          <div>
            <NavLink to="/" activeclassname="current">
              Home (Overview)
            </NavLink>
          </div>
          <div>
            <NavLink to="/localcases" activeclassname="current">
              Local Cases
            </NavLink>
          </div>
          <div>
            <NavLink to="/vaccinationstatus" activeclassname="current">
              Vaccination status
            </NavLink>
          </div>
          <div>
            <NavLink to="/hospitalbed" activeclassname="current">
              Admission
            </NavLink>
          </div>
          <div>
            <NavLink to="/icu" activeclassname="current">
              ICU
            </NavLink>
          </div>
        </div>
        <div className="tab-container">
          {/* A <Switch> looks through its children <Route>s and
            renders the first one that matches the current URL. */}
            <Routes>
              <Route path="/localcases" element={<Localcase data={localCase}/>} />
              <Route path="/vaccinationstatus" element={<Vac data={vac}/>} />
              <Route path="/hospitalbed" element={<Icu data={icu}/>} />
              <Route path="/icu" element={<Util data={util}/>} />
              <Route path="/" element={<Home/>} /> 
            </Routes>
        </div>
      </Router>
    </div>
  )
};

export default App
