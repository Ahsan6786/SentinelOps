# **App Name**: SentinelOps

## Core Features:

- System Metrics Dashboard: Display real-time system metrics (CPU usage, request volume, error rates) fetched from the external REST API: `https://backend.sentinelops.com/metrics`.
- AI Threat Detection: Display threat detection results ('Safe' or 'Threat Detected') provided by the external AI model API: `https://backend.sentinelops.com/threat`.
- Automated Alerting Tool: Use AI to create a tool that identifies potential risks and generates system alerts based on system anomalies and threat detection results, to proactively notify administrators of potential security breaches.
- Reporting Module: Generate weekly summary reports with visualizations, that users can download for further analysis.
- Grafana Dashboard Integration: Integrate Grafana dashboard as an iframe component with metrics from: `https://grafana.sentinelops.com/d/system-dashboard`.
- Admin Panel: Implement an admin panel to configure system settings and manage user alerts.
- Sidebar Navigation: Implement a sidebar for navigation across the main sections: Home, Dashboard, Threat Detection, Reports, and Admin Panel.

## Style Guidelines:

- Use a dark color scheme to emphasize a sense of vigilance. The background is a desaturated purple-blue (#1A1A2E).
- Primary color: Neon blue (#4169E1) to highlight interactive elements, evoking high-tech and futuristic feelings. This provides sufficient contrast against the dark background.
- Accent color: Deep purple (#800080), for secondary interactive elements, creating depth and visual interest within the dashboard.
- Font pairing: 'Space Grotesk' (sans-serif) for headings and 'Inter' (sans-serif) for body text to maintain a modern, tech-focused aesthetic.
- Use clean, vector-based icons with a neon blue (#4169E1) accent to represent system status and functionalities. Icons should be simple and easily recognizable.
- Implement a card-based layout with glassmorphism effects to create a visually appealing and modern interface. Ensure the layout is responsive across different screen sizes.
- Use subtle animations for card transitions and loading states to improve user experience without being distracting. Animations should be smooth and efficient.