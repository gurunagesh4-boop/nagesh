import React from 'react';
import { AnalysisResult, ThreatLevel, DetectedFeature } from '../types';
import { ShieldCheck, ShieldAlert, ShieldX, ArrowLeft, AlertOctagon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalysisViewProps {
  result: AnalysisResult;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result, onReset }) => {
  
  const getVerdictColor = (level: ThreatLevel) => {
    switch (level) {
      case ThreatLevel.SAFE: return 'text-cyber-success border-cyber-success bg-cyber-success/10';
      case ThreatLevel.SUSPICIOUS: return 'text-cyber-warning border-cyber-warning bg-cyber-warning/10';
      case ThreatLevel.MALICIOUS: return 'text-cyber-danger border-cyber-danger bg-cyber-danger/10';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getVerdictIcon = (level: ThreatLevel) => {
    switch (level) {
      case ThreatLevel.SAFE: return <ShieldCheck className="w-12 h-12" />;
      case ThreatLevel.SUSPICIOUS: return <ShieldAlert className="w-12 h-12" />;
      case ThreatLevel.MALICIOUS: return <ShieldX className="w-12 h-12" />;
      default: return <AlertOctagon className="w-12 h-12" />;
    }
  };

  const riskData = [
    { name: 'Risk', value: result.riskScore },
    { name: 'Safety', value: 100 - result.riskScore },
  ];
  
  const RISK_COLORS = [
    result.riskScore > 70 ? '#ef4444' : result.riskScore > 30 ? '#f59e0b' : '#10b981', 
    '#334155'
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <button 
        onClick={onReset}
        className="flex items-center gap-2 text-cyber-accent hover:text-white transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Scanner
      </button>

      {/* Header Verdict */}
      <div className={`rounded-2xl border-l-8 p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-cyber-800 ${getVerdictColor(result.verdict)}`}>
        <div className="flex items-center gap-6">
          <div className="p-4 rounded-full bg-cyber-900/50 backdrop-blur-sm">
             {getVerdictIcon(result.verdict)}
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-1">{result.verdict}</h2>
            <p className="opacity-90 max-w-xl">{result.summary}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-cyber-900/40 p-4 rounded-xl">
           <div className="text-right">
             <div className="text-sm uppercase tracking-wider opacity-70">Risk Score</div>
             <div className="text-4xl font-mono font-bold">{result.riskScore}/100</div>
           </div>
           <div className="w-16 h-16">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskData}
                    cx="50%"
                    cy="50%"
                    innerRadius={20}
                    outerRadius={30}
                    fill="#8884d8"
                    paddingAngle={0}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  >
                    {riskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={RISK_COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detected Threats */}
        <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
           <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
             <AlertOctagon className="w-5 h-5 text-cyber-danger" />
             Threat Analysis Details
           </h3>
           <div className="space-y-4">
             {result.detectedFeatures.map((feature, idx) => (
               <div key={idx} className="bg-cyber-900/50 rounded-lg p-4 border border-cyber-700 hover:border-cyber-600 transition-colors">
                 <div className="flex justify-between items-start mb-2">
                   <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        feature.severity === 'HIGH' ? 'bg-red-900/50 text-red-400' :
                        feature.severity === 'MEDIUM' ? 'bg-amber-900/50 text-amber-400' :
                        'bg-blue-900/50 text-blue-400'
                      }`}>
                        {feature.severity}
                      </span>
                      <span className="text-xs uppercase tracking-wide text-gray-500">{feature.type}</span>
                   </div>
                 </div>
                 <h4 className="font-mono text-sm text-gray-200 font-semibold mb-1">{feature.feature}</h4>
                 <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
               </div>
             ))}
             {result.detectedFeatures.length === 0 && (
               <div className="text-center py-10 text-gray-500">
                 No significant threats detected.
               </div>
             )}
           </div>
        </div>

        {/* Recommendations / Info */}
        <div className="space-y-6">
           <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
             <h3 className="text-xl font-bold text-white mb-4">AI Reasoning</h3>
             <p className="text-gray-300 leading-7">
               The model analyzed the provided manifest file using pattern recognition trained on known Android malware families. 
               {result.verdict === ThreatLevel.SAFE 
                 ? " The requested permissions align with typical functionality for this type of application." 
                 : " Anomalies were detected in the permission requests that deviate from standard safe application behaviors."}
             </p>
           </div>

           <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Mitigation Steps</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                {result.verdict === ThreatLevel.SAFE ? (
                  <>
                    <li>Monitor app behavior after installation.</li>
                    <li>Ensure download source is trusted (Google Play Store).</li>
                    <li>Keep device OS updated.</li>
                  </>
                ) : (
                  <>
                    <li className="text-red-300">Do not install this application.</li>
                    <li>If installed, uninstall immediately and run a full device scan.</li>
                    <li>Check for unusual data usage or battery drain.</li>
                    <li>Report the application source to administrators.</li>
                  </>
                )}
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
