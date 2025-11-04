import { useEffect, useState } from 'react';
import { BarChart3, Activity, Server, Users, AlertTriangle} from 'lucide-react';
import TabSelector from './components/TabSelector';
import type { pageInfo,colorKey } from './lib/types';
import { AVERAGE_NODE_METRICS } from './data/network_data';
import { layouts } from './lib/layouts';

const App = () => {
  useEffect(()=>console.log(AVERAGE_NODE_METRICS),[]);
  const [selectedPage, setSelectedPage] = useState('performance');

  const pages: Record<string, pageInfo> = {
    performance: {
      name: 'Network Performance',
      icon: Activity,
      color: '#6366f1', // indigo-500
      gradient: 'from-indigo-500 to-indigo-600'
    },
    alarms: {
      name: 'Alarm Management',
      icon: AlertTriangle,
      color: '#f97316', // orange-500
      gradient: 'from-orange-400 to-orange-500'
    },
    inventory: {
      name: 'Network Inventory',
      icon: Server,
      color: '#14b8a6', // teal-500
      gradient: 'from-teal-500 to-teal-600'
    },
    customer: {
      name: 'Customer Experience',
      icon: Users,
      color: '#8b5cf6', // violet-500
      gradient: 'from-violet-500 to-violet-600'
    }
  };

  const currentLayout = layouts[selectedPage];

  const colorMap: Record<colorKey, { icon: string; value: string; bg: string }> = {
    blue: { icon: 'text-blue-500', value: 'text-blue-900', bg: 'from-blue-100 to-blue-200 border-blue-300' },
    green: { icon: 'text-green-500', value: 'text-green-900', bg: 'from-green-100 to-green-200 border-green-300' },
    red: { icon: 'text-red-500', value: 'text-red-900', bg: 'from-red-100 to-red-200 border-red-300' },
    yellow: { icon: 'text-yellow-500', value: 'text-yellow-900', bg: 'from-yellow-100 to-yellow-200 border-yellow-300' },
    purple: { icon: 'text-purple-500', value: 'text-purple-900', bg: 'from-purple-100 to-purple-200 border-purple-300' },
    orange: { icon: 'text-orange-500', value: 'text-orange-900', bg: 'from-orange-100 to-orange-200 border-orange-300' },
    teal: { icon: 'text-teal-500', value: 'text-teal-900', bg: 'from-teal-100 to-teal-200 border-teal-300' },
    pink: { icon: 'text-pink-500', value: 'text-pink-900', bg: 'from-pink-100 to-pink-200 border-pink-300' },
    indigo: { icon: 'text-indigo-500', value: 'text-indigo-900', bg: 'from-indigo-100 to-indigo-200 border-indigo-300' },
    cyan: { icon: 'text-cyan-500', value: 'text-cyan-900', bg: 'from-cyan-100 to-cyan-200 border-cyan-300' }
  };

  return (
    <div className="min-h-svh w-svw bg-white/50 backdrop-blur-2xl">
      <div className="flex w-full min-h-screen">

        {/* Main Canvas Area */}
        <div className="flex-1 p-4 overflow-auto flex flex-col gap-4">
          
          {/* Page Selector Card */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-4">
            <TabSelector pages={pages} selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
          </div>

          {/* Canvas */}
          <div className="w-full flex-1 flex flex-col">
            <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-4 flex-1 flex flex-col">

              {/* Grid Canvas */}
              <div className="relative flex-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '16px', gridAutoRows: '50px' }}>
                {currentLayout.map((item, idx) => {
                  const ChartIcon = item.icon || BarChart3;
                  const iconColor = colorMap[item.color]?.icon || 'text-gray-400';
                  const valueColor = colorMap[item.color]?.value || 'text-gray-900';
                  const bgGradient = colorMap[item.color]?.bg || 'from-gray-100 to-gray-200 border-gray-300';

                  return (
                    <div
                      key={idx}
                      className={`bg-gradient-to-br ${bgGradient} border rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group relative flex flex-col`}
                      style={{
                        gridColumn: `span ${item.w}`,
                        gridRow: `span ${item.h}`
                      }}
                    >
                      {item.type === 'kpi' ? (
                        <div className={`h-full flex flex-col justify-between`}>
                          <div>
                            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">{item.label}</div>
                            <div className={`text-3xl font-bold ${valueColor} mt-1`}>{item.value}</div>
                          </div>
                          <div>
                            <div className={`text-sm font-medium ${item.trend?.startsWith('+') ? 'text-green-600' : item.trend?.startsWith('-') ? 'text-red-600' : 'text-gray-500'}`}>
                              {item.trend}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col min-h-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1 pr-2">
                              <div className="font-semibold text-gray-800 truncate" title={item.title}>{item.title}</div>
                              <div className="text-xs text-gray-500 truncate" title={item.subtitle}>{item.subtitle}</div>
                            </div>
                            <ChartIcon size={18} className={`${iconColor} shrink-0`} />
                          </div>
                          <div className="flex-1 flex items-center justify-center min-h-0">
                            <ChartIcon size={48} className={`${iconColor} opacity-20`} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;