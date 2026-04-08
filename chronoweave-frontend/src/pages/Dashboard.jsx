import React, { useEffect, useState } from 'react';
import api from '../api';
import { Users, BookOpen, MapPin, Activity } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
  const [stats, setStats] = useState({
    faculties: 0,
    subjects: 0,
    rooms: 0,
    timetables: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [facRes, subRes, roomRes, timeRes] = await Promise.all([
          api.get('/faculty'),
          api.get('/subjects'),
          api.get('/rooms'),
          api.get('/timetable')
        ]);
        
        setStats({
          faculties: facRes.data.length,
          subjects: subRes.data.length,
          rooms: roomRes.data.length,
          timetables: timeRes.data.length
        });
        setLoading(false);
      } catch (err) {
        console.error('Error fetching dashboard stats', err);
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const barData = {
    labels: ['Faculties', 'Subjects', 'Rooms', 'Timetables'],
    datasets: [
      {
        label: 'Database Counts',
        data: [stats.faculties, stats.subjects, stats.rooms, stats.timetables],
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderColor: 'rgb(99, 102, 241)',
        borderWidth: 1,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Overview Analytics', color: '#fff' },
    },
    scales: {
      y: { ticks: { color: '#94a3b8' } },
      x: { ticks: { color: '#94a3b8' } }
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title"><Activity size={28} color="var(--primary-color)"/> System Dashboard</h1>
      </div>

      <div className="grid-cards" style={{ marginBottom: '32px' }}>
        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{color: '#a855f7', background: 'rgba(168, 85, 247, 0.15)'}}>
            <Users size={28} />
          </div>
          <div className="stat-info">
            <h3>Total Faculty</h3>
            <p>{loading ? '...' : stats.faculties}</p>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{color: '#3b82f6', background: 'rgba(59, 130, 246, 0.15)'}}>
            <BookOpen size={28} />
          </div>
          <div className="stat-info">
            <h3>Total Subjects</h3>
            <p>{loading ? '...' : stats.subjects}</p>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{color: '#10b981', background: 'rgba(16, 185, 129, 0.15)'}}>
            <MapPin size={28} />
          </div>
          <div className="stat-info">
            <h3>Total Rooms</h3>
            <p>{loading ? '...' : stats.rooms}</p>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <Bar data={barData} options={barOptions} height={80} />
      </div>
    </div>
  );
};

export default Dashboard;
