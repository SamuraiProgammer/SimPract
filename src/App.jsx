import { useState, useEffect } from 'react'
import './App.css'

import { ConfigProvider } from 'antd';
import AppRouter from './routes/AppRouter';
import { Toaster } from "react-hot-toast";


const theme = {
  token: {
    //colorPrimary: '#0f766e',
    borderRadius: 8,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
};

function App() {

  return (
    <ConfigProvider theme={theme}>
      <Toaster
        position="top-center"
        reverseOrder={false}           // newest toasts appear on top
        gutter={8}                     // space between stacked toasts
        containerStyle={{}}           // optional extra styling
        toastOptions={{
          // You can set defaults for all toasts here
          duration: 4000,
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
        }}
      />
      <AppRouter />
    </ConfigProvider>
  )
}

export default App
