export type SystemMetrics = {
  cpu: number;
  requests: number;
  errors: number;
  memory: number;
};

export type ThreatStatus = {
  status: 'Safe' | 'Threat Detected';
  last_scan: string;
  details: string;
};
