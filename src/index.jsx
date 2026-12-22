import React from 'react';import {createRoot} from 'react-dom/client';import {Provider} from 'react-redux';import {BrowserRouter} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../public/css/style.css';
import {Toaster} from 'react-hot-toast';
import store from './store/store';import App from './App';
createRoot(document.getElementById('root')).render(<Provider store={store}><BrowserRouter><App/><Toaster position="top-right" toastOptions={{duration:4000,style:{background:"#fffffb",color:"#253c35",border:"1px solid #dce3d2",borderRadius:"14px",padding:"14px 18px"},success:{iconTheme:{primary:"#315b46",secondary:"#fff"}}}}/></BrowserRouter></Provider>);
