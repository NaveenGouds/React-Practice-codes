import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import '../node_modules/bootstrap/dist/css/bootstrap.css';
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css';
import App from './App';
 import reportWebVitals from './reportWebVitals';
// import { JsonTypiPgntn } from './ApiPagination/jsontypicode';
// import CntryDrpdown from './ApiHandling/dropdownid';
// import { GetDataById } from './ApiHandling/clickingIDgetData';
import Dependency from './UseEffect/dependency1';
import ContextApp from './ContextAPI/ContextApp';
// import { MainIndex } from './PROJECT VIDEO-LIBRARY/MainIndex';
// import { PracticeCrud } from './TODO-LIST/TODO';
// import TaskCompany from './components/TaskCompany';
// import { FormValidation } from './FormValidation/FormValidation';
// import AxiosPost from './axiospost/AxiosPost';




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  < ContextApp/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
