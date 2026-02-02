import React from 'react';
import './StockList.css';

function StockList({ stocks, onEdit, onDelete }) {
  if (stocks.length === 0) {
    return (
      <div className="empty-state">
        <p>No stocks found. Add your first stock to get started!</p>
      </div>
    );
  }

  return (
    <div className="stock-list">
      <table>
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Company Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total Value</th>
            <th>Last Updated</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock) => (
            <tr key={stock.id}>
              <td className="symbol">{stock.symbol}</td>
              <td>{stock.companyName}</td>
              <td className="price">${stock.price.toFixed(2)}</td>
              <td>{stock.quantity}</td>
              <td className="total-value">
                ${(stock.price * stock.quantity).toFixed(2)}
              </td>
              <td className="date">
                {new Date(stock.lastUpdated).toLocaleDateString()}
              </td>
              <td className="actions">
                <button
                  className="btn-edit"
                  onClick={() => onEdit(stock)}
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  className="btn-delete"
                  onClick={() => onDelete(stock.id)}
                  title="Delete"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StockList;

