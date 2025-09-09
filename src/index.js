import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
//import Parent1 from './New/Parent1';
//import Parent2 from './New/Parent2';
//import State from './usestate/state';
// import Statee from './Useref/Statee';
import Static from './input/Static';
// import Use from './Useref/Use';
// import Get from './axios/Get';
// import Rem from './axios/Rem';

//import Class_Component from './Class_Component/Class_Component';
//import Ticketcounter from './States/Ticketcounter';
//import Unorderedlist from './List/Unorderedlist';
//import Orderedlist from './List/Orderedlist';
//import MaterialUI from './MaterialUI/MaterialUI';












const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <Rem/> */}
  <Static/>
  
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
