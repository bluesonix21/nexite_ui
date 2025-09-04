/**
 * @fileoverview Real-time Analytics Dashboard component template generator
 */

import { RealtimeAnalyticsDashboardProps } from './types';
import { 
  metricCardStyles, 
  statusIndicators, 
  performanceColors,
  animations
} from './variants';

/**
 * Generate header section
 */
const generateHeader = (props: RealtimeAnalyticsDashboardProps): string => {
  const { 
    title = 'Real-time Analytics',
    subtitle,
    showTimeRange = true,
    showRefresh = true,
    showFullscreen = true,
    showExport = true,
    realtime = true
  } = props;
  
  return `
    <header class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">${title}</h1>
          ${subtitle ? `<p class="ml-4 text-gray-500 dark:text-gray-400">${subtitle}</p>` : ''}
          ${realtime ? `
            <div class="ml-4">
              ${statusIndicators.live}
            </div>
          ` : ''}
        </div>
        
        <div class="flex items-center space-x-4">
          ${showTimeRange ? `
            <select class="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm">
              <option value="realtime">Real-time</option>
              <option value="1h">Last Hour</option>
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          ` : ''}
          
          ${showRefresh ? `
            <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
            </button>
          ` : ''}
          
          ${showFullscreen ? `
            <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
              </svg>
            </button>
          ` : ''}
          
          ${showExport ? `
            <button class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
              <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Export
            </button>
          ` : ''}
        </div>
      </div>
    </header>
  `;
};

/**
 * Generate real-time metric card
 */
const generateMetricCard = (metric: any): string => {
  const changeIcon = metric.changeType === 'increase' 
    ? '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>'
    : metric.changeType === 'decrease'
    ? '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/></svg>'
    : '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/></svg>';
  
  const statusColor = metric.status === 'warning' ? 'yellow' : metric.status === 'critical' ? 'red' : 'green';
  
  return `
    <div class="${metricCardStyles.glass} relative overflow-hidden group">
      <div class="absolute top-2 right-2">
        <span class="w-2 h-2 bg-${statusColor}-500 rounded-full inline-block ${animations.pulse}"></span>
      </div>
      
      <div class="relative z-10">
        <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">${metric.name}</p>
        <div class="flex items-baseline space-x-2">
          <span class="text-3xl font-bold text-gray-900 dark:text-white">
            ${typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
          </span>
          ${metric.unit ? `<span class="text-sm text-gray-500">${metric.unit}</span>` : ''}
        </div>
        
        ${metric.change !== undefined ? `
          <div class="flex items-center mt-2 space-x-1">
            <span class="${metric.changeType === 'increase' ? 'text-green-500' : metric.changeType === 'decrease' ? 'text-red-500' : 'text-gray-500'}">
              ${changeIcon}
            </span>
            <span class="text-sm font-medium ${metric.changeType === 'increase' ? 'text-green-600' : metric.changeType === 'decrease' ? 'text-red-600' : 'text-gray-600'}">
              ${metric.change > 0 ? '+' : ''}${metric.change}%
            </span>
            ${metric.previousValue !== undefined ? `
              <span class="text-xs text-gray-500">from ${metric.previousValue}</span>
            ` : ''}
          </div>
        ` : ''}
        
        ${metric.sparkline && metric.trend ? `
          <div class="mt-3 h-12">
            <svg class="w-full h-full" viewBox="0 0 100 40">
              <polyline
                fill="none"
                stroke="url(#gradient-${metric.id})"
                stroke-width="2"
                points="${metric.trend.map((v: number, i: number) => 
                  `${(i / (metric.trend.length - 1)) * 100},${40 - (v / Math.max(...metric.trend)) * 40}`
                ).join(' ')}"
              />
              <defs>
                <linearGradient id="gradient-${metric.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style="stop-color:#6366f1;stop-opacity:0.8" />
                  <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        ` : ''}
      </div>
      
      ${metric.threshold ? `
        <div class="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700">
          <div 
            class="h-full transition-all duration-500 ${
              metric.value > metric.threshold.critical ? 'bg-red-500' :
              metric.value > metric.threshold.warning ? 'bg-yellow-500' : 'bg-green-500'
            }"
            style="width: ${Math.min((metric.value / metric.threshold.critical) * 100, 100)}%"
          ></div>
        </div>
      ` : ''}
    </div>
  `;
};

/**
 * Generate live chart
 */
const generateLiveChart = (chart: any): string => {
  return `
    <div class="${metricCardStyles.default}">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">${chart.title}</h3>
          ${chart.subtitle ? `<p class="text-sm text-gray-500 dark:text-gray-400">${chart.subtitle}</p>` : ''}
        </div>
        ${chart.data.streaming ? `
          <div>${statusIndicators.streaming}</div>
        ` : ''}
      </div>
      
      <div class="relative h-64">
        <canvas id="chart-${chart.id}" class="w-full h-full"></canvas>
        ${chart.animated ? `
          <div class="absolute top-0 right-0 w-full h-full pointer-events-none">
            <div class="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-white dark:from-gray-800 to-transparent"></div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
};

