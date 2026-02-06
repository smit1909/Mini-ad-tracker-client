const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

class ApiService {
    private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
        const url = `${API_BASE_URL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        const response = await fetch(url, { ...options, headers });

        if (!response.ok) {
            // Handle non-JSON error responses (like 404 text/html)
            const text = await response.text();
            let errorMessage = `API Error: ${response.status} ${response.statusText}`;
            try {
                const errorData = JSON.parse(text);
                if (errorData.message) errorMessage = errorData.message;
            } catch {
                // response was not JSON, stick to statusText or body text
                if (text) errorMessage = text;
            }
            throw new Error(errorMessage);
        }

        // Some endpoints might return void or text, handle JSON parsing carefully
        try {
            const json = await response.json();
            // Automatically unwrap standard backend response envelope: { status, message, data }
            if (json && typeof json === 'object' && 'data' in json && 'status' in json) {
                return json.data as T;
            }
            return json as T;
        } catch {
            return {} as T;
        }
    }

    // Generate Link is logically a frontend operation, but if we had a shortener, we'd call API.
    // Here we just construct the URL, but checking server health is good.

    async getReports(source?: string): Promise<any> {
        const query = source ? `?source=${encodeURIComponent(source)}` : '';
        return this.request(`/report${query}`);
    }

    getTrackingUrl(params: { lp: string; source: string; campaign_id: string; ad_id: string }): string {
        const url = new URL(`${API_BASE_URL}/click`);
        if (params.lp) url.searchParams.append('lp', params.lp);
        if (params.source) url.searchParams.append('source', params.source);
        if (params.campaign_id) url.searchParams.append('campaign_id', params.campaign_id);
        if (params.ad_id) url.searchParams.append('ad_id', params.ad_id);
        return url.toString();
    }
}

export const apiService = new ApiService();
