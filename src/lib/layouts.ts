import type { layoutItem } from './types';
import { BarChart3, LineChart, PieChart, Gauge, Activity, TrendingUp } from 'lucide-react';
import { AVERAGE_NODE_METRICS } from '../data/network_data';

const performanceLayout: layoutItem[] = [
    { x: 0, y: 0, w: 3, h: 2, type: 'kpi', label: 'Avg Throughput', value: `${AVERAGE_NODE_METRICS.avgThroughput.toFixed(2)}`, trend: '+5.2%', color: 'blue' },
    { x: 3, y: 0, w: 3, h: 2, type: 'kpi', label: 'Avg Latency', value: `${AVERAGE_NODE_METRICS.avgLatency.toFixed(2)} ms`, trend: '-2.1%', color: 'blue' },
    { x: 6, y: 0, w: 3, h: 2, type: 'kpi', label: 'Call Drop Rate', value: `${AVERAGE_NODE_METRICS.avgCallDropRate.toFixed(2)} %`, trend: '-0.8%', color: 'blue' },
    { x: 9, y: 0, w: 3, h: 2, type: 'kpi', label: 'RRC Success', value: `${AVERAGE_NODE_METRICS.avgRRCSuccessRate.toFixed(2)} %`, trend: '+1.2%', color: 'blue' },
    
    { x: 0, y: 2, w: 6, h: 5, type: 'line', title: 'Throughput & Latency Trends', subtitle: 'Dual-axis time series', icon: LineChart, color: 'blue' },
    { x: 6, y: 2, w: 6, h: 5, type: 'bar', title: 'Call Drop Rate by Region', subtitle: 'Regional comparison', icon: BarChart3, color: 'green' },
    
    { x: 0, y: 7, w: 6, h: 5, type: 'heatmap', title: 'PRB Utilization Heatmap', subtitle: 'Site-wise utilization', icon: BarChart3, color: 'red' },
    { x: 6, y: 7, w: 6, h: 5, type: 'bar', title: 'Handover Success Rate', subtitle: 'By site type', icon: BarChart3, color: 'teal' },
    
    { x: 0, y: 12, w: 4, h: 4, type: 'gauge', title: 'RRC Connection Success', subtitle: 'Target: 95%', icon: Gauge, color: 'orange' },
    { x: 4, y: 12, w: 4, h: 4, type: 'bar', title: 'Connections by Hour', subtitle: 'Time-based analysis', icon: BarChart3, color: 'purple' },
    { x: 8, y: 12, w: 4, h: 4, type: 'pie', title: 'Network Elements', subtitle: 'Performance distribution', icon: PieChart, color: 'pink' }
  ];

  const alarmsLayout: layoutItem[] = [
    { x: 0, y: 0, w: 3, h: 2, type: 'kpi', label: 'Critical Alarms', value: '12', trend: '-3', color: 'red' },
    { x: 3, y: 0, w: 3, h: 2, type: 'kpi', label: 'Major Alarms', value: '45', trend: '+8', color: 'red' },
    { x: 6, y: 0, w: 3, h: 2, type: 'kpi', label: 'Avg Clear Time', value: '4.2 hrs', trend: '-0.5', color: 'red' },
    { x: 9, y: 0, w: 3, h: 2, type: 'kpi', label: 'Cleared Today', value: '128', trend: '+15', color: 'red' },
    
    { x: 0, y: 2, w: 6, h: 5, type: 'donut', title: 'Alarm Severity Distribution', subtitle: 'Critical, Major, Minor, Warning', icon: PieChart, color: 'purple' },
    { x: 6, y: 2, w: 6, h: 5, type: 'area', title: 'Alarm Timeline (7 Days)', subtitle: 'Stacked by severity', icon: Activity, color: 'indigo' },
    
    { x: 0, y: 7, w: 6, h: 5, type: 'bar', title: 'Top 10 Alarm Types', subtitle: 'Horizontal bar chart', icon: BarChart3, color: 'orange' },
    { x: 6, y: 7, w: 6, h: 5, type: 'bar', title: 'Alarms by Region', subtitle: 'Grouped by severity', icon: BarChart3, color: 'cyan' },
    
    { x: 0, y: 12, w: 4, h: 4, type: 'bar', title: 'Top Sites by Alarms', subtitle: 'Problematic locations', icon: BarChart3, color: 'red' },
    { x: 4, y: 12, w: 4, h: 4, type: 'pie', title: 'Alarm Status', subtitle: 'Active vs Cleared', icon: PieChart, color: 'green' },
    { x: 8, y: 12, w: 4, h: 4, type: 'line', title: 'MTTR Trend', subtitle: 'Mean time to repair', icon: LineChart, color: 'blue' }
  ];

  const inventoryLayout: layoutItem[] = [
    { x: 0, y: 0, w: 3, h: 2, type: 'kpi', label: 'Total Sites', value: '1,247', trend: '+12', color: 'green' },
    { x: 3, y: 0, w: 3, h: 2, type: 'kpi', label: 'Active Sites', value: '1,198', trend: '+8', color: 'green' },
    { x: 6, y: 0, w: 3, h: 2, type: 'kpi', label: 'Equipment Types', value: '8', trend: '0', color: 'green' },
    { x: 9, y: 0, w: 3, h: 2, type: 'kpi', label: 'Regions', value: '5', trend: '+1', color: 'green' },
    
    { x: 0, y: 2, w: 6, h: 5, type: 'treemap', title: 'Sites by Region & State', subtitle: 'Hierarchical view', icon: BarChart3, color: 'yellow' },
    { x: 6, y: 2, w: 6, h: 5, type: 'pie', title: 'Site Type Distribution', subtitle: 'Macro, Micro, Small Cell', icon: PieChart, color: 'purple' },
    
    { x: 0, y: 7, w: 6, h: 5, type: 'stacked-bar', title: 'Equipment Status by Type', subtitle: 'Active, Faulty, Maintenance', icon: BarChart3, color: 'teal' },
    { x: 6, y: 7, w: 6, h: 5, type: 'bar', title: 'Sites per State (Top 15)', subtitle: 'Horizontal bar sorted', icon: BarChart3, color: 'blue' },
    
    { x: 0, y: 12, w: 4, h: 4, type: 'donut', title: 'Site Status', subtitle: 'Active, Inactive, Maintenance', icon: PieChart, color: 'green' },
    { x: 4, y: 12, w: 4, h: 4, type: 'bar', title: 'Equipment by Region', subtitle: 'Regional comparison', icon: BarChart3, color: 'orange' },
    { x: 8, y: 12, w: 4, h: 4, type: 'gauge', title: 'Network Health', subtitle: 'Overall score', icon: Gauge, color: 'blue' }
  ];

  const customerLayout: layoutItem[] = [
    { x: 0, y: 0, w: 3, h: 2, type: 'kpi', label: 'Active Customers', value: '2.4M', trend: '+3.2%', color: 'yellow'},
    { x: 3, y: 0, w: 3, h: 2, type: 'kpi', label: 'Avg ARPU', value: '₹425', trend: '+5.1%', color: 'yellow'},
    { x: 6, y: 0, w: 3, h: 2, type: 'kpi', label: 'Churn Rate', value: '1.8%', trend: '-0.3%', color: 'yellow' },
    { x: 9, y: 0, w: 3, h: 2, type: 'kpi', label: 'NPS Score', value: '67', trend: '+4', color: 'yellow'},
    
    { x: 0, y: 2, w: 6, h: 5, type: 'gauge', title: 'Churn Rate Gauge', subtitle: 'Current vs target', icon: Gauge, color: 'red' },
    { x: 6, y: 2, w: 6, h: 5, type: 'bar', title: 'Churn by Region', subtitle: 'Regional comparison', icon: BarChart3, color: 'orange' },
    
    { x: 0, y: 7, w: 6, h: 5, type: 'scatter', title: 'ARPU vs Tenure', subtitle: 'Customer tier segmentation', icon: TrendingUp, color: 'teal'},
    { x: 6, y: 7, w: 6, h: 5, type: 'bar', title: 'Customer Tier Distribution', subtitle: 'Platinum, Gold, Silver, Bronze', icon: BarChart3, color: 'purple' },
    
    { x: 0, y: 12, w: 4, h: 4, type: 'bar', title: 'ARPU by Region', subtitle: 'Revenue analysis', icon: BarChart3, color: 'green'},
    { x: 4, y: 12, w: 4, h: 4, type: 'line', title: 'Data Usage Trends', subtitle: 'Monthly patterns', icon: LineChart, color: 'blue' },
    { x: 8, y: 12, w: 4, h: 4, type: 'pie', title: 'Plan Distribution', subtitle: 'Prepaid vs Postpaid', icon: PieChart, color: 'pink'}
  ];

 export const layouts: Record<string,layoutItem[]> = {
    performance: performanceLayout,
    alarms: alarmsLayout,
    inventory: inventoryLayout,
    customer: customerLayout
  };