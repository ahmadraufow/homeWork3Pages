import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './pages/Layout';
import Jatoi from './pages/jatoi';
import  Redux from './pages/redux';
import Zustand from './pages/Zustand'
const App = () => {
   let router = createBrowserRouter([
    {
      path: "/",
      element: <Layout/>,
      children: [
        {
          path: "/jatoi",
          element: <Jatoi/>,
        },
        {
          path: "/Zustand",
          element: <Zustand/>,
        },
         {
          path: "/redux",
          element: <Redux/>,
        },
       
      ],
    },
  ]);
    return <RouterProvider router={router} />;

}

export default App
