import React, { useEffect, useState } from 'react';
import api from '../api';
import { Download, Calendar, Trash2, Eye } from 'lucide-react';
import * as XLSX from 'xlsx';

const Timetables = () => {
  const [timetables, setTimetables] = useState([]);
  const [selectedTimetable, setSelectedTimetable] = useState(null);

  const fetchTimetables = async () => {
    try {
      const res = await api.get('/timetable');
      setTimetables(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTimetables();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/timetable/${id}`);
      if (selectedTimetable && selectedTimetable._id === id) {
        setSelectedTimetable(null);
      }
      fetchTimetables();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 Convert schedule → Excel-friendly
  const transformSchedule = (schedule) => {
    if (!schedule) return [];

    return Object.keys(schedule).map(day => {
      const row = { Day: day };

      Object.keys(schedule[day]).forEach(slot => {
        const val = schedule[day][slot];

        if (typeof val === 'object') {
          row[slot] = `${val.subject} (${val.faculty}, ${val.room})`;
        } else {
          row[slot] = val;
        }
      });

      return row;
    });
  };

  // 🔥 FIXED DOWNLOAD
  const handleDownload = (timetable) => {
    const data = transformSchedule(timetable.schedule);

    if (!data || data.length === 0) return;

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);

    XLSX.utils.book_append_sheet(wb, ws, "Timetable");

    XLSX.writeFile(
      wb,
      `timetable_${timetable.department}_sem${timetable.semester}.xlsx`
    );
  };

  // 🔥 Render cell properly
  const renderCell = (val) => {
    if (typeof val === 'object') {
      return (
        <div>
          <div style={{ fontWeight: 'bold' }}>{val.subject}</div>
          <div style={{ fontSize: '12px' }}>{val.faculty}</div>
          <div style={{ fontSize: '12px', color: '#10b981' }}>{val.room}</div>
        </div>
      );
    }
    return val || '-';
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', gap: '24px', height: 'calc(100vh - 100px)' }}>
      
      {/* SIDEBAR */}
      <div className="glass-panel" style={{ width: '350px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
        <div className="page-header" style={{ marginBottom: '20px' }}>
          <h2 className="page-title"><Calendar size={24} color="var(--primary-color)" /> Output Logs</h2>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {timetables.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No outputs generated yet.</p>
          ) : (
            timetables.map(t => (
              <div 
                key={t._id} 
                onClick={() => setSelectedTimetable(t)}
                style={{ 
                  padding: '16px', 
                  borderRadius: '12px', 
                  background: selectedTimetable?._id === t._id ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${selectedTimetable?._id === t._id ? 'var(--primary-color)' : 'transparent'}`,
                  marginBottom: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '16px', margin: 0, color: 'var(--text-main)' }}>{t.department} - Sem {t.semester}</h3>
                  <button className="icon-btn delete" onClick={(e) => { e.stopPropagation(); handleDelete(t._id); }}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '12px', margin: 0 }}>
                  Generated on {new Date(t.generatedAt).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* MAIN VIEW */}
      <div className="glass-panel" style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column' }}>
        {selectedTimetable ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '24px', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
                  {selectedTimetable.department} - Semester {selectedTimetable.semester} Schedule
                </h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '4px', fontSize: '0.9rem' }}>Table Viewer</p>
              </div>

              <button className="glass-button" onClick={() => handleDownload(selectedTimetable)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(16, 185, 129, 0.2)', borderColor: '#10b981', color: '#10b981' }}>
                <Download size={18}/> Export to Excel
              </button>
            </div>

            {/* 🔥 TABLE */}
            <div style={{ flex: 1, overflowY: 'auto', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '12px', padding: '16px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', color: 'var(--text-main)', fontSize: '14px' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '12px', borderBottom: '1px solid var(--glass-border)', textTransform: 'capitalize', color: 'var(--primary-color)' }}>Day</th>
                    {selectedTimetable.schedule &&
                      Object.keys(
                        Object.values(selectedTimetable.schedule)[0] || {}
                      ).map(slot => (
                        <th key={slot} style={{ padding: '12px', borderBottom: '1px solid var(--glass-border)', color: 'var(--primary-color)' }}>
                          {slot}
                        </th>
                      ))
                    }
                  </tr>
                </thead>

                <tbody>
                  {Object.keys(selectedTimetable.schedule || {}).map(day => (
                    <tr key={day} style={{ transition: 'background-color 0.2s' }} onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'} onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                      <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-main)', fontWeight: 'bold' }}>{day}</td>

                      {Object.values(selectedTimetable.schedule[day]).map((val, i) => (
                        <td key={i} style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          {renderCell(val)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
            <Eye size={48} style={{ opacity: 0.5, marginBottom: '16px' }} />
            <p style={{ fontSize: '1.2rem' }}>Select a generated timetable from the list to view its contents.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timetables;