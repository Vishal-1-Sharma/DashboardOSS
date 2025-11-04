export type colorKey = 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'orange' | 'teal' | 'pink' | 'indigo' | 'cyan';
export type pageInfo = {
  name: string;
  icon: React.ComponentType<any>;
  color: string;
  gradient: string;
};
export type layoutItem = {
  x: number;
  y: number;
  w: number;
  h: number;
  type: string;
  label?: string;
  value?: string;
  trend?: string;
  title?: string;
  subtitle?: string;
  icon?: React.ComponentType<any>;
  color: colorKey; // <-- FIX 1: Made color required
};

// Network_Element: "eNodeB_475",
//     Site_ID: "Site_42",
//     Throughput_Mbps: "200.00",
//     Latency_ms: "65.23",
//     Call_Drop_Rate_%: "3.36",
//     Handover_Success_Rate_%: "98.00",
//     PRB_Utilization_%: "74.48",
//     RRC_Connection_Attempts: "2437",
//     Successful_RRC_Connections: "1986"

export type nodeRawInfo = {
  Network_Element: string;
  Site_ID: string;
  Throughput_Mbps: string;
  Latency_ms: string;
  Call_Drop_Rate_Percent: string;
  Handover_Success_Rate_Percent: string;
  PRB_Utilization_Percent: string;
  RRC_Connection_Attempts: string;
  Successful_RRC_Connections: string;
}

export type nodeInfo = {
  Network_Element: string;
  Site_ID: string;
  Throughput_Mbps: number;
  Latency_ms: number;
  Call_Drop_Rate_Percent: number;
  Handover_Success_Rate_Percent: number;
  PRB_Utilization_Percent: number;
  RRC_Connection_Attempts: number;
  Successful_RRC_Connections: number;
}

export type networkMetrics = {
  avgThroughput: number;
  avgLatency: number;
  avgCallDropRate: number;
  avgHandoverSuccessRate: number;
  avgPRBUtilization: number;
  avgRRCSuccessRate: number;
};