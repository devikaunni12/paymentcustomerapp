import React, { useState } from "react";
import { makePayment } from "../api";

function PaymentForm() {
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");

  const submitPayment = async () => {
    await makePayment({
      account_number: account,
      payment_amount: amount,
    });

    alert("Payment Submitted");
  };

  return (
    <div>
      <h2>Make Payment</h2>

      <input
        placeholder="Account Number"
        value={account}
        onChange={(e) => setAccount(e.target.value)}
      />

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={submitPayment}>Submit</button>
    </div>
  );
}

export default PaymentForm;