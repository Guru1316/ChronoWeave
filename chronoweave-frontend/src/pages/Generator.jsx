import React, { useState } from 'react';
import api from '../api';
import { Wand2, Loader2, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Generator = () => {
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    try {
      await api.post('/timetable/generate', { department, semester: parseInt(semester) });
      setIsGenerating(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/timetables');
      }, 2000);
    } catch (err) {
      console.error(err);
      setIsGenerating(false);
      alert('Error generating timetable. Please ensure backend AI is running.');
    }
  };

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: '48px', maxWidth: '500px', width: '100%', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        
        {isGenerating && (
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.9)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
            <Loader2 size={64} color="var(--primary-color)" className="animate-spin" style={{ animation: 'spin 2s linear infinite' }} />
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            <h2 style={{ marginTop: '24px', color: 'var(--text-main)', fontWeight: '500' }}>AI Matrix processing...</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Calculating optimal slots based on conditions</p>
          </div>
        )}

        {isSuccess && (
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(16, 185, 129, 0.9)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
            <CheckCircle size={64} color="#fff" />
            <h2 style={{ marginTop: '24px', color: '#fff', fontWeight: '500' }}>Generation Complete!</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '8px' }}>Redirecting to Timetables...</p>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Wand2 size={40} color="var(--primary-color)" />
          </div>
        </div>

        <h1 style={{ marginBottom: '8px' }}>Timetable Generator</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Initialize the AI engine to generate optimized schedules for your department.</p>

        <form onSubmit={handleGenerate}>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label>Department Name</label>
            <input 
              className="glass-input" 
              placeholder="e.g., Computer Science"
              value={department}
              onChange={e => setDepartment(e.target.value)}
              required 
            />
          </div>
          <div className="form-group" style={{ textAlign: 'left', marginBottom: '32px' }}>
            <label>Semester</label>
            <input 
              className="glass-input" 
              type="number"
              placeholder="e.g., 5"
              value={semester}
              onChange={e => setSemester(e.target.value)}
              required 
            />
          </div>

          <button className="glass-button" style={{ width: '100%', fontSize: '18px', padding: '16px' }} type="submit">
            Initialize AI Sequence
          </button>
        </form>
      </div>
    </div>
  );
};

export default Generator;
