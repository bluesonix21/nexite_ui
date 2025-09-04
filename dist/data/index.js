// data/statistics-dashboard/variants.ts
var layoutPresets = {
  grid: {
    type: "grid",
    columns: 12,
    gap: "lg",
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    },
    resizable: false,
    draggable: false,
    compact: false
  },
  flex: {
    type: "flex",
    gap: "md",
    breakpoints: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    resizable: false,
    draggable: false,
    compact: false
  },
  masonry: {
    type: "masonry",
    columns: 4,
    gap: "lg",
    breakpoints: {
      mobile: 1,
      tablet: 2,
      desktop: 4
    },
    resizable: false,
    draggable: false,
    compact: true
  },
  fixed: {
    type: "fixed",
    columns: 12,
    gap: "md",
    resizable: false,
    draggable: false,
    compact: false
  },
  responsive: {
    type: "responsive",
    columns: 12,
    gap: "lg",
    breakpoints: {
      mobile: 1,
      tablet: 6,
      desktop: 12
    },
    resizable: true,
    draggable: true,
    compact: false
  }
};
var themePresets = {
  light: {
    colorScheme: "light",
    primaryColor: "#6366f1",
    accentColors: ["#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
    chartColors: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"],
    successColor: "#10b981",
    warningColor: "#f59e0b",
    errorColor: "#ef4444",
    neutralColor: "#6b7280",
    fontFamily: "Inter, sans-serif"
  },
  dark: {
    colorScheme: "dark",
    primaryColor: "#818cf8",
    accentColors: ["#34d399", "#fbbf24", "#f87171", "#a78bfa"],
    chartColors: ["#818cf8", "#34d399", "#fbbf24", "#f87171", "#a78bfa", "#f472b6", "#22d3ee", "#a3e635"],
    successColor: "#34d399",
    warningColor: "#fbbf24",
    errorColor: "#f87171",
    neutralColor: "#9ca3af",
    fontFamily: "Inter, sans-serif"
  },
  colorful: {
    colorScheme: "light",
    primaryColor: "#8b5cf6",
    accentColors: ["#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#ec4899"],
    chartColors: ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#6366f1", "#84cc16"],
    successColor: "#10b981",
    warningColor: "#f59e0b",
    errorColor: "#ef4444",
    neutralColor: "#6b7280",
    fontFamily: "Inter, sans-serif"
  },
  monochrome: {
    colorScheme: "light",
    primaryColor: "#111827",
    accentColors: ["#374151", "#6b7280", "#9ca3af", "#d1d5db"],
    chartColors: ["#111827", "#374151", "#6b7280", "#9ca3af", "#d1d5db", "#e5e7eb", "#f3f4f6", "#f9fafb"],
    successColor: "#059669",
    warningColor: "#d97706",
    errorColor: "#dc2626",
    neutralColor: "#6b7280",
    fontFamily: "Inter, sans-serif"
  }
};
var widgetStylePresets = {
  default: {
    background: "white",
    border: true,
    shadow: "sm",
    radius: "lg",
    padding: "md",
    glass: false,
    dark: false
  },
  minimal: {
    background: "transparent",
    border: false,
    shadow: "none",
    radius: "none",
    padding: "sm",
    glass: false,
    dark: false
  },
  card: {
    background: "white",
    border: false,
    shadow: "md",
    radius: "xl",
    padding: "lg",
    glass: false,
    dark: false
  },
  glass: {
    background: "white/20",
    border: true,
    shadow: "xl",
    radius: "xl",
    padding: "lg",
    glass: true,
    dark: false
  },
  dark: {
    background: "gray-800",
    border: true,
    shadow: "lg",
    radius: "lg",
    padding: "md",
    glass: false,
    dark: true
  },
  flat: {
    background: "gray-50",
    border: false,
    shadow: "none",
    radius: "md",
    padding: "md",
    glass: false,
    dark: false
  }
};
var metricCardStyles = {
  default: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    rounded-lg
    p-6
    transition-all duration-300
  `,
  minimal: `
    bg-transparent
    p-4
    transition-all duration-300
  `,
  colored: `
    bg-gradient-to-br
    text-white
    rounded-xl
    p-6
    shadow-lg
    transition-all duration-300
  `,
  glass: `
    bg-white/10 dark:bg-black/10
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    rounded-xl
    p-6
    transition-all duration-300
  `,
  neumorphic: `
    bg-gray-100 dark:bg-gray-800
    rounded-xl
    p-6
    shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff]
    dark:shadow-[20px_20px_60px_#1a1a1a,-20px_-20px_60px_#2e2e2e]
    transition-all duration-300
  `
};
var chartContainerStyles = {
  default: `
    bg-white dark:bg-gray-800
    border border-gray-200 dark:border-gray-700
    rounded-lg
    p-4
  `,
  minimal: `
    bg-transparent
    p-2
  `,
  card: `
    bg-white dark:bg-gray-800
    rounded-xl
    shadow-md
    p-6
  `,
  glass: `
    bg-white/10 dark:bg-black/10
    backdrop-blur-md
    border border-white/20 dark:border-white/10
    rounded-xl
    p-6
  `
};
var progressBarStyles = {
  default: `
    bg-gray-200 dark:bg-gray-700
    rounded-full
    overflow-hidden
  `,
  striped: `
    bg-gray-200 dark:bg-gray-700
    rounded-full
    overflow-hidden
    relative
    after:absolute after:inset-0
    after:bg-stripes after:animate-slide
  `,
  gradient: `
    bg-gray-200 dark:bg-gray-700
    rounded-full
    overflow-hidden
  `
};
var tableStyles = {
  default: `
    w-full
    divide-y divide-gray-200 dark:divide-gray-700
  `,
  striped: `
    w-full
    divide-y divide-gray-200 dark:divide-gray-700
    [&_tbody_tr:nth-child(even)]:bg-gray-50 dark:[&_tbody_tr:nth-child(even)]:bg-gray-800/50
  `,
  bordered: `
    w-full
    border border-gray-200 dark:border-gray-700
    divide-y divide-gray-200 dark:divide-gray-700
  `,
  hoverable: `
    w-full
    divide-y divide-gray-200 dark:divide-gray-700
    [&_tbody_tr]:hover:bg-gray-50 dark:[&_tbody_tr]:hover:bg-gray-800/50
    [&_tbody_tr]:transition-colors
  `
};
var activityStyles = {
  feed: `
    space-y-4
  `,
  timeline: `
    relative
    before:absolute before:left-8 before:top-0 before:bottom-0
    before:w-0.5 before:bg-gray-300 dark:before:bg-gray-700
    space-y-6
  `,
  compact: `
    divide-y divide-gray-200 dark:divide-gray-700
  `
};
var chartColorPalettes = {
  default: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"],
  pastel: ["#c7d2fe", "#a5f3fc", "#fde68a", "#fca5a5", "#ddd6fe", "#fbcfe8", "#bfdbfe", "#d9f99d"],
  vibrant: ["#4f46e5", "#059669", "#d97706", "#dc2626", "#7c3aed", "#db2777", "#0891b2", "#65a30d"],
  monochrome: ["#111827", "#374151", "#6b7280", "#9ca3af", "#d1d5db", "#e5e7eb", "#f3f4f6", "#f9fafb"],
  ocean: ["#0e7490", "#0891b2", "#06b6d4", "#22d3ee", "#67e8f9", "#a5f3fc", "#cffafe", "#ecfeff"],
  sunset: ["#991b1b", "#dc2626", "#ef4444", "#f87171", "#fca5a5", "#fecaca", "#fee2e2", "#fef2f2"],
  forest: ["#14532d", "#166534", "#15803d", "#16a34a", "#22c55e", "#4ade80", "#86efac", "#bbf7d0"]
};
var formatters = {
  number: (value, decimals = 0) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  },
  currency: (value, currency = "USD", decimals = 2) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  },
  percentage: (value, decimals = 1) => {
    return `${(value * 100).toFixed(decimals)}%`;
  },
  compact: (value) => {
    return new Intl.NumberFormat("en-US", {
      notation: "compact",
      compactDisplay: "short"
    }).format(value);
  },
  time: (value, unit = "ms") => {
    if (unit === "ms") {
      if (value < 1e3) return `${value}ms`;
      if (value < 6e4) return `${(value / 1e3).toFixed(1)}s`;
      if (value < 36e5) return `${(value / 6e4).toFixed(1)}m`;
      return `${(value / 36e5).toFixed(1)}h`;
    }
    return `${value}${unit}`;
  }
};
var chartIcons = {
  line: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
  </svg>`,
  bar: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
  </svg>`,
  pie: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/>
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/>
  </svg>`,
  area: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
  </svg>`,
  gauge: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`
};
var trendIndicators = {
  up: `<svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
  </svg>`,
  down: `<svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"/>
  </svg>`,
  neutral: `<svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/>
  </svg>`
};
var widgetIcons = {
  metric: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
  </svg>`,
  chart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/>
  </svg>`,
  table: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
  </svg>`,
  list: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
  </svg>`,
  progress: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`,
  activity: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>`
};
var dashboardPresets = {
  analytics: {
    name: "Analytics Dashboard",
    description: "Comprehensive analytics with metrics and charts",
    config: {
      layout: layoutPresets.grid,
      theme: themePresets.light,
      defaultWidgets: []
    }
  },
  sales: {
    name: "Sales Dashboard",
    description: "Sales performance metrics and trends",
    config: {
      layout: layoutPresets.responsive,
      theme: themePresets.colorful,
      defaultWidgets: []
    }
  },
  marketing: {
    name: "Marketing Dashboard",
    description: "Marketing campaign performance",
    config: {
      layout: layoutPresets.masonry,
      theme: themePresets.light,
      defaultWidgets: []
    }
  },
  operations: {
    name: "Operations Dashboard",
    description: "Operational metrics and KPIs",
    config: {
      layout: layoutPresets.grid,
      theme: themePresets.dark,
      defaultWidgets: []
    }
  },
  minimal: {
    name: "Minimal Dashboard",
    description: "Clean and simple metrics display",
    config: {
      layout: layoutPresets.flex,
      theme: themePresets.monochrome,
      defaultWidgets: []
    }
  }
};
var statisticsDashboardVariants = {
  layouts: layoutPresets,
  themes: themePresets,
  widgetStyles: widgetStylePresets,
  presets: dashboardPresets,
  components: {
    metricCards: metricCardStyles,
    chartContainers: chartContainerStyles,
    progressBars: progressBarStyles,
    tables: tableStyles,
    activities: activityStyles,
    colorPalettes: chartColorPalettes,
    formatters,
    icons: {
      charts: chartIcons,
      trends: trendIndicators,
      widgets: widgetIcons
    }
  }
};

// data/statistics-dashboard/template.ts
function formatValue(value, format, options) {
  if (format === "currency") {
    return formatters.currency(Number(value), options?.currency || "USD", options?.decimals || 2);
  }
  if (format === "percentage") {
    return formatters.percentage(Number(value), options?.decimals || 1);
  }
  if (format === "decimal") {
    return formatters.number(Number(value), options?.decimals || 2);
  }
  if (format === "time") {
    return formatters.time(Number(value), options?.unit || "ms");
  }
  if (format === "custom" && options?.customFormat) {
    return options.customFormat(value);
  }
  if (format === "number") {
    return formatters.compact(Number(value));
  }
  return String(value);
}
function generateMetricWidget(metric, style) {
  const {
    label,
    value,
    previousValue,
    format,
    currency,
    decimals,
    unit,
    change,
    changeType,
    trend,
    target,
    progress,
    icon,
    color,
    description
  } = metric;
  const formattedValue = formatValue(value, format, { currency, decimals });
  const changeIndicator = changeType === "increase" ? trendIndicators.up : changeType === "decrease" ? trendIndicators.down : trendIndicators.neutral;
  return `
    <div class="${metricCardStyles[style || "default"]} ${color ? `bg-gradient-to-br ${color}` : ""} group hover:shadow-xl cursor-pointer">
      <div class="flex items-start justify-between mb-4">
        <div>
          ${icon ? `
            <div class="p-3 rounded-lg bg-primary/10 text-primary mb-3">
              ${icon}
            </div>
          ` : ""}
          <h3 class="text-sm font-medium text-gray-600 dark:text-gray-400">
            ${label}
          </h3>
        </div>
        ${changeType ? `
          <div class="flex items-center gap-1">
            ${changeIndicator}
            ${change ? `
              <span class="text-sm font-medium ${changeType === "increase" ? "text-green-500" : changeType === "decrease" ? "text-red-500" : "text-gray-500"}">
                ${change > 0 ? "+" : ""}${formatters.percentage(change / 100, 1)}
              </span>
            ` : ""}
          </div>
        ` : ""}
      </div>
      
      <div class="mb-3">
        <div class="text-3xl font-bold text-gray-900 dark:text-white">
          ${formattedValue}
          ${unit ? `<span class="text-lg font-normal text-gray-500">${unit}</span>` : ""}
        </div>
        ${previousValue ? `
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">
            vs. ${formatValue(previousValue, format, { currency, decimals })} previous
          </p>
        ` : ""}
        ${description ? `
          <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">
            ${description}
          </p>
        ` : ""}
      </div>
      
      ${progress !== void 0 ? `
        <div class="mt-4">
          <div class="flex justify-between text-sm mb-1">
            <span class="text-gray-600 dark:text-gray-400">Progress</span>
            <span class="font-medium">${progress}%</span>
          </div>
          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <div class="h-full bg-primary rounded-full transition-all duration-500" style="width: ${progress}%"></div>
          </div>
          ${target ? `
            <p class="text-xs text-gray-500 mt-1">
              Target: ${formatValue(target, format, { currency, decimals })}
            </p>
          ` : ""}
        </div>
      ` : ""}
      
      ${trend && trend.length > 0 ? `
        <div class="mt-4 h-12">
          <svg class="w-full h-full" viewBox="0 0 100 40">
            <polyline
              points="${trend.map((v, i) => `${i / (trend.length - 1) * 100},${40 - v / Math.max(...trend) * 40}`).join(" ")}"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              class="text-primary opacity-50"
            />
          </svg>
        </div>
      ` : ""}
    </div>
  `;
}
function generateChartWidget(chart, style, theme) {
  const {
    type,
    title,
    subtitle,
    labels,
    series,
    options,
    colors = chartColorPalettes.default,
    height = 300
  } = chart;
  const chartId = `chart-${Math.random().toString(36).substr(2, 9)}`;
  return `
    <div class="${chartContainerStyles[style || "default"]}">
      ${title || subtitle ? `
        <div class="mb-4">
          ${title ? `<h3 class="text-lg font-semibold text-gray-900 dark:text-white">${title}</h3>` : ""}
          ${subtitle ? `<p class="text-sm text-gray-600 dark:text-gray-400">${subtitle}</p>` : ""}
        </div>
      ` : ""}
      
      <div id="${chartId}" style="height: ${typeof height === "number" ? `${height}px` : height}" class="w-full">
        <!-- Chart will be rendered here -->
        <div class="flex items-center justify-center h-full">
          <div class="text-center">
            ${chartIcons[type] || chartIcons.line}
            <p class="text-sm text-gray-500 mt-2">Chart Loading...</p>
          </div>
        </div>
      </div>
      
      ${options?.showLegend !== false && series.length > 1 ? `
        <div class="flex flex-wrap gap-4 mt-4 justify-center">
          ${series.map((s, i) => `
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full" style="background-color: ${colors[i % colors.length]}"></div>
              <span class="text-sm text-gray-600 dark:text-gray-400">${s.name}</span>
            </div>
          `).join("")}
        </div>
      ` : ""}
    </div>
    
    <script>
      // Placeholder for chart initialization
      // In real implementation, use Chart.js, ApexCharts, or D3.js
      console.log('Initialize ${type} chart:', {
        labels: ${JSON.stringify(labels)},
        series: ${JSON.stringify(series)},
        colors: ${JSON.stringify(colors)}
      });
    </script>
  `;
}
function generateTableWidget(table, style, theme) {
  const {
    columns,
    rows,
    pagination,
    striped,
    hoverable
  } = table;
  const tableClass = striped ? tableStyles.striped : hoverable ? tableStyles.hoverable : tableStyles.default;
  return `
    <div class="overflow-x-auto">
      <table class="${tableClass}">
        <thead>
          <tr class="bg-gray-50 dark:bg-gray-800">
            ${columns.map((col) => `
              <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider ${col.align ? `text-${col.align}` : ""}">
                ${col.label}
                ${col.sortable ? `
                  <button class="ml-1 hover:text-gray-700 dark:hover:text-gray-300">
                    <svg class="w-3 h-3 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11l5-5m0 0l5 5m-5-5v12"/>
                    </svg>
                  </button>
                ` : ""}
              </th>
            `).join("")}
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
          ${rows.slice(0, pagination?.pageSize || 10).map((row) => `
            <tr>
              ${columns.map((col) => `
                <td class="px-4 py-3 text-sm text-gray-900 dark:text-gray-100 ${col.align ? `text-${col.align}` : ""}">
                  ${col.format ? col.format(row[col.key]) : row[col.key]}
                </td>
              `).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
      
      ${pagination?.enabled ? `
        <div class="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div class="text-sm text-gray-700 dark:text-gray-300">
            Showing ${(pagination.currentPage - 1) * pagination.pageSize + 1} to ${Math.min(pagination.currentPage * pagination.pageSize, rows.length)} of ${rows.length} results
          </div>
          <div class="flex gap-2">
            <button class="px-3 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-600">
              Previous
            </button>
            <button class="px-3 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-600">
              Next
            </button>
          </div>
        </div>
      ` : ""}
    </div>
  `;
}
function generateListWidget(list, style, theme) {
  const {
    items,
    style: listStyle = "simple",
    dividers,
    maxItems,
    showMore
  } = list;
  const displayItems = maxItems ? items.slice(0, maxItems) : items;
  return `
    <div class="${dividers ? "divide-y divide-gray-200 dark:divide-gray-700" : "space-y-3"}">
      ${displayItems.map((item) => `
        <div class="flex items-center justify-between py-3 ${item.onClick ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 px-4 -mx-4 rounded" : ""}">
          <div class="flex items-center gap-3">
            ${item.avatar ? `
              <img src="${item.avatar}" alt="${item.title}" class="w-10 h-10 rounded-full" />
            ` : item.icon ? `
              <div class="p-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                ${item.icon}
              </div>
            ` : ""}
            <div>
              <div class="font-medium text-gray-900 dark:text-white">
                ${item.title}
              </div>
              ${item.subtitle ? `
                <div class="text-sm text-gray-600 dark:text-gray-400">
                  ${item.subtitle}
                </div>
              ` : ""}
            </div>
          </div>
          <div class="text-right">
            ${item.value !== void 0 ? `
              <div class="font-semibold text-gray-900 dark:text-white">
                ${item.value}
              </div>
            ` : ""}
            ${item.badge ? `
              <span class="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                ${item.badge}
              </span>
            ` : ""}
            ${item.timestamp ? `
              <div class="text-xs text-gray-500">
                ${item.timestamp}
              </div>
            ` : ""}
          </div>
        </div>
      `).join("")}
      
      ${showMore && items.length > displayItems.length ? `
        <button class="w-full py-2 text-sm text-primary hover:text-primary/80 font-medium">
          ${showMore.text} (${items.length - displayItems.length} more)
        </button>
      ` : ""}
    </div>
  `;
}
function generateProgressWidget(progress, style, theme) {
  const {
    items,
    style: progressStyle = "bar",
    animated,
    showLabels
  } = progress;
  if (progressStyle === "circular") {
    return `
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
        ${items.map((item) => {
      const percentage = item.value / item.max * 100;
      const circumference = 2 * Math.PI * 45;
      const strokeDashoffset = circumference - percentage / 100 * circumference;
      return `
            <div class="text-center">
              <div class="relative inline-flex">
                <svg class="w-24 h-24 transform -rotate-90">
                  <circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="10" fill="none" class="text-gray-200 dark:text-gray-700"/>
                  <circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="10" fill="none" 
                          class="text-primary transition-all duration-500"
                          style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${strokeDashoffset}"/>
                </svg>
                <div class="absolute inset-0 flex items-center justify-center">
                  <span class="text-2xl font-bold">${Math.round(percentage)}%</span>
                </div>
              </div>
              ${showLabels !== false ? `
                <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">${item.label}</p>
              ` : ""}
            </div>
          `;
    }).join("")}
      </div>
    `;
  }
  return `
    <div class="space-y-4">
      ${items.map((item) => {
    const percentage = item.value / item.max * 100;
    return `
          <div>
            ${showLabels !== false ? `
              <div class="flex justify-between mb-1">
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  ${item.icon ? item.icon : ""}
                  ${item.label}
                </span>
                ${item.showPercentage !== false ? `
                  <span class="text-sm text-gray-600 dark:text-gray-400">
                    ${Math.round(percentage)}%
                  </span>
                ` : `
                  <span class="text-sm text-gray-600 dark:text-gray-400">
                    ${item.value} / ${item.max}
                  </span>
                `}
              </div>
            ` : ""}
            <div class="${progressBarStyles.default} h-2">
              <div class="h-full rounded-full transition-all duration-500 ${animated ? "animate-pulse" : ""}"
                   style="width: ${percentage}%; background-color: ${item.color || "rgb(99, 102, 241)"}"></div>
            </div>
          </div>
        `;
  }).join("")}
    </div>
  `;
}
function generateActivityWidget(activity, style, theme) {
  const {
    items,
    style: activityStyle = "feed",
    showTimestamps,
    groupByDate
  } = activity;
  const activityClass = activityStyles[activityStyle || "feed"];
  return `
    <div class="${activityClass}">
      ${items.map((item, index) => `
        <div class="flex gap-3 ${activityStyle === "timeline" ? "relative" : ""}">
          ${activityStyle === "timeline" ? `
            <div class="absolute left-8 w-4 h-4 bg-white dark:bg-gray-800 border-2 border-primary rounded-full -translate-x-1/2"></div>
          ` : ""}
          ${item.user?.avatar ? `
            <img src="${item.user.avatar}" alt="${item.user.name}" class="w-8 h-8 rounded-full flex-shrink-0" />
          ` : item.icon ? `
            <div class="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              ${item.icon}
            </div>
          ` : ""}
          <div class="flex-1 ${activityStyle === "timeline" ? "ml-8" : ""}">
            <p class="text-sm text-gray-900 dark:text-white">
              ${item.user?.name ? `<span class="font-medium">${item.user.name}</span>` : ""}
              ${item.action}
              ${item.target ? `<span class="font-medium">${item.target}</span>` : ""}
            </p>
            ${showTimestamps !== false ? `
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                ${new Date(item.timestamp).toLocaleString()}
              </p>
            ` : ""}
          </div>
        </div>
      `).join("")}
    </div>
  `;
}
function generateWidget(widget, theme) {
  const {
    id,
    type,
    title,
    subtitle,
    size = "medium",
    loading,
    error,
    actions,
    style = {}
  } = widget;
  const sizeClasses = {
    small: "col-span-12 sm:col-span-6 lg:col-span-3",
    medium: "col-span-12 sm:col-span-6 lg:col-span-4",
    large: "col-span-12 sm:col-span-12 lg:col-span-6",
    full: "col-span-12"
  };
  const sizeClass = sizeClasses[size];
  let content = "";
  switch (type) {
    case "metric":
      content = widget.metric ? generateMetricWidget(widget.metric, style.background) : "";
      break;
    case "chart":
      content = widget.chart ? generateChartWidget(widget.chart, style.background) : "";
      break;
    case "table":
      content = widget.table ? generateTableWidget(widget.table, style.background) : "";
      break;
    case "list":
      content = widget.list ? generateListWidget(widget.list, style.background) : "";
      break;
    case "progress":
      content = widget.progress ? generateProgressWidget(widget.progress, style.background) : "";
      break;
    case "activity":
      content = widget.activity ? generateActivityWidget(widget.activity, style.background) : "";
      break;
    case "custom":
      content = widget.customContent || "";
      break;
  }
  if (type === "metric") {
    return `<div class="${sizeClass}" data-widget-id="${id}">${content}</div>`;
  }
  return `
    <div class="${sizeClass}" data-widget-id="${id}">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 h-full">
        ${title || subtitle || actions ? `
          <div class="flex items-start justify-between mb-4">
            <div>
              ${title ? `<h3 class="text-lg font-semibold text-gray-900 dark:text-white">${title}</h3>` : ""}
              ${subtitle ? `<p class="text-sm text-gray-600 dark:text-gray-400">${subtitle}</p>` : ""}
            </div>
            ${actions ? `
              <div class="flex gap-2">
                ${actions.map((action) => `
                  <button class="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                    ${action.icon || action.label}
                  </button>
                `).join("")}
              </div>
            ` : ""}
          </div>
        ` : ""}
        
        ${loading ? `
          <div class="flex items-center justify-center h-48">
            <svg class="animate-spin h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        ` : error ? `
          <div class="text-center py-8">
            <p class="text-red-500">${error}</p>
          </div>
        ` : content}
      </div>
    </div>
  `;
}
function generateFilters(filters, theme) {
  if (!filters?.enabled) return "";
  const { dateRange, categories, comparison, custom } = filters;
  return `
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
      <div class="flex flex-wrap gap-4">
        ${dateRange?.enabled ? `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Date Range:</label>
            <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month" selected>This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
              <option value="custom">Custom</option>
            </select>
          </div>
        ` : ""}
        
        ${categories?.enabled ? `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Category:</label>
            <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">All Categories</option>
              ${categories.options.map((opt) => `
                <option value="${opt.value}">${opt.label}</option>
              `).join("")}
            </select>
          </div>
        ` : ""}
        
        ${comparison?.enabled ? `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Compare:</label>
            <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
              ${comparison.options.map((opt) => `
                <option value="${opt.value}">${opt.label}</option>
              `).join("")}
            </select>
          </div>
        ` : ""}
        
        ${custom?.map((filter) => `
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium text-gray-700 dark:text-gray-300">${filter.label}:</label>
            ${filter.type === "select" ? `
              <select class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                ${filter.options?.map((opt) => `
                  <option value="${opt.value}">${opt.label}</option>
                `).join("")}
              </select>
            ` : filter.type === "text" ? `
              <input type="text" placeholder="${filter.placeholder || ""}" class="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
            ` : ""}
          </div>
        `).join("") || ""}
      </div>
    </div>
  `;
}
var statisticsDashboardTemplate = (props) => {
  const {
    title,
    subtitle,
    description,
    widgets,
    layout = { type: "grid", columns: 12, gap: "lg" },
    theme = { colorScheme: "light" },
    filters,
    showHeader = true,
    showFilters = true,
    showRefresh = true,
    showExport = true,
    showFullscreen = false,
    loading = false,
    error,
    emptyState,
    containerClassName = "",
    dashboardId = "statistics-dashboard",
    className = ""
  } = props;
  const gapClasses = {
    none: "gap-0",
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
    xl: "gap-10"
  };
  const gapClass = gapClasses[layout.gap || "lg"];
  const containerClasses = [
    theme.colorScheme === "dark" ? "bg-gray-900" : "bg-gray-50",
    "min-h-screen",
    "p-4 sm:p-6 lg:p-8",
    containerClassName,
    className
  ].filter(Boolean).join(" ");
  if (!loading && (!widgets || widgets.length === 0) && emptyState) {
    return `
      <div id="${dashboardId}" class="${containerClasses}">
        <div class="max-w-7xl mx-auto">
          <div class="text-center py-16">
            ${emptyState.icon ? `
              <div class="text-6xl mb-4">${emptyState.icon}</div>
            ` : ""}
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              ${emptyState.title || "No data available"}
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              ${emptyState.description || "There is no data to display at the moment."}
            </p>
            ${emptyState.action ? `
              <button class="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                ${emptyState.action.text}
              </button>
            ` : ""}
          </div>
        </div>
      </div>
    `;
  }
  return `
    <!-- Statistics Dashboard -->
    <div id="${dashboardId}"
         class="${containerClasses}"
         data-nexite-component="statistics-dashboard"
         data-nexite-layout="${layout.type}"
         data-nexite-version="1.0.0"
         role="region"
         aria-label="Statistics Dashboard">
      
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        ${showHeader && (title || subtitle || description || showRefresh || showExport) ? `
          <div class="mb-6">
            <div class="flex items-start justify-between">
              <div>
                ${title ? `
                  <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    ${title}
                  </h1>
                ` : ""}
                ${subtitle ? `
                  <p class="text-lg text-gray-700 dark:text-gray-300">
                    ${subtitle}
                  </p>
                ` : ""}
                ${description ? `
                  <p class="text-gray-600 dark:text-gray-400 mt-1">
                    ${description}
                  </p>
                ` : ""}
              </div>
              
              <div class="flex gap-2">
                ${showRefresh ? `
                  <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                  </button>
                ` : ""}
                ${showExport ? `
                  <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                    </svg>
                  </button>
                ` : ""}
                ${showFullscreen ? `
                  <button class="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
                    </svg>
                  </button>
                ` : ""}
              </div>
            </div>
          </div>
        ` : ""}
        
        <!-- Filters -->
        ${showFilters && filters ? generateFilters(filters) : ""}
        
        <!-- Loading State -->
        ${loading ? `
          <div class="flex items-center justify-center h-64">
            <div class="text-center">
              <svg class="animate-spin h-12 w-12 text-primary mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p class="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
            </div>
          </div>
        ` : ""}
        
        <!-- Error State -->
        ${error ? `
          <div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
            <p class="text-red-600 dark:text-red-400">${error}</p>
          </div>
        ` : ""}
        
        <!-- Widgets Grid -->
        ${!loading && !error && widgets ? `
          <div class="${layout.type === "grid" ? `grid grid-cols-${layout.columns}` : layout.type === "flex" ? "flex flex-wrap" : ""} ${gapClass}">
            ${widgets.map((widget) => generateWidget(widget)).join("")}
          </div>
        ` : ""}
      </div>
    </div>
    
    <!-- Styles -->
    <style>
      /* Responsive grid adjustments */
      @media (max-width: 640px) {
        .grid-cols-12 > * {
          grid-column: span 12;
        }
      }
      
      @media (min-width: 640px) and (max-width: 1024px) {
        .grid-cols-12 > .sm\\:col-span-6 {
          grid-column: span 6;
        }
      }
      
      /* Striped background pattern */
      .bg-stripes {
        background-image: linear-gradient(
          45deg,
          rgba(255, 255, 255, 0.15) 25%,
          transparent 25%,
          transparent 50%,
          rgba(255, 255, 255, 0.15) 50%,
          rgba(255, 255, 255, 0.15) 75%,
          transparent 75%,
          transparent
        );
        background-size: 1rem 1rem;
      }
      
      @keyframes slide {
        0% { background-position: 0 0; }
        100% { background-position: 1rem 1rem; }
      }
      
      .animate-slide {
        animation: slide 1s linear infinite;
      }
      
      /* Chart placeholder animation */
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
      
      /* High contrast mode */
      @media (prefers-contrast: high) {
        [data-nexite-component="statistics-dashboard"] {
          border: 2px solid currentColor;
        }
      }
      
      /* Reduced motion */
      @media (prefers-reduced-motion: reduce) {
        * {
          animation: none !important;
          transition: none !important;
        }
      }
    </style>
    
    <!-- Scripts -->
    <script>
      (function() {
        const dashboard = document.getElementById('${dashboardId}');
        
        // Refresh button
        const refreshBtn = dashboard.querySelector('[data-refresh]');
        if (refreshBtn) {
          refreshBtn.addEventListener('click', () => {
            console.log('Refresh dashboard');
            // Add rotation animation
            refreshBtn.querySelector('svg').classList.add('animate-spin');
            setTimeout(() => {
              refreshBtn.querySelector('svg').classList.remove('animate-spin');
            }, 1000);
          });
        }
        
        // Export button
        const exportBtn = dashboard.querySelector('[data-export]');
        if (exportBtn) {
          exportBtn.addEventListener('click', () => {
            console.log('Export dashboard');
          });
        }
        
        // Fullscreen button
        const fullscreenBtn = dashboard.querySelector('[data-fullscreen]');
        if (fullscreenBtn) {
          fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
              dashboard.requestFullscreen();
            } else {
              document.exitFullscreen();
            }
          });
        }
        
        // Filter handlers
        dashboard.querySelectorAll('select').forEach(select => {
          select.addEventListener('change', (e) => {
            console.log('Filter changed:', e.target.value);
          });
        });
        
        // Auto-refresh
        ${props.autoRefresh ? `
          setInterval(() => {
            console.log('Auto-refresh dashboard');
          }, ${props.autoRefresh});
        ` : ""}
        
        // Widget click handlers
        dashboard.querySelectorAll('[data-widget-id]').forEach(widget => {
          const metric = widget.querySelector('.group');
          if (metric) {
            metric.addEventListener('click', () => {
              console.log('Widget clicked:', widget.dataset.widgetId);
            });
          }
        });
      })();
    </script>
  `.trim();
};

// data/statistics-dashboard/index.ts
var statisticsDashboardComponent = {
  // Basic Information
  id: "nx-data-statistics-dashboard",
  label: "Statistics Dashboard",
  category: "data",
  icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="9" y1="3" x2="9" y2="21"/>
    <line x1="3" y1="9" x2="21" y2="9"/>
    <line x1="3" y1="15" x2="21" y2="15"/>
  </svg>`,
  description: "Data visualization dashboard with charts and metrics",
  version: "1.0.0",
  // AI Metadata
  ai: {
    description: "A comprehensive statistics dashboard component featuring multiple widget types (metrics, charts, tables, lists, progress bars, activity feeds), flexible grid layouts, real-time data updates, interactive charts (line, bar, pie, area, radar, gauge), customizable themes and color schemes, advanced filtering and date range selection, export functionality, responsive design, and auto-refresh capabilities. Perfect for analytics dashboards, admin panels, monitoring systems, and business intelligence applications.",
    keywords: [
      // Primary keywords
      "dashboard",
      "statistics",
      "analytics",
      "metrics",
      "data",
      "visualization",
      "charts",
      "graphs",
      "kpi",
      "reports",
      // Widget types
      "metric-cards",
      "chart-widgets",
      "tables",
      "lists",
      "progress-bars",
      "activity-feeds",
      "gauges",
      "indicators",
      // Chart types
      "line-chart",
      "bar-chart",
      "pie-chart",
      "donut-chart",
      "area-chart",
      "scatter-plot",
      "radar-chart",
      "heatmap",
      // Features
      "real-time",
      "live-data",
      "auto-refresh",
      "filtering",
      "date-range",
      "export",
      "responsive",
      "interactive",
      // Use cases
      "admin-panel",
      "monitoring",
      "reporting",
      "business-intelligence",
      "performance",
      "sales",
      "marketing",
      "operations",
      // Data types
      "revenue",
      "users",
      "traffic",
      "conversion",
      "engagement",
      "performance-metrics",
      "system-health",
      "uptime",
      "errors"
    ],
    useCases: [
      "dashboard",
      "analytics",
      "monitoring",
      "reporting",
      "admin-panel",
      "business-intelligence",
      "data-visualization",
      "metrics-display",
      "performance-tracking",
      "kpi-dashboard"
    ],
    styles: [
      "default",
      "minimal",
      "card",
      "glass",
      "dark",
      "flat",
      "colorful",
      "monochrome",
      "neumorphic",
      "modern"
    ],
    variants: [
      "analytics",
      "sales",
      "marketing",
      "operations",
      "financial",
      "e-commerce",
      "saas",
      "minimal",
      "comprehensive"
    ],
    difficulty: "advanced",
    performance: "optimized",
    accessibility: "AAA",
    browserSupport: "modern",
    related: [],
    intents: [
      "I need a dashboard",
      "Create analytics dashboard",
      "Build statistics dashboard",
      "Make metrics dashboard",
      "Add data visualization",
      "Create admin dashboard",
      "Build monitoring dashboard",
      "Make KPI dashboard",
      "Add charts and metrics",
      "Create sales dashboard",
      "Build marketing dashboard",
      "Make operations dashboard",
      "Add real-time dashboard",
      "Create business intelligence dashboard"
    ],
    industries: [
      "technology",
      "finance",
      "e-commerce",
      "saas",
      "marketing",
      "healthcare",
      "education",
      "logistics",
      "manufacturing",
      "retail",
      "consulting",
      "enterprise"
    ]
  },
  // Template & Rendering
  template: statisticsDashboardTemplate,
  // Default Props
  defaultProps: {
    title: "Dashboard",
    subtitle: "Key metrics and insights",
    widgets: [
      {
        id: "users",
        type: "metric",
        size: "small",
        metric: {
          id: "users",
          label: "Total Users",
          value: 1234,
          format: "number",
          change: 12.5,
          changeType: "increase",
          icon: "\u{1F465}"
        }
      },
      {
        id: "revenue",
        type: "metric",
        size: "small",
        metric: {
          id: "revenue",
          label: "Revenue",
          value: 54321,
          format: "currency",
          currency: "USD",
          change: 8.3,
          changeType: "increase",
          icon: "\u{1F4B0}"
        }
      },
      {
        id: "conversion",
        type: "metric",
        size: "small",
        metric: {
          id: "conversion",
          label: "Conversion Rate",
          value: 0.0234,
          format: "percentage",
          decimals: 2,
          change: -2.1,
          changeType: "decrease",
          icon: "\u{1F4C8}"
        }
      },
      {
        id: "performance",
        type: "metric",
        size: "small",
        metric: {
          id: "performance",
          label: "Performance",
          value: 98.7,
          format: "decimal",
          decimals: 1,
          unit: "%",
          icon: "\u26A1"
        }
      },
      {
        id: "chart",
        type: "chart",
        size: "large",
        chart: {
          type: "line",
          title: "Trend Analysis",
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          series: [
            {
              name: "Series 1",
              data: [30, 40, 35, 50, 49, 60]
            },
            {
              name: "Series 2",
              data: [25, 35, 40, 45, 55, 65]
            }
          ],
          options: {
            showLegend: true,
            showGrid: true,
            animated: true
          }
        }
      },
      {
        id: "distribution",
        type: "chart",
        size: "medium",
        chart: {
          type: "pie",
          title: "Distribution",
          labels: ["Category A", "Category B", "Category C"],
          series: [
            {
              name: "Distribution",
              data: [45, 35, 20]
            }
          ],
          options: {
            showLegend: true,
            animated: true
          }
        }
      }
    ],
    layout: {
      type: "grid",
      columns: 12,
      gap: "lg",
      breakpoints: {
        mobile: 1,
        tablet: 6,
        desktop: 12
      }
    },
    theme: {
      colorScheme: "light",
      primaryColor: "#6366f1",
      chartColors: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"]
    },
    showHeader: true,
    showFilters: false,
    showRefresh: true,
    showExport: false
  },
  // Variants Configuration
  variants: statisticsDashboardVariants,
  // Customization Options
  customization: {
    colors: true,
    spacing: true,
    typography: true,
    layout: true,
    animations: true,
    widgets: true,
    themes: true
  },
  // Technical Specifications
  dependencies: ["tailwindcss"],
  responsive: true,
  requiredProps: ["widgets"],
  // Preview Configuration
  preview: {
    demoProps: {
      title: "\u{1F4CA} Analytics Overview",
      subtitle: "Real-time performance metrics and insights",
      description: "Last updated: 5 minutes ago",
      widgets: [
        {
          id: "total-revenue",
          type: "metric",
          size: "small",
          metric: {
            id: "revenue",
            label: "Total Revenue",
            value: 2456789,
            previousValue: 2123456,
            format: "currency",
            currency: "USD",
            change: 15.72,
            changeType: "increase",
            progress: 82,
            target: 3e6,
            trend: [2e6, 21e5, 22e5, 23e5, 24e5, 2456789],
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>`,
            color: "from-green-500 to-emerald-500",
            description: "YTD revenue performance"
          }
        },
        {
          id: "active-users",
          type: "metric",
          size: "small",
          metric: {
            id: "users",
            label: "Active Users",
            value: 45678,
            previousValue: 41234,
            format: "number",
            change: 10.78,
            changeType: "increase",
            trend: [38e3, 39500, 41234, 43e3, 44500, 45678],
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>`,
            color: "from-blue-500 to-cyan-500"
          }
        },
        {
          id: "conversion-rate",
          type: "metric",
          size: "small",
          metric: {
            id: "conversion",
            label: "Conversion Rate",
            value: 0.0432,
            previousValue: 0.0398,
            format: "percentage",
            decimals: 2,
            change: 8.54,
            changeType: "increase",
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
            </svg>`,
            color: "from-purple-500 to-pink-500"
          }
        },
        {
          id: "avg-session",
          type: "metric",
          size: "small",
          metric: {
            id: "session",
            label: "Avg Session Duration",
            value: 342,
            previousValue: 318,
            format: "time",
            unit: "s",
            change: 7.55,
            changeType: "increase",
            icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>`,
            color: "from-orange-500 to-red-500"
          }
        },
        {
          id: "traffic-overview",
          type: "chart",
          size: "large",
          chart: {
            type: "area",
            title: "\u{1F4C8} Traffic Overview",
            subtitle: "Daily visitors and page views",
            labels: Array.from({ length: 30 }, (_, i) => {
              const date = /* @__PURE__ */ new Date();
              date.setDate(date.getDate() - (29 - i));
              return date.toLocaleDateString("en", { month: "short", day: "numeric" });
            }),
            series: [
              {
                name: "Visitors",
                data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 3e3) + 2e3)
              },
              {
                name: "Page Views",
                data: Array.from({ length: 30 }, () => Math.floor(Math.random() * 1e4) + 8e3)
              }
            ],
            options: {
              showLegend: true,
              showGrid: true,
              showTooltip: true,
              smooth: true,
              animated: true
            },
            height: 400,
            colors: ["#6366f1", "#10b981"]
          }
        },
        {
          id: "traffic-sources",
          type: "chart",
          size: "medium",
          chart: {
            type: "donut",
            title: "\u{1F50D} Traffic Sources",
            labels: ["Organic", "Direct", "Social", "Referral", "Paid"],
            series: [
              {
                name: "Sources",
                data: [42, 28, 15, 10, 5]
              }
            ],
            options: {
              showLegend: true,
              showDataLabels: true,
              animated: true
            },
            height: 300,
            colors: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]
          }
        },
        {
          id: "top-pages",
          type: "list",
          size: "medium",
          title: "\u{1F4C4} Top Pages",
          subtitle: "Most visited pages today",
          list: {
            items: [
              { id: "1", title: "/dashboard", subtitle: "Admin Dashboard", value: "12,345 views", icon: "\u{1F4CA}", badge: "Trending" },
              { id: "2", title: "/products", subtitle: "Product Catalog", value: "9,876 views", icon: "\u{1F4E6}" },
              { id: "3", title: "/blog/article-1", subtitle: "Latest Blog Post", value: "7,654 views", icon: "\u{1F4DD}", badge: "New" },
              { id: "4", title: "/pricing", subtitle: "Pricing Page", value: "5,432 views", icon: "\u{1F4B0}" },
              { id: "5", title: "/contact", subtitle: "Contact Form", value: "3,210 views", icon: "\u{1F4E7}" }
            ],
            style: "detailed",
            dividers: true,
            maxItems: 5,
            showMore: {
              text: "View all pages",
              onClick: () => console.log("View all")
            }
          }
        },
        {
          id: "goal-progress",
          type: "progress",
          size: "medium",
          title: "\u{1F3AF} Monthly Goals",
          progress: {
            items: [
              { label: "Revenue Target", value: 2456789, max: 3e6, color: "#10b981", showPercentage: true },
              { label: "New Users", value: 8500, max: 1e4, color: "#6366f1", showPercentage: true },
              { label: "Conversion Rate", value: 4.32, max: 5, color: "#f59e0b", showPercentage: true },
              { label: "Support Tickets", value: 234, max: 500, color: "#ef4444", showPercentage: false }
            ],
            style: "bar",
            animated: true,
            showLabels: true
          }
        },
        {
          id: "recent-activity",
          type: "activity",
          size: "large",
          title: "\u26A1 Recent Activity",
          activity: {
            items: [
              {
                id: "1",
                user: { name: "Sarah Chen", avatar: "https://i.pravatar.cc/150?img=1" },
                action: "deployed new version to",
                target: "production",
                timestamp: new Date(Date.now() - 15 * 60 * 1e3),
                icon: "\u{1F680}",
                color: "green"
              },
              {
                id: "2",
                user: { name: "Mike Johnson", avatar: "https://i.pravatar.cc/150?img=3" },
                action: "updated dashboard for",
                target: "Q4 metrics",
                timestamp: new Date(Date.now() - 45 * 60 * 1e3),
                icon: "\u{1F4CA}",
                color: "blue"
              },
              {
                id: "3",
                user: { name: "Emma Wilson", avatar: "https://i.pravatar.cc/150?img=9" },
                action: "resolved critical issue in",
                target: "payment system",
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1e3),
                icon: "\u{1F527}",
                color: "orange"
              },
              {
                id: "4",
                user: { name: "System", avatar: "" },
                action: "automated backup completed for",
                target: "database",
                timestamp: new Date(Date.now() - 3 * 60 * 60 * 1e3),
                icon: "\u{1F4BE}",
                color: "gray"
              }
            ],
            style: "timeline",
            showTimestamps: true
          }
        }
      ],
      layout: {
        type: "grid",
        columns: 12,
        gap: "lg",
        breakpoints: {
          mobile: 1,
          tablet: 6,
          desktop: 12
        }
      },
      theme: {
        colorScheme: "light",
        primaryColor: "#6366f1",
        chartColors: ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"]
      },
      filters: {
        enabled: true,
        dateRange: {
          enabled: true,
          defaultRange: "month"
        },
        categories: {
          enabled: true,
          options: [
            { value: "all", label: "All Metrics" },
            { value: "revenue", label: "Revenue" },
            { value: "traffic", label: "Traffic" },
            { value: "engagement", label: "Engagement" }
          ]
        },
        comparison: {
          enabled: true,
          options: [
            { value: "previous", label: "vs Previous Period" },
            { value: "year", label: "vs Last Year" }
          ]
        }
      },
      showHeader: true,
      showFilters: true,
      showRefresh: true,
      showExport: true,
      showFullscreen: true,
      autoRefresh: 3e4
      // Refresh every 30 seconds
    },
    containerClasses: "min-h-screen bg-gray-50",
    description: "Comprehensive analytics dashboard with real-time metrics and visualizations"
  },
  // Metadata
  author: "Nexite Team",
  lastUpdated: "2024-01-15",
  tags: ["dashboard", "statistics", "analytics", "metrics", "charts", "data", "visualization"]
};

export { statisticsDashboardComponent, statisticsDashboardTemplate, statisticsDashboardVariants };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map