export interface ReportData {
    campaign_id: string;
    total_clicks: string;
    total_conversions: string;
    total_revenue: string;
}

export interface GeneratorParams {
    lp: string;
    source: string;
    campaign_id: string;
    ad_id: string;
}