/**
 * Generate performance metrics table
 */
const generatePerformanceTable = (metrics: any[]): string => {
  return `
    <div class="${metricCardStyles.default}">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">System Performance</h3>
      
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
              <th class="text-left py-2 text-gray-600 dark:text-gray-400">Service</th>
              <th class="text-right py-2 text-gray-600 dark:text-gray-400">Response</th>
              <th class="text-right py-2 text-gray-600 dark:text-gray-400">Throughput</th>
              <th class="text-right py-2 text-gray-600 dark:text-gray-400">Success</th>
              <th class="text-center py-2 text-gray-600 dark:text-gray-400">Health</th>
            </tr>
          </thead>
          <tbody>
            ${metrics.map(metric => `
              <tr class="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <td class="py-3">
                  <div class="flex items-center">
                    <span class="w-2 h-2 rounded-full mr-2 bg-${metric.health === 'healthy' ? 'green' : metric.health === 'degraded' ? 'yellow' : 'red'}-500"></span>
                    <span class="font-medium text-gray-900 dark:text-white">${metric.name}</span>
                  </div>
                </td>
                <td class="text-right py-3 text-gray-700 dark:text-gray-300">${metric.responseTime}ms</td>
                <td class="text-right py-3 text-gray-700 dark:text-gray-300">${metric.throughput?.toLocaleString()}/s</td>
                <td class="text-right py-3">
                  <span class="${metric.successRate > 99 ? 'text-green-600' : metric.successRate > 95 ? 'text-yellow-600' : 'text-red-600'}">
                    ${metric.successRate}%
                  </span>
                </td>
                <td class="text-center py-3">
                  <span class="inline-flex px-2 py-1 text-xs font-medium rounded-full ${performanceColors[metric.health as keyof typeof performanceColors] || performanceColors.degraded}">
                    ${metric.health}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
};

/**
 * Generate conversion funnel
 */
