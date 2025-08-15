import React from 'react';
import TelaLED from './pages/TelaLED';
import Principal from './pages/Principal';
function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/telaLed" element={<Principal />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
