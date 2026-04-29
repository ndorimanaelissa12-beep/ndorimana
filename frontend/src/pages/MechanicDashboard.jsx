import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  getServiceOrders,
  updateServiceOrder
} from '../services/api';

const MechanicDashboard = () => {
  const { user } = useAuth();
  const [serviceOrders, setServiceOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  const [editingOrder, setEditingOrder] = useState(null);
  const [editForm, setEditForm] = useState({
    status: '',
    description: '',
    partsCost: 0,
    laborCost: 0
  });

  useEffect(() => {
    fetchServiceOrders();
  }, []);

  const fetchServiceOrders = async () => {
    setLoading(true);
    try {
      const response = await getServiceOrders();
      // Show all orders (in real app, would filter by mechanic)
      setServiceOrders(response.data);
    } catch (error) {
      console.error('Error fetching service orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order._id);
    setEditForm({
      status: order.status,
      description: order.description,
      partsCost: order.partsCost,
      laborCost: order.laborCost
    });
  };

  const handleSaveOrder = async (orderId) => {
    try {
      await updateServiceOrder(orderId, editForm);
      setEditingOrder(null);
      fetchServiceOrders();
    } catch (error) {
      console.error('Error updating service order:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingOrder(null);
    setEditForm({
      status: '',
      description: '',
      partsCost: 0,
      laborCost: 0
    });
  };

  const filteredOrders = serviceOrders.filter(order => 
    filterStatus === 'all' || order.status === filterStatus
  );

  const stats = {
    pending: serviceOrders.filter(o => o.status === 'pending').length,
    inProgress: serviceOrders.filter(o => o.status === 'in progress').length,
    completed: serviceOrders.filter(o => o.status === 'completed').length
  };

  return (
    <div className="bg-gray-50 min-h-screen p-5">
      <h1 className="text-3xl font-bold text-gray-900">Mechanic Dashboard</h1>
      <p className="text-base text-gray-600 mb-6">Welcome, {user?.name} 👋</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="stat-card pending">
          <h3 className="text-3xl font-bold text-gray-800">{stats.pending}</h3>
          <p className="text-gray-600 font-semibold">Pending Jobs</p>
        </div>
        <div className="stat-card in-progress">
          <h3 className="text-3xl font-bold text-gray-800">{stats.inProgress}</h3>
          <p className="text-gray-600 font-semibold">In Progress</p>
        </div>
        <div className="stat-card completed">
          <h3 className="text-3xl font-bold text-gray-800">{stats.completed}</h3>
          <p className="text-gray-600 font-semibold">Completed</p>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">My Service Orders</h2>
        <div className="flex flex-wrap gap-2">
          <button
            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            All ({serviceOrders.length})
          </button>
          <button
            className={`filter-btn ${filterStatus === 'pending' ? 'active' : ''}`}
            onClick={() => setFilterStatus('pending')}
          >
            Pending ({stats.pending})
          </button>
          <button
            className={`filter-btn ${filterStatus === 'in progress' ? 'active' : ''}`}
            onClick={() => setFilterStatus('in progress')}
          >
            In Progress ({stats.inProgress})
          </button>
          <button
            className={`filter-btn ${filterStatus === 'completed' ? 'active' : ''}`}
            onClick={() => setFilterStatus('completed')}
          >
            Completed ({stats.completed})
          </button>
        </div>
      </div>

      {loading && <p className="text-gray-600">Loading...</p>}

      <div className="space-y-5">
        {filteredOrders.length === 0 ? (
          <p className="no-data">No service orders found</p>
        ) : (
          filteredOrders.map((order) => (
            <div key={order._id} className="card border-l-4 border-purple-600">
              {editingOrder === order._id ? (
                <div className="bg-gray-100 p-5 rounded">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">Edit Job</h3>
                  <div className="space-y-3">
                    <div className="form-group">
                      <label className="form-group label">Status</label>
                      <select
                        value={editForm.status}
                        onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                        className="form-input"
                      >
                        <option value="pending">Pending</option>
                        <option value="in progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-group label">Description</label>
                      <textarea
                        value={editForm.description}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-base font-family-inherit transition-all duration-300 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 resize-vertical"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="form-group">
                        <label className="form-group label">Parts Cost ($)</label>
                        <input
                          type="number"
                          value={editForm.partsCost}
                          onChange={(e) => setEditForm({ ...editForm, partsCost: parseFloat(e.target.value) })}
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-group label">Labor Cost ($)</label>
                        <input
                          type="number"
                          value={editForm.laborCost}
                          onChange={(e) => setEditForm({ ...editForm, laborCost: parseFloat(e.target.value) })}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button className="btn-success" onClick={() => handleSaveOrder(order._id)}>
                        Save
                      </button>
                      <button className="btn-cancel" onClick={handleCancelEdit}>
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-start mb-3 pb-3 border-b border-gray-200">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{order.vehicle?.make} {order.vehicle?.model}</h3>
                      <p className="text-sm text-gray-600">Customer: {order.customer?.name}</p>
                    </div>
                    <span className={`status status-${order.status}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-gray-600"><strong>License Plate:</strong> {order.vehicle?.licensePlate}</p>
                    <p className="text-sm text-gray-600"><strong>Description:</strong> {order.description}</p>
                    <p className="text-sm text-gray-600"><strong>Created:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>

                  <div className="bg-gray-100 p-3 rounded mb-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Parts Cost:</span>
                      <strong className="text-gray-800">${order.partsCost}</strong>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Labor Cost:</span>
                      <strong className="text-gray-800">${order.laborCost}</strong>
                    </div>
                    <div className="flex justify-between text-sm border-t border-gray-200 pt-1 mt-1">
                      <span className="text-gray-600">Total Cost:</span>
                      <strong className="text-base text-gray-800">${order.totalCost}</strong>
                    </div>
                  </div>

                  {order.services && order.services.length > 0 && (
                    <div className="bg-gray-100 p-3 rounded mb-3">
                      <h4 className="font-semibold text-gray-800 mb-2">Services</h4>
                      <ul className="space-y-1 text-sm">
                        {order.services.map((service, idx) => (
                          <li key={idx} className="text-gray-600 border-b border-gray-200 pb-1">
                            {service.title} x{service.quantity} - ${service.price}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <button className="btn-edit w-full" onClick={() => handleEditOrder(order)}>
                    Edit Job
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MechanicDashboard;
