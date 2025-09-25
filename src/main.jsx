import React from 'react';

import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import Rou from './rout.jsx';

createRoot(document.getElementById('root')).render(
 <BrowserRouter>
 
 <Rou />
 </BrowserRouter>

)
