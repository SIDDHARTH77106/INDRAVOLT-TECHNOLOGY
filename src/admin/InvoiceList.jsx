// src/admin/InvoiceList.jsx

import React, { useState } from "react";

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      customer: "Ravi Verma",
      amount: 15000,
      date: "2025-07-05",
      status: "Paid",
    },
    {
      id: 2,
      customer: "Anjali Sharma",
      amount: 27000,
      date: "2025-07-04",
      status: "Pending",
    },
  ]);

  const handleDelete = (id) => {
    setInvoices(invoices.filter((inv) => inv.id !== id));
  };

  const handleDownload = (invoice) => {
    // TODO: PDF generation logic
    alert(`Download invoice for ${invoice.customer}`);
  };

  const handleAdd = () => {
    const newInvoice = {
      id: Date.now(),
      customer: "New Customer",
      amount: 0,
      date: new Date().toISOString().slice(0, 10),
      status: "Pending",
    };
    setInvoices([newInvoice, ...invoices]);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Invoice List</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          ➕ Add Invoice
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border border-gray-200 shadow-sm">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount (₹)</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t">
                <td className="p-3">{invoice.customer}</td>
                <td className="p-3">{invoice.amount}</td>
                <td className="p-3">{invoice.date}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      invoice.status === "Paid"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {invoice.status}
                  </span>
                </td>
                <td className="p-3 flex justify-center gap-3">
                  <button
                    onClick={() => handleDownload(invoice)}
                    className="text-blue-600 hover:underline"
                  >
                    📥 PDF
                  </button>
                  <button
                    onClick={() => handleDelete(invoice.id)}
                    className="text-red-600 hover:underline"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}

            {invoices.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  No invoices found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceList;
