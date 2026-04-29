import React, { useState, useEffect, useCallback } from 'react';
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getVehicles,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getMechanics,
  createMechanic,
  updateMechanic,
  deleteMechanic
} from '../services/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('customers');
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(false);

  // Form states
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [customerForm, setCustomerForm] = useState({ name: '', email: '', phone: '', address: '' });

  // Edit states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editType, setEditType] = useState(''); // 'customer', 'vehicle', 'mechanic'

  const [showMechanicForm, setShowMechanicForm] = useState(false); // Added
  const [mechanicForm, setMechanicForm] = useState({ 
    name: '', email: '', phone: '', specialty: '', password: 'password123' 
  }); // Added password as it's a new account

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [customersRes, vehiclesRes, mechanicsRes] = await Promise.all([
        getCustomers(),
        getVehicles(),
        getMechanics()
      ]);
      setCustomers(customersRes.data);
      setVehicles(vehiclesRes.data);
      setMechanics(mechanicsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Edit handlers
  const handleEditClick = (item, type) => {
    setEditingItem(item);
    setEditForm({ ...item });
    setEditType(type);
    setShowEditModal(true);
  };

  const handleUpdateItem = async (e) => {
    e.preventDefault();
    try {
      if (editType === 'customer') {
        await updateCustomer(editingItem._id, editForm);
      } else if (editType === 'vehicle') {
        await updateVehicle(editingItem._id, editForm);
      } else if (editType === 'mechanic') {
        await updateMechanic(editingItem._id, editForm);
      }
      setShowEditModal(false);
      setEditingItem(null);
      setEditForm({});
      setEditType('');
      fetchData();
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  // HANDLERS
  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      await createCustomer(customerForm);
      setCustomerForm({ name: '', email: '', phone: '', address: '' });
      setShowCustomerForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating customer:', error);
    }
  };

  const handleAddMechanic = async (e) => {
    e.preventDefault();
    try {
      await createMechanic(mechanicForm);
      setMechanicForm({ name: '', email: '', phone: '', specialty: '', password: 'password123' });
      setShowMechanicForm(false);
      fetchData();
    } catch (error) {
      console.error('Error creating mechanic:', error);
    }
  };

  const handleDeleteMechanic = async (id) => {
    if (window.confirm('Remove this mechanic?')) {
      try {
        await deleteMechanic(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting mechanic:', error);
      }
    }
  };

  const handleDeleteCustomer = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await deleteCustomer(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting customer:', error);
      }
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

  return (
    <div className="bg-gray-50 min-h-screen p-5">
      <h1 className="text-3xl font-bold text-gray-900 mb-5">Admin Dashboard</h1>
      
      {/* TABS */}
      <div className="flex gap-2 mb-5 border-b-2 border-gray-200">
        <button className={`tab-button ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}>
          Customers ({customers.length})
        </button>
        <button className={`tab-button ${activeTab === 'vehicles' ? 'active' : ''}`} onClick={() => setActiveTab('vehicles')}>
          Vehicles ({vehicles.length})
        </button>
        <button className={`tab-button ${activeTab === 'mechanics' ? 'active' : ''}`} onClick={() => setActiveTab('mechanics')}>
          Mechanics ({mechanics.length})
        </button>
      </div>

      {loading && <p className="text-gray-600">Loading...</p>}

      {/* CUSTOMERS TAB content remains same as your original code... */}
      {activeTab === 'customers' && (
        <div className="animate-fadeIn">
            <div className="flex justify-between items-center mb-5">
                <h2 className="text-2xl font-bold text-gray-800">Customers</h2>
                <button className="btn-primary" onClick={() => setShowCustomerForm(!showCustomerForm)}>
                    + Add Customer
                </button>
            </div>
            {showCustomerForm && (
                <form className="card mb-5 flex flex-col gap-2" onSubmit={handleAddCustomer}>
                    <input type="text" placeholder="Name" value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} className="form-input" required />
                    <input type="email" placeholder="Email" value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} className="form-input" />
                    <input type="text" placeholder="Phone" value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} className="form-input" />
                    <input type="text" placeholder="Address" value={customerForm.address} onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })} className="form-input" />
                    <div className="form-actions">
                        <button type="submit" className="btn-success">Save</button>
                        <button type="button" className="btn-cancel" onClick={() => setShowCustomerForm(false)}>Cancel</button>
                    </div>
                </form>
            )}
            {/* Table here... (omitted for brevity, keep your original) */}
            <div className="table-container">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 border-b-2 border-gray-300">
                <tr>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Name</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Email</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Phone</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Address</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer._id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 text-gray-700 text-sm">{customer.name}</td>
                    <td className="p-4 text-gray-700 text-sm">{customer.email}</td>
                    <td className="p-4 text-gray-700 text-sm">{customer.phone}</td>
                    <td className="p-4 text-gray-700 text-sm">{customer.address}</td>
                    <td className="p-4">
                      <button 
                        className="btn-warning mr-2 px-3 py-1 text-xs" 
                        onClick={() => handleEditClick(customer, 'customer')}
                      >
                        Edit
                      </button>
                      <button className="btn-danger" onClick={() => handleDeleteCustomer(customer._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VEHICLES TAB content remains same as your original code... */}
      {activeTab === 'vehicles' && (
        <div className="animate-fadeIn">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">Vehicles</h2>
          <div className="table-container">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 border-b-2 border-gray-300">
                <tr>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Make</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Model</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Year</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">License Plate</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Customer</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((vehicle) => (
                  <tr key={vehicle._id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 text-gray-700 text-sm">{vehicle.make}</td>
                    <td className="p-4 text-gray-700 text-sm">{vehicle.model}</td>
                    <td className="p-4 text-gray-700 text-sm">{vehicle.year}</td>
                    <td className="p-4 text-gray-700 text-sm">{vehicle.licensePlate}</td>
                    <td className="p-4 text-gray-700 text-sm">{vehicle.customer?.name}</td>
                    <td className="p-4">
                      <button 
                        className="btn-warning mr-2 px-3 py-1 text-xs" 
                        onClick={() => handleEditClick(vehicle, 'vehicle')}
                      >
                        Edit
                      </button>
                      <button className="btn-danger" onClick={() => handleDeleteVehicle(vehicle._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MECHANICS TAB - Updated to add "Add Mechanic" */}
      {activeTab === 'mechanics' && (
        <div className="animate-fadeIn">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-bold text-gray-800">Mechanics</h2>
            <button className="btn-primary" onClick={() => setShowMechanicForm(!showMechanicForm)}>
              + Add Mechanic
            </button>
          </div>

          {showMechanicForm && (
            <form className="card mb-5 flex flex-col gap-2" onSubmit={handleAddMechanic}>
              <input
                type="text"
                placeholder="Mechanic Name"
                value={mechanicForm.name}
                onChange={(e) => setMechanicForm({ ...mechanicForm, name: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={mechanicForm.email}
                onChange={(e) => setMechanicForm({ ...mechanicForm, email: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={mechanicForm.phone}
                onChange={(e) => setMechanicForm({ ...mechanicForm, phone: e.target.value })}
                className="form-input"
              />
              <input
                type="text"
                placeholder="Specialty (e.g., Engines, Tires, Electrical)"
                value={mechanicForm.specialty}
                onChange={(e) => setMechanicForm({ ...mechanicForm, specialty: e.target.value })}
                className="form-input"
              />
               <input
                type="password"
                placeholder="Temporary Password"
                value={mechanicForm.password}
                onChange={(e) => setMechanicForm({ ...mechanicForm, password: e.target.value })}
                className="form-input"
                required
              />
              <div className="form-actions">
                <button type="submit" className="btn-success">Create Account</button>
                <button type="button" className="btn-cancel" onClick={() => setShowMechanicForm(false)}>Cancel</button>
              </div>
            </form>
          )}

          <div className="table-container">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 border-b-2 border-gray-300">
                <tr>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Name</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Email</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Phone</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Specialty</th>
                  <th className="p-4 text-left font-semibold text-gray-800 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mechanics.map((mechanic) => (
                  <tr key={mechanic._id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 text-gray-700 text-sm font-medium">{mechanic.name}</td>
                    <td className="p-4 text-gray-700 text-sm">{mechanic.email}</td>
                    <td className="p-4 text-gray-700 text-sm">{mechanic.phone}</td>
                    <td className="p-4 text-gray-700 text-sm">
                        <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">
                            {mechanic.specialty || 'General'}
                        </span>
                    </td>
                    <td className="p-4">
                      <button 
                        className="btn-warning mr-2 px-3 py-1 text-xs" 
                        onClick={() => handleEditClick(mechanic, 'mechanic')}
                      >
                        Edit
                      </button>
                      <button className="btn-danger" onClick={() => handleDeleteMechanic(mechanic._id)}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold mb-4 capitalize">
              Edit {editType}
            </h3>
            <form onSubmit={handleUpdateItem} className="flex flex-col gap-3">
              {editType === 'customer' && (
                <>
                  <input
                    type="text"
                    placeholder="Name"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    className="form-input"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={editForm.email || ''}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={editForm.phone || ''}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    value={editForm.address || ''}
                    onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                    className="form-input"
                  />
                </>
              )}
              {editType === 'vehicle' && (
                <>
                  <input
                    type="text"
                    placeholder="Make"
                    value={editForm.make || ''}
                    onChange={(e) => setEditForm({...editForm, make: e.target.value})}
                    className="form-input"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Model"
                    value={editForm.model || ''}
                    onChange={(e) => setEditForm({...editForm, model: e.target.value})}
                    className="form-input"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Year"
                    value={editForm.year || ''}
                    onChange={(e) => setEditForm({...editForm, year: e.target.value})}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="License Plate"
                    value={editForm.licensePlate || ''}
                    onChange={(e) => setEditForm({...editForm, licensePlate: e.target.value})}
                    className="form-input"
                    required
                  />
                </>
              )}
              {editType === 'mechanic' && (
                <>
                  <input
                    type="text"
                    placeholder="Name"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    className="form-input"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={editForm.email || ''}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={editForm.phone || ''}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="Specialty"
                    value={editForm.specialty || ''}
                    onChange={(e) => setEditForm({...editForm, specialty: e.target.value})}
                    className="form-input"
                  />
                </>
              )}
              <div className="flex gap-2 mt-4">
                <button type="submit" className="btn-success flex-1">Update</button>
                <button 
                  type="button" 
                  className="btn-cancel flex-1" 
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingItem(null);
                    setEditForm({});
                    setEditType('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
