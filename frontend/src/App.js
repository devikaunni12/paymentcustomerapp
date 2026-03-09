import React, { useState } from "react";
import CustomerList from "./components/customerlist";
import PaymentForm from "./components/paymentform";
import PaymentHistory from "./components/paymenthistory";

function App() {
  const [account, setAccount] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Payment Collection System</h1>

      <PaymentForm />

      <CustomerList onSelect={setAccount} />

      {account && <PaymentHistory account={account} />}
    </div>
  );
}

export default App;