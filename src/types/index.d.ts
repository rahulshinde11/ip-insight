export interface IpDetails {
    ip: string;
    country_code: string;
    country_name: string;
    region_name: string;
    city_name: string;
    latitude: number;
    longitude: number;
    zip_code: string;
    time_zone: string;
    asn: number;
    asn_name: string;
    proxy: {
        is_proxy: boolean;
        proxy_type: string | null;
        proxy_country: string | null;
        detection_method: string;
        confidence: number | null;
    };
    timestamp: string;
    client_ip: string;
    queried_ip: string;
}

export interface TechInfo {
    frameworks: string[];
    server?: string;
    headers?: Record<string, string>;
}

export interface TabData {
    ipDetails?: IpDetails;
    techInfo?: TechInfo;
    isLoading: boolean;
    error?: string;
}
