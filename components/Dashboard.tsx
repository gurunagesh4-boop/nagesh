import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { ShieldCheck, ShieldAlert, Activity, Search } from 'lucide-react';

const data = [
  { name: 'Mon', threats: 12, benign: 45 },
  { name: 'Tue', threats: 19, benign: 50 },
  { name: 'Wed', threats: 8, benign: 62 },
  { name: 'Thu', threats: 24, benign: 40 },
  { name: 'Fri', threats: 15, benign: 55 },
  { name: 'Sat', threats: 32, benign: 30 },
  { name: 'Sun', threats: 28, benign: 48 },
];

const typeData = [
  { name: 'Spyware', value: 400 },
  { name: 'Ransomware', value: 300 },
  { name: 'Adware', value: 300 },
  { name: 'Trojan', value: 200 },
];

const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon, colorClass }) => (
  <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6 flex items-start space-x-4">
    <div className={`p-3 rounded-lg ${colorClass} bg-opacity-20`}>
      {icon}
    </div>
    <div>
      <h3 className="text-cyber-700 dark:text-gray-400 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Threats Detected" 
          value="1,284" 
          subtitle="+12% from last week"
          icon={<ShieldAlert className="w-6 h-6 text-cyber-danger" />}
          colorClass="bg-cyber-danger"
        />
        <StatCard 
          title="Safe Applications" 
          value="8,542" 
          subtitle="98.2% clearance rate"
          icon={<ShieldCheck className="w-6 h-6 text-cyber-success" />}
          colorClass="bg-cyber-success"
        />
        <StatCard 
          title="Active Scans" 
          value="24" 
          subtitle="Processing in real-time"
          icon={<Activity className="w-6 h-6 text-cyber-accent" />}
          colorClass="bg-cyber-accent"
        />
        <StatCard 
          title="Zero-Day Patterns" 
          value="14" 
          subtitle="New signatures identified"
          icon={<Search className="w-6 h-6 text-cyber-warning" />}
          colorClass="bg-cyber-warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-cyber-800 border border-cyber-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Threat Detection Activity</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBenign" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} 
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Area type="monotone" dataKey="threats" stroke="#ef4444" fillOpacity={1} fill="url(#colorThreats)" />
                <Area type="monotone" dataKey="benign" stroke="#10b981" fillOpacity={1} fill="url(#colorBenign)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Malware Distribution</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#94a3b8" hide />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
                <Tooltip 
                   cursor={{fill: '#334155', opacity: 0.2}}
                   contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} 
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
