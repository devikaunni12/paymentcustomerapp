import React, { useEffect, useState } from "react";
import { getCustomers } from "../api";
import "../styles/customerlist.css";
function CustomerList({ onSelect }) {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    getCustomers().then((res) => {
      setCustomers(res.data);
    });
  }, []);

  return (
      <div className="container">
      <h2>Customers Details</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Account Number</th>
            <th>Issue Date</th>
            <th>Interest Rate</th>
            <th>Tenure</th>
            <th>EMI Due</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.account_number}>
              <td>{c.account_number}</td>
              <td>{c.issuedate}</td>
              <td>{c.interestrate}</td>
              <td>{c.tenure}</td>
              <td>{c.emi_due}</td>
              <td>
                <button onClick={() => onSelect(c.account_number)}>
                  View Payments
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default CustomerList;