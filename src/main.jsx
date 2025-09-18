import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import {BrowserRouter} from 'react-router-dom'
import SearchContextShare from './context/SearchContextShare.jsx';






createRoot(document.getElementById('root')).render(
  <StrictMode>
<BrowserRouter>
<GoogleOAuthProvider clientId="483605436985-mbqo9c9vfjqneohvmq087gqj6sq0fn5n.apps.googleusercontent.com"> 
  
<SearchContextShare>
 <App />
</SearchContextShare>
  

  

   </GoogleOAuthProvider>;

  </BrowserRouter>


  
  </StrictMode>,
)
