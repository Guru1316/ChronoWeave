import React, { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Trash2 } from 'lucide-react';

const DataInput = () => {
  const [activeTab, setActiveTab] = useState('faculty');
  const [data, setData] = useState({ faculty: [], subjects: [], rooms: [] });

  const fetchData = async () => {
    try {
      const [fac, sub, rm] = await Promise.all([
        api.get('/faculty'),
        api.get('/subjects'),
        api.get('/rooms')
      ]);
      setData({ faculty: fac.data, subjects: sub.data, rooms: rm.data });
    } catch (err) {
      console.error('Error fetching data', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (type, id) => {
    try {
      await api.delete(`/${type}/${id}`);
      fetchData();
    } catch (err) {
      console.error('Error deleting', err);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Data Center</h1>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <button 
          className={`glass-button ${activeTab === 'faculty' ? 'bg-primary' : ''}`}
          onClick={() => setActiveTab('faculty')}
          style={activeTab !== 'faculty' ? { background: 'var(--bg-panel)' } : {}}
        >
          Faculty
        </button>
        <button 
          className={`glass-button ${activeTab === 'subjects' ? 'bg-primary' : ''}`}
          onClick={() => setActiveTab('subjects')}
          style={activeTab !== 'subjects' ? { background: 'var(--bg-panel)' } : {}}
        >
          Subjects
        </button>
        <button 
          className={`glass-button ${activeTab === 'rooms' ? 'bg-primary' : ''}`}
          onClick={() => setActiveTab('rooms')}
          style={activeTab !== 'rooms' ? { background: 'var(--bg-panel)' } : {}}
        >
          Rooms
        </button>
      </div>

      <div style={{ display: 'flex', gap: '24px' }}>
        <div className="glass-panel" style={{ flex: '1', padding: '24px' }}>
          <h2 style={{ marginBottom: '20px' }}>Add New {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
          {activeTab === 'faculty' && <FacultyForm onAdd={fetchData} />}
          {activeTab === 'subjects' && <SubjectForm onAdd={fetchData} />}
          {activeTab === 'rooms' && <RoomForm onAdd={fetchData} />}
        </div>

        <div className="glass-panel" style={{ flex: '2', padding: '24px', overflowY: 'auto', maxHeight: '600px' }}>
          <h2 style={{ marginBottom: '20px' }}>Current Entries</h2>
          <table className="data-table">
            <thead>
              {activeTab === 'faculty' && (
                <tr>
                  <th>Name</th>
                  <th>Subjects</th>
                  <th>Max Classes</th>
                  <th>Actions</th>
                </tr>
              )}
              {activeTab === 'subjects' && (
                <tr>
                  <th>Name</th>
                  <th>Dept</th>
                  <th>Classes/Wk</th>
                  <th>Type</th>
                  <th>Actions</th>
                </tr>
              )}
              {activeTab === 'rooms' && (
                <tr>
                  <th>Name</th>
                  <th>Capacity</th>
                  <th>Type</th>
                  <th>Actions</th>
                </tr>
              )}
            </thead>
            <tbody>
              {data[activeTab].map(item => (
                <tr key={item._id}>
                  {activeTab === 'faculty' && (
                    <>
                      <td>{item.name}</td>
                      <td>{item.subjects?.join(', ')}</td>
                      <td>{item.maxClassesPerDay}</td>
                    </>
                  )}
                  {activeTab === 'subjects' && (
                    <>
                      <td>{item.name}</td>
                      <td>{item.department}</td>
                      <td>{item.classesPerWeek}</td>
                      <td>{item.isLab ? 'Lab' : 'Theory'}</td>
                    </>
                  )}
                  {activeTab === 'rooms' && (
                    <>
                      <td>{item.name}</td>
                      <td>{item.capacity}</td>
                      <td>{item.type}</td>
                    </>
                  )}
                  <td>
                    <div className="action-bar">
                      <button className="icon-btn delete" onClick={() => handleDelete(activeTab, item._id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {data[activeTab].length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '20px' }}>No records found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

const FacultyForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({ name: '', subjects: '', maxClassesPerDay: '', avgLeavesPerMonth: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, subjects: formData.subjects.split(',').map(s => s.trim()) };
      await api.post('/faculty', payload);
      onAdd();
      setFormData({ name: '', subjects: '', maxClassesPerDay: '', avgLeavesPerMonth: '' });
    } catch (err) { console.error(err); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input className="glass-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
      </div>
      <div className="form-group">
        <label>Subjects (comma separated)</label>
        <input className="glass-input" value={formData.subjects} onChange={e => setFormData({...formData, subjects: e.target.value})} />
      </div>
      <div className="form-group">
        <label>Max Classes Per Day</label>
        <input className="glass-input" type="number" value={formData.maxClassesPerDay} onChange={e => setFormData({...formData, maxClassesPerDay: e.target.value})} />
      </div>
      <div className="form-group">
        <label>Avg Leaves Per Month</label>
        <input className="glass-input" type="number" value={formData.avgLeavesPerMonth} onChange={e => setFormData({...formData, avgLeavesPerMonth: e.target.value})} />
      </div>
      <button className="glass-button w-100" style={{ width: '100%' }} type="submit"><Plus size={18} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Add Faculty</button>
    </form>
  );
};

const SubjectForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({ name: '', classesPerWeek: '', department: '', isLab: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/subjects', formData);
      onAdd();
      setFormData({ name: '', classesPerWeek: '', department: '', isLab: false });
    } catch (err) { console.error(err); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Subject Name</label>
        <input className="glass-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
      </div>
      <div className="form-group">
        <label>Classes Per Week</label>
        <input className="glass-input" type="number" value={formData.classesPerWeek} onChange={e => setFormData({...formData, classesPerWeek: e.target.value})} />
      </div>
      <div className="form-group">
        <label>Department</label>
        <input className="glass-input" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} />
      </div>
      <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input type="checkbox" checked={formData.isLab} onChange={e => setFormData({...formData, isLab: e.target.checked})} />
        <label style={{ marginBottom: 0 }}>Is it a Lab?</label>
      </div>
      <button className="glass-button w-100" style={{ width: '100%', marginTop: '16px' }} type="submit"><Plus size={18} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Add Subject</button>
    </form>
  );
};

const RoomForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({ name: '', capacity: '', type: 'classroom' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/rooms', formData);
      onAdd();
      setFormData({ name: '', capacity: '', type: 'classroom' });
    } catch (err) { console.error(err); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Room Name</label>
        <input className="glass-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
      </div>
      <div className="form-group">
        <label>Capacity</label>
        <input className="glass-input" type="number" value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} />
      </div>
      <div className="form-group">
        <label>Type</label>
        <select className="glass-input" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
          <option value="classroom" style={{color: '#000'}}>Classroom</option>
          <option value="lab" style={{color: '#000'}}>Lab</option>
        </select>
      </div>
      <button className="glass-button w-100" style={{ width: '100%' }} type="submit"><Plus size={18} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Add Room</button>
    </form>
  );
};

export default DataInput;