const generateFunnel = (stages: any[]): string => {
  return `
    <div class="${metricCardStyles.default}">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Conversion Funnel</h3>
      
      <div class="space-y-4">
        ${stages.map((stage, idx) => `
          <div class="relative">
            <div class="flex items-center justify-between mb-1">
              <div class="flex items-center">
                <span class="text-xl mr-2">${stage.icon || '🎯'}</span>
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">${stage.name}</span>
              </div>
              <div class="text-right">
                <span class="text-sm font-bold text-gray-900 dark:text-white">${stage.value.toLocaleString()}</span>
                <span class="text-xs text-gray-500 ml-2">${stage.percentage}%</span>
              </div>
            </div>
            
            <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 overflow-hidden">
              <div 
                class="h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                style="width: ${stage.percentage}%; background: linear-gradient(90deg, ${stage.color || '#6366f1'} 0%, ${stage.color || '#6366f1'}88 100%);"
              >
                ${stage.dropoff ? `
                  <span class="text-xs text-white font-medium">-${stage.dropoff}%</span>
                ` : ''}
              </div>
            </div>
            
            ${idx < stages.length - 1 ? `
              <div class="absolute left-6 top-full h-4 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

/**
 * Generate event stream
 */
const generateEventStream = (events: any[]): string => {
  const severityColors: any = {
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
    error: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
    critical: 'bg-red-500 text-white'
  };
  
  return `
    <div class="${metricCardStyles.default} h-full">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Event Stream</h3>
        <div>${statusIndicators.live}</div>
      </div>
      
      <div class="space-y-2 max-h-96 overflow-y-auto">
        ${events.slice(0, 15).map(event => `
          <div class="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${animations.fadeIn}">
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <div class="flex items-center space-x-2">
                  <span class="inline-flex px-2 py-0.5 text-xs font-medium rounded ${severityColors[event.severity || 'info']}">
                    ${event.type}
                  </span>
                  <span class="text-xs text-gray-500">
                    ${new Date(event.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p class="text-sm text-gray-700 dark:text-gray-300 mt-1">${event.action}</p>
                ${event.userId ? `
                  <p class="text-xs text-gray-500 mt-1">User: ${event.userId}</p>
                ` : ''}
              </div>
              ${event.value !== undefined ? `
                <span class="text-sm font-medium text-gray-900 dark:text-white ml-4">
                  ${typeof event.value === 'number' ? event.value.toFixed(2) : event.value}
                </span>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
};

/**
 * Generate traffic overview
 */
const generateTrafficOverview = (traffic: any): string => {
  if (!traffic) return '';
  
  return `
    <div class="${metricCardStyles.default}">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Traffic Overview</h3>
      
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white ${animations.pulse}">
            ${traffic.currentVisitors?.toLocaleString() || 0}
          </p>
          <p class="text-xs text-gray-500 mt-1">Current Visitors</p>
        </div>
        
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white">
            ${traffic.pageViews?.toLocaleString() || 0}
          </p>
          <p class="text-xs text-gray-500 mt-1">Page Views</p>
        </div>
        
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white">
            ${traffic.bounceRate?.toFixed(1) || 0}%
          </p>
          <p class="text-xs text-gray-500 mt-1">Bounce Rate</p>
        </div>
        
        <div class="text-center">
          <p class="text-3xl font-bold text-gray-900 dark:text-white">
            ${Math.floor(traffic.avgSessionDuration / 60) || 0}m ${traffic.avgSessionDuration % 60 || 0}s
          </p>
          <p class="text-xs text-gray-500 mt-1">Avg Session</p>
        </div>
      </div>
      
      ${traffic.devices ? `
        <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p class="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Device Distribution</p>
          <div class="flex space-x-2">
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-500">Desktop</span>
                <span class="text-xs font-medium">${traffic.devices.desktop}%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-blue-500 h-2 rounded-full" style="width: ${traffic.devices.desktop}%"></div>
              </div>
            </div>
            
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-500">Mobile</span>
                <span class="text-xs font-medium">${traffic.devices.mobile}%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-green-500 h-2 rounded-full" style="width: ${traffic.devices.mobile}%"></div>
              </div>
            </div>
            
            <div class="flex-1">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-500">Tablet</span>
                <span class="text-xs font-medium">${traffic.devices.tablet}%</span>
              </div>
              <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div class="bg-purple-500 h-2 rounded-full" style="width: ${traffic.devices.tablet}%"></div>
              </div>
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
};

/**
 * Real-time Analytics Dashboard template generator
 */
export const realtimeAnalyticsDashboardTemplate = (props: RealtimeAnalyticsDashboardProps): string => {
  const {
    metrics = [],
    charts = [],
    performance = [],
    traffic,
    funnels = [],
    events = [],
    theme = 'light',
    realtime = true
  } = props;
  
  return `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors" data-theme="${theme}">
      ${generateHeader(props)}
      
      <main class="p-6">
        <!-- Metrics Row -->
        ${metrics.length > 0 ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            ${metrics.map(metric => generateMetricCard(metric)).join('')}
          </div>
        ` : ''}
        
        <!-- Main Charts Section -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <!-- Main Chart Area -->
          <div class="lg:col-span-2">
            ${charts.length > 0 ? charts.slice(0, 2).map(chart => generateLiveChart(chart)).join('') : ''}
            
            <!-- Performance Metrics -->
            ${performance.length > 0 ? generatePerformanceTable(performance) : ''}
          </div>
          
          <!-- Side Panel -->
          <div class="lg:col-span-1 space-y-6">
            <!-- Event Stream -->
            ${events.length > 0 ? generateEventStream(events) : ''}
            
            <!-- Conversion Funnel -->
            ${funnels.length > 0 ? generateFunnel(funnels) : ''}
          </div>
        </div>
        
        <!-- Traffic Overview -->
        ${traffic ? generateTrafficOverview(traffic) : ''}
        
        <!-- Additional Charts -->
        ${charts.length > 2 ? `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            ${charts.slice(2).map(chart => generateLiveChart(chart)).join('')}
          </div>
        ` : ''}
      </main>
      
      ${realtime ? `
        <script>
          // WebSocket connection for real-time updates
          const ws = new WebSocket('${props.websocketUrl || 'wss://analytics.example.com/ws'}');
          
          ws.onopen = () => {
            console.log('Connected to real-time analytics');
          };
          
          ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            updateMetrics(data);
            updateCharts(data);
          };
          
          ws.onerror = (error) => {
            console.error('WebSocket error:', error);
          };
          
          // Update functions
          function updateMetrics(data) {
            // Update metric values
            if (data.metrics) {
              data.metrics.forEach(metric => {
                const element = document.getElementById(\`metric-\${metric.id}\`);
                if (element) {
                  element.textContent = metric.value.toLocaleString();
                  // Add animation
                  element.classList.add('${animations.scaleIn}');
                  setTimeout(() => element.classList.remove('${animations.scaleIn}'), 500);
                }
              });
            }
          }
          
          function updateCharts(data) {
            // Update chart data
            if (data.charts) {
              data.charts.forEach(chart => {
                const canvas = document.getElementById(\`chart-\${chart.id}\`);
                if (canvas) {
                  // Chart update logic would go here
                  console.log('Updating chart:', chart.id);
                }
              });
            }
          }
          
          // Auto-refresh
          ${props.updateInterval ? `
            setInterval(() => {
              fetchLatestData();
            }, ${props.updateInterval});
          ` : ''}
          
          // Cleanup on unload
          window.addEventListener('beforeunload', () => {
            ws.close();
          });
        </script>
      ` : ''}
    </div>
  `;
};

export default realtimeAnalyticsDashboardTemplate;