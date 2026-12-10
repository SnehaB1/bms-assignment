import React from 'react';
import ReactDOM from 'react-dom';
// import {BrowserRouter} from "react-router-dom";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";

import BasicRoutes from "./routes";
import store from "./store/configureStore";
import './index.css';
// import App from './App';

const storeInfo = store();

const InitializeApp = () => {
    return (
      <Provider store={storeInfo.store}>
        <PersistGate loading={null} persistor={storeInfo.persistor}>
          <BasicRoutes />
        </PersistGate>
      </Provider>
    );
  };

ReactDOM.render(InitializeApp(), document.getElementById('root'));

