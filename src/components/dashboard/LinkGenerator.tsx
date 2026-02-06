"use client";
import { useState } from 'react';
import { apiService } from '../../services/api';
import { GeneratorParams } from '../../types';

export default function LinkGenerator() {
    const [formData, setFormData] = useState<GeneratorParams>({
        source: '',
        campaign_id: '',
        ad_id: '',
        lp: ''
    });
    const [generatedLink, setGeneratedLink] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const generateLink = () => {
        if (!formData.lp) return;
        setGeneratedLink(apiService.getTrackingUrl(formData));
    };

    return (
        <div className="card">
            <div className="card-title">
                <span>🔗</span> Tracking Link Generator
            </div>

            <div className="form-group">
                <label>Landing Page URL (Required)</label>
                <input
                    type="url"
                    name="lp"
                    placeholder="https://example.com/product"
                    className="form-input"
                    value={formData.lp}
                    onChange={handleChange}
                    suppressHydrationWarning
                />
            </div>

            <div className="form-group">
                <label>Traffic Source</label>
                <input
                    name="source"
                    placeholder="facebook, google, email"
                    className="form-input"
                    value={formData.source}
                    onChange={handleChange}
                    suppressHydrationWarning
                />
            </div>

            <div className="form-group">
                <label>Campaign ID</label>
                <input
                    name="campaign_id"
                    placeholder="summer_sale_2024"
                    className="form-input"
                    value={formData.campaign_id}
                    onChange={handleChange}
                    suppressHydrationWarning
                />
            </div>

            <div className="form-group">
                <label>Ad ID</label>
                <input
                    name="ad_id"
                    placeholder="banner_v1"
                    className="form-input"
                    value={formData.ad_id}
                    onChange={handleChange}
                    suppressHydrationWarning
                />
            </div>

            <button className="btn" onClick={generateLink} suppressHydrationWarning>Generate Tracking Link</button>

            {generatedLink && (
                <div className="result-box fade-in">
                    <label>Your Tracking Link</label>
                    <code onClick={() => navigator.clipboard.writeText(generatedLink)} title="Click to copy">
                        {generatedLink}
                    </code>
                </div>
            )}
        </div>
    );
}
