import React, { useState, useEffect } from 'react';
import './App.css';
import StockList from './components/StockList';
import StockForm from './components/StockForm';
import { getStocks, createStock, updateStock, deleteStock } from './services/stockService';

function App() {
  const [stocks, setStocks] = useState([]);
  const [editingStock, setEditingStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStocks();
  }, []);

  const loadStocks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getStocks();
      setStocks(data);
    } catch (err) {
      setError('Failed to load stocks. Please make sure the API is running.');
      console.error('Error loading stocks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateStock = async (stockData) => {
    try {
      const newStock = await createStock(stockData);
      setStocks([...stocks, newStock]);
      setEditingStock(null);
    } catch (err) {
      setError('Failed to create stock.');
      console.error('Error creating stock:', err);
    }
  };

  const handleUpdateStock = async (id, stockData) => {
    try {
      await updateStock(id, stockData);
      setStocks(stocks.map(stock => stock.id === id ? { ...stockData, id } : stock));
      setEditingStock(null);
    } catch (err) {
      setError('Failed to update stock.');
      console.error('Error updating stock:', err);
    }
  };

  const handleDeleteStock = async (id) => {
    if (window.confirm('Are you sure you want to delete this stock?')) {
      try {
        await deleteStock(id);
        setStocks(stocks.filter(stock => stock.id !== id));
      } catch (err) {
        setError('Failed to delete stock.');
        console.error('Error deleting stock:', err);
      }
    }
  };

  const handleEditStock = (stock) => {
    setEditingStock(stock);
  };

  const handleCancelEdit = () => {
    setEditingStock(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Stock Database</h1>
        <p>Manage your stock portfolio</p>
      </header>
      
      <main className="App-main">
        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        <div className="content-container">
          <div className="form-section">
            <h2>{editingStock ? 'Edit Stock' : 'Add New Stock'}</h2>
            <StockForm
              stock={editingStock}
              onSubmit={editingStock ? 
                (data) => handleUpdateStock(editingStock.id, data) : 
                handleCreateStock
              }
              onCancel={editingStock ? handleCancelEdit : null}
            />
          </div>

          <div className="list-section">
            <h2>Stock List</h2>
            {loading ? (
              <div className="loading">Loading stocks...</div>
            ) : (
              <StockList
                stocks={stocks}
                onEdit={handleEditStock}
                onDelete={handleDeleteStock}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

