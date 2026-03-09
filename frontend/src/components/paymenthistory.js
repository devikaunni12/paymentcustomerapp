import React, { useEffect, useState } from "react";
import { getPaymentHistory } from "../api";

function PaymentHistory({ account }) {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    if (account) {
      getPaymentHistory(account).then((res) => {
        setPayments(res.data);
      });
    }
  }, [account]);

  return (
    <div>
      <h2>Payment History</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{p.payment_date}</td>
              <td>{p.payment_amount}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentHistory;