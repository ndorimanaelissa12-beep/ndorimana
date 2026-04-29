import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  getVehicles,
  createVehicle,
  deleteVehicle,
  getServiceOrders,
  createPayment,
  getPayments
} from '../services/api';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('vehicles');
  const [vehicles, setVehicles] = useState([]);
  const [serviceOrders, setServiceOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [vehicleForm, setVehicleForm] = useState({
    customer: user?.id,
    make: '',
    model: '',
    year: new Date().getFullYear(),
    licensePlate: ''
  });

  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    serviceOrder: '',
    amount: '',
    method: 'cash'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [vehiclesRes, ordersRes, paymentsRes] = await Promise.all([
        getVehicles(),
        getServiceOrders(),
        getPayments()
      ]);
      
      // Filter to customer's data only
      const customerVehicles = vehiclesRes.data.filter(v => v.customer?._id === user?.id);
      setVehicles(customerVehicles);
      
      const customerOrders = ordersRes.data.filter(o => o.customer?._id === user?.id);
      setServiceOrders(customerOrders);
      
      setPayments(paymentsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      await createVehicle(vehicleForm);
      setVehicleForm({
        customer: user?.id,
        make: '',
        model: '',
        year: new Date().getFullYear(),
        licensePlate: ''
      });
      setShowVehicleForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating vehicle:', error);
    }
  };

  const handleDeleteVehicle = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await deleteVehicle(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting vehicle:', error);
      }
    }
  };

  const handleMakePayment = async (e) => {
    e.preventDefault();
    try {
      await createPayment({
        serviceOrder: paymentForm.serviceOrder,
        amount: parseFloat(paymentForm.amount),
        method: paymentForm.method,
        status: 'paid'
      });
      setPaymentForm({ serviceOrder: '', amount: '', method: 'cash' });
      setShowPaymentForm(false);
      setSelectedOrder(null);
      fetchData();
    } catch (error) {
      console.error('Error making payment:', error);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-5">
      <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
      <p className="text-base text-gray-600 mb-5">Welcome, {user?.name} 👋</p>

      <div className="flex gap-2 mb-5 border-b-2 border-gray-200">
        <button
          className={`tab-button ${activeTab === 'vehicles' ? 'active' : ''}`}
          onClick={() => setActiveTab('vehicles')}
        >
          My Vehicles ({vehicles.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Service Orders ({serviceOrders.length})
        </button>
        <button
          className={`tab-button ${activeTab === 'payments' ? 'active' : ''}`}
          onClick={() => setActiveTab('payments')}
        >
          Payments ({payments.length})
        </button>
      </div>

      {loading && <p className="text-gray-600">Loading...</p>}

      {activeTab === 'vehicles' && (
        <div className="animate-fadeIn">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-bold text-gray-800">My Vehicles</h2>
            <button className="btn-primary" onClick={() => setShowVehicleForm(!showVehicleForm)}>
              + Add Vehicle
            </button>
          </div>

          {showVehicleForm && (
            <form className="card mb-5 flex flex-col gap-2" onSubmit={handleAddVehicle}>
              <input
                type="text"
                placeholder="Make (e.g., Toyota)"
                value={vehicleForm.make}
                onChange={(e) => setVehicleForm({ ...vehicleForm, make: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="text"
                placeholder="Model (e.g., Camry)"
                value={vehicleForm.model}
                onChange={(e) => setVehicleForm({ ...vehicleForm, model: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="number"
                placeholder="Year"
                value={vehicleForm.year}
                onChange={(e) => setVehicleForm({ ...vehicleForm, year: parseInt(e.target.value) })}
                className="form-input"
              />
              <input
                type="text"
                placeholder="License Plate"
                value={vehicleForm.licensePlate}
                onChange={(e) => setVehicleForm({ ...vehicleForm, licensePlate: e.target.value })}
                className="form-input"
              />
              <div className="form-actions">
                <button type="submit" className="btn-success">Add Vehicle</button>
                <button type="button" className="btn-cancel" onClick={() => setShowVehicleForm(false)}>Cancel</button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {vehicles.length === 0 ? (
              <p className="no-data col-span-full">No vehicles added yet</p>
            ) : (
              vehicles.map((vehicle) => (
                <div key={vehicle._id} className="card-hover">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{vehicle.make} {vehicle.model}</h3>
                  <p className="text-sm text-gray-600 mb-1"><strong>Year:</strong> {vehicle.year}</p>
                  <p className="text-sm text-gray-600 mb-1"><strong>License Plate:</strong> {vehicle.licensePlate}</p>
                  <p className="text-sm text-gray-600 mb-3"><strong>Mileage:</strong> {vehicle.mileage || 'N/A'}</p>
                  <button className="btn-danger w-full" onClick={() => handleDeleteVehicle(vehicle._id)}>
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="animate-fadeIn">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">My Service Orders</h2>
          <div className="space-y-4">
            {serviceOrders.length === 0 ? (
              <p className="no-data">No service orders yet</p>
            ) : (
              serviceOrders.map((order) => (
                <div key={order._id} className="card border-l-4 border-purple-500">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{order.vehicle?.make} {order.vehicle?.model}</h3>
                      <p className="text-sm text-gray-600">Customer: {order.customer?.name}</p>
                    </div>
                    <span className={`status status-${order.status}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1"><strong>Description:</strong> {order.description}</p>
                  <p className="text-sm text-gray-600 mb-1"><strong>Total Cost:</strong> ${order.totalCost}</p>
                  <p className="text-sm text-gray-600 mb-3"><strong>Mechanic:</strong> {order.mechanic?.name || 'Not assigned'}</p>
                  {order.status === 'completed' && (
                    <button className="btn-success" onClick={() => {
                      setSelectedOrder(order);
                      setPaymentForm({ ...paymentForm, serviceOrder: order._id, amount: order.totalCost });
                      setShowPaymentForm(true);
                    }}>
                      Make Payment
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'payments' && (
        <div className="animate-fadeIn">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">Payment History</h2>
          <div className="table-container">
            {payments.length === 0 ? (
              <p className="no-data">No payments yet</p>
            ) : (
              <table className="w-full border-collapse">
                <thead className="bg-gray-100 border-b-2 border-gray-300">
                  <tr>
                    <th className="p-4 text-left font-semibold text-gray-800 text-sm">Date</th>
                    <th className="p-4 text-left font-semibold text-gray-800 text-sm">Amount</th>
                    <th className="p-4 text-left font-semibold text-gray-800 text-sm">Method</th>
                    <th className="p-4 text-left font-semibold text-gray-800 text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment._id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="p-4 text-gray-700 text-sm">{new Date(payment.paidAt).toLocaleDateString()}</td>
                      <td className="p-4 text-gray-700 text-sm">${payment.amount}</td>
                      <td className="p-4 text-gray-700 text-sm">{payment.method}</td>
                      <td className="p-4"><span className={`status status-${payment.status}`}>{payment.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {showPaymentForm && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowPaymentForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-5">Make Payment</h3>
            <form onSubmit={handleMakePayment} className="space-y-3">
              <input
                type="number"
                placeholder="Amount"
                value={paymentForm.amount}
                onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                className="form-input"
                required
              />
              <select
                value={paymentForm.method}
                onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                className="form-input"
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="transfer">Transfer</option>
              </select>
              <div className="form-actions">
                <button type="submit" className="btn-success">Pay</button>
                <button type="button" className="btn-cancel" onClick={() => setShowPaymentForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
