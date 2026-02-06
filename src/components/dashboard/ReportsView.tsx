"use client";
import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../../services/api';
import { ReportData } from '../../types';

export default function ReportsView() {
    const [data, setData] = useState<ReportData[]>([]);
    const [sourceFilter, setSourceFilter] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchReport = useCallback(async () => {
        setLoading(true);
        try {
            const reportData = await apiService.getReports(sourceFilter);
            setData(reportData);
        } catch (err) {
            console.error("Failed to fetch report", err);
        } finally {
            setLoading(false);
        }
    }, [sourceFilter]);

    useEffect(() => {
        fetchReport();
    }, [fetchReport]);

    return (
        <div className="card">
            <div className="card-title">
                Campaign Performance
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                        placeholder="Filter by Source (e.g. facebook)"
                        className="form-input"
                        value={sourceFilter}
                        onChange={(e) => setSourceFilter(e.target.value)}
                        suppressHydrationWarning
                    />
                    <button className="btn" style={{ width: 'auto', whiteSpace: 'nowrap' }} onClick={fetchReport} suppressHydrationWarning>
                        Refresh
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="loading-state">Loading data...</div>
            ) : data.length === 0 ? (
                <div className="empty-state">No data found for this source.</div>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Campaign</th>
                                <th>Clicks</th>
                                <th>Conversions</th>
                                <th>Revenue</th>
                                <th>CR %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, idx) => {
                                const clicks = parseInt(row.total_clicks);
                                const conv = parseInt(row.total_conversions);
                                const rev = parseFloat(row.total_revenue);
                                const cr = clicks > 0 ? ((conv / clicks) * 100).toFixed(2) : '0.00';

                                return (
                                    <tr key={idx} className="table-row">
                                        <td style={{ fontWeight: 500 }}>{row.campaign_id || '(No Campaign)'}</td>
                                        <td>{clicks.toLocaleString()}</td>
                                        <td>{conv.toLocaleString()}</td>
                                        <td style={{ color: 'var(--success)', fontWeight: 600 }}>${rev.toFixed(2)}</td>
                                        <td>{cr}%</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
