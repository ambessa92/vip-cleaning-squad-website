import React, { useState, useEffect } from 'react';

interface AnalyticsEvent {
  event: string;
  properties: Record<string, any>;
  timestamp: string;
  sessionId: string;
}

export function AnalyticsDashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsEvent[]>([]);
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = () => {
    const data = JSON.parse(localStorage.getItem('vip_analytics') || '[]');
    setAnalytics(data);
    calculateStats(data);
  };

  const calculateStats = (data: AnalyticsEvent[]) => {
    const sessions = new Set(data.map(event => event.sessionId));
    const events = data.reduce((acc, event) => {
      acc[event.event] = (acc[event.event] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const funnel = {
      step1_started: data.filter(e => e.event === 'funnel_step_started' && e.properties.step === 1).length,
      step2_completed: data.filter(e => e.event === 'funnel_step_completed' && e.properties.step === 1).length,
      step3_completed: data.filter(e => e.event === 'funnel_step_completed' && e.properties.step === 2).length,
      step4_completed: data.filter(e => e.event === 'funnel_step_completed' && e.properties.step === 3).length,
      leads_captured: data.filter(e => e.event === 'lead_captured').length,
      price_viewed: data.filter(e => e.event === 'price_interaction' && e.properties.action === 'viewed').length,
      book_clicked: data.filter(e => e.event === 'price_interaction' && e.properties.action === 'book_clicked').length,
      call_clicked: data.filter(e => e.event === 'price_interaction' && e.properties.action === 'call_clicked').length,
    };

    const conversionRates = {
      step1_to_step2: funnel.step1_started > 0 ? (funnel.step2_completed / funnel.step1_started * 100).toFixed(1) : '0',
      step2_to_step3: funnel.step2_completed > 0 ? (funnel.step3_completed / funnel.step2_completed * 100).toFixed(1) : '0',
      step3_to_step4: funnel.step3_completed > 0 ? (funnel.step4_completed / funnel.step3_completed * 100).toFixed(1) : '0',
      price_to_action: funnel.price_viewed > 0 ? ((funnel.book_clicked + funnel.call_clicked) / funnel.price_viewed * 100).toFixed(1) : '0'
    };

    setStats({
      totalSessions: sessions.size,
      totalEvents: data.length,
      events,
      funnel,
      conversionRates
    });
  };

  const clearAnalytics = () => {
    localStorage.removeItem('vip_analytics');
    setAnalytics([]);
    setStats({});
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Lead Funnel Analytics</h1>
        <div className="space-x-4">
          <button
            onClick={loadAnalytics}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Refresh Data
          </button>
          <button
            onClick={clearAnalytics}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Clear Data
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Sessions</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalSessions || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Leads Captured</h3>
          <p className="text-3xl font-bold text-green-600">{stats.funnel?.leads_captured || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Prices Viewed</h3>
          <p className="text-3xl font-bold text-orange-600">{stats.funnel?.price_viewed || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Action Taken</h3>
          <p className="text-3xl font-bold text-purple-600">
            {(stats.funnel?.book_clicked || 0) + (stats.funnel?.call_clicked || 0)}
          </p>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Conversion Funnel</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="font-medium">Step 1: Service Type Selection</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-blue-600">{stats.funnel?.step1_started || 0}</span>
              <span className="text-gray-500 ml-2">visitors</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="font-medium">Step 2: Service Details</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-blue-600">{stats.funnel?.step2_completed || 0}</span>
              <span className="text-green-600 ml-2">({stats.conversionRates?.step1_to_step2}%)</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="font-medium">Step 3: Contact Information</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-blue-600">{stats.funnel?.step3_completed || 0}</span>
              <span className="text-green-600 ml-2">({stats.conversionRates?.step2_to_step3}%)</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-2 border-green-200">
            <span className="font-medium text-green-800">✅ LEADS CAPTURED</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-green-600">{stats.funnel?.leads_captured || 0}</span>
              <span className="text-green-600 ml-2">({stats.conversionRates?.step3_to_step4}%)</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="font-medium">Step 4: Price Viewed</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-orange-600">{stats.funnel?.price_viewed || 0}</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
            <span className="font-medium">Action Taken (Book/Call)</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-purple-600">
                {(stats.funnel?.book_clicked || 0) + (stats.funnel?.call_clicked || 0)}
              </span>
              <span className="text-purple-600 ml-2">({stats.conversionRates?.price_to_action}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Events</h2>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {analytics.slice(-20).reverse().map((event, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg text-sm">
              <div>
                <span className="font-medium">{event.event}</span>
                {event.properties.step && (
                  <span className="ml-2 text-gray-500">Step {event.properties.step}</span>
                )}
              </div>
              <span className="text-gray-500">
                {new Date(event.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
