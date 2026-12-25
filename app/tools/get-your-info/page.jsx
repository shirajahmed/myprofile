'use client';
import { useCallback, useEffect, useState } from 'react';
import ToolPageWrapper from '../../components/ToolPageWrapper';
import {
  TOOL_PANEL_CLASS,
  TOOL_ERROR_CLASS,
  ToolTabs,
  ToolButton,
  ToolActionBar,
  CopyButton,
  downloadTextFile,
} from '../../components/ToolUI';

function getGpuRenderer() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return 'Unavailable';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  } catch {
    return 'Unavailable';
  }
}

export default function GetYourInfo() {
  const [systemInfo, setSystemInfo] = useState({});
  const [activeTab, setActiveTab] = useState('device');

  const collectSystemInfo = useCallback(async () => {
    const info = {
      device: {
        platform: navigator.platform || 'Unknown',
        cpuCores: navigator.hardwareConcurrency || 'Not available',
        deviceMemory: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : 'Not available',
        touchPoints: navigator.maxTouchPoints || 0,
        language: navigator.language,
        languages: navigator.languages?.join(', ') || 'Not available',
        online: navigator.onLine ? 'Yes' : 'No',
        cookiesEnabled: navigator.cookieEnabled ? 'Yes' : 'No',
        userAgent: navigator.userAgent,
      },
      screen: {
        resolution: `${screen.width} × ${screen.height}`,
        availableSize: `${screen.availWidth} × ${screen.availHeight}`,
        viewport: `${window.innerWidth} × ${window.innerHeight}`,
        devicePixelRatio: window.devicePixelRatio || 1,
        colorDepth: `${screen.colorDepth} bits`,
        orientation: screen.orientation?.type || 'Not available',
        darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light',
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'Enabled' : 'No preference',
      },
      browser: {
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        utcOffsetMinutes: new Date().getTimezoneOffset(),
        gpuRenderer: getGpuRenderer(),
        webGL: !!window.WebGLRenderingContext ? 'Supported' : 'No',
        webGL2: !!window.WebGL2RenderingContext ? 'Supported' : 'No',
        localStorage: typeof Storage !== 'undefined' ? 'Available' : 'No',
        indexedDB: typeof indexedDB !== 'undefined' ? 'Available' : 'No',
        clipboardAPI: navigator.clipboard ? 'Available' : 'No',
      },
      network: {
        connectionType: navigator.connection?.effectiveType || 'Not available',
        downlink: navigator.connection?.downlink ? `${navigator.connection.downlink} Mbps` : 'Not available',
        rtt: navigator.connection?.rtt ? `${navigator.connection.rtt} ms` : 'Not available',
        saveData: navigator.connection?.saveData ? 'Enabled' : 'Off',
        publicIP: 'Fetching...',
      },
    };

    setSystemInfo(info);

    // Non-blocking IP lookup with 3s timeout
    const controller = new AbortController();
    const tid = setTimeout(() => controller.abort(), 3000);
    fetch('https://api.ipify.org?format=json', { signal: controller.signal })
      .then((r) => r.json())
      .then((d) =>
        setSystemInfo((prev) => ({ ...prev, network: { ...(prev.network || info.network), publicIP: d.ip } }))
      )
      .catch(() =>
        setSystemInfo((prev) => ({ ...prev, network: { ...(prev.network || info.network), publicIP: 'Unable to fetch' } }))
      )
      .finally(() => clearTimeout(tid));

    if ('getBattery' in navigator) {
      navigator
        .getBattery()
        .then((b) =>
          setSystemInfo((prev) => ({
            ...prev,
            battery: {
              level: `${Math.round(b.level * 100)}%`,
              charging: b.charging ? 'Yes' : 'No',
            },
          }))
        )
        .catch(() =>
          setSystemInfo((prev) => ({ ...prev, battery: { error: 'Battery information unavailable' } }))
        );
    } else {
      setSystemInfo((prev) => ({ ...prev, battery: { error: 'Battery API not supported in this browser' } }));
    }
  }, []);

  useEffect(() => {
    collectSystemInfo();
    const onResize = () => {
      setSystemInfo((prev) =>
        prev.screen
          ? { ...prev, screen: { ...prev.screen, viewport: `${window.innerWidth} × ${window.innerHeight}` } }
          : prev
      );
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [collectSystemInfo]);

  const tabs = [
    { id: 'device', label: 'Device', icon: '📱' },
    { id: 'screen', label: 'Screen', icon: '🖥️' },
    { id: 'browser', label: 'Browser & GPU', icon: '🌐' },
    { id: 'network', label: 'Network', icon: '📡' },
    { id: 'battery', label: 'Battery', icon: '🔋' },
  ];

  const currentData = systemInfo[activeTab];
  const jsonReport = JSON.stringify(systemInfo, null, 2);

  return (
    <ToolPageWrapper
      title="💻 System Information & Diagnostics"
      description="Live browser, GPU, viewport, media-preference, and network diagnostics with JSON export"
    >
      <div className="space-y-5">
        <ToolTabs items={tabs} active={activeTab} onChange={setActiveTab} />

        {!currentData ? (
          <div className={`${TOOL_PANEL_CLASS} text-sm text-gray-500 dark:text-gray-400 animate-pulse`}>
            Collecting diagnostics...
          </div>
        ) : currentData.error ? (
          <div className={TOOL_ERROR_CLASS}>{currentData.error}</div>
        ) : (
          <div className="space-y-2.5">
            {Object.entries(currentData).map(([key, value]) => (
              <div key={key} className={`${TOOL_PANEL_CLASS} !p-3.5 flex justify-between items-center gap-4`}>
                <span className="text-gray-600 dark:text-gray-300 capitalize text-sm font-medium flex-shrink-0">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-gray-900 dark:text-white font-mono text-xs sm:text-sm truncate">
                    {String(value)}
                  </span>
                  <CopyButton text={String(value)} label="Copy" size="sm" />
                </div>
              </div>
            ))}
          </div>
        )}

        <ToolActionBar>
          <ToolButton onClick={collectSystemInfo}>🔄 Refresh Info</ToolButton>
          <CopyButton text={jsonReport} label="Copy JSON" />
          <ToolButton
            variant="secondary"
            onClick={() => downloadTextFile(jsonReport, `diagnostics-${Date.now()}.json`, 'application/json')}
          >
            Download Report
          </ToolButton>
        </ToolActionBar>

        <p className="text-xs text-gray-400">
          All hardware and browser diagnostics are read locally. Only the optional public IP lookup calls api.ipify.org.
        </p>
      </div>
    </ToolPageWrapper>
  );
}
