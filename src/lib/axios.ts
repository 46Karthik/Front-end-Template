import axios, { AxiosRequestConfig } from 'axios';

// ─── Axios Instance ────────────────────────────────────────────────────────────

const axiosServices = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000/',
});

// ─── Request Interceptor ───────────────────────────────────────────────────────
// Attaches Authorization token from localStorage (SSR-safe: checks typeof window)

axiosServices.interceptors.request.use(
  async (config) => {
    // Guard: localStorage is only available in the browser
    if (typeof window === 'undefined') return config;

    const mobileToken   = localStorage.getItem('mobile_token');
    const localUserData = localStorage.getItem('UserData');
    

    // Priority 1: mobile token
    if (mobileToken) {
      config.headers['Authorization'] = `Bearer ${mobileToken}`;
      return config;
    }

    // No credentials at all → pass through
    if (!localUserData) return config;

    // console.log(localUserData)

    // Priority 2: regular user session token
    try {
      const userData    = JSON.parse(localUserData);
      // console.log(userData)
      const accessToken = userData?.access ?? userData?.access;
      if (accessToken) {
        // console.log(accessToken)
        config.headers['Authorization'] = `Bearer ${accessToken}`;
      }
    } catch {
      // Malformed JSON in localStorage — continue without header
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Response Interceptor ──────────────────────────────────────────────────────
// Handles 401 Unauthorized → clears session and redirects to login

axiosServices.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== 'undefined') {
      const status = error?.response?.status;
      const href   = window.location.href;

      if (
        status === 401 &&
        !href.includes('/login') &&
        !href.includes('/Reward')
      ) {
        localStorage.removeItem('UserData');
        localStorage.removeItem('mobile_token');
        window.location.href = '/';
      }
    }

    return Promise.reject(
      (error?.response && error.response.data) || 'Service error',
    );
  },
);

export default axiosServices;

// ─── SWR-compatible GET fetcher ────────────────────────────────────────────────
// Usage:  useSWR('/customers/', fetcher)
// Usage:  useSWR(['/customers/', { params: { page: 1 } }], fetcher)

export const fetcher = async (
  args: string | [string, AxiosRequestConfig?],
) => {
  const [url, config] = Array.isArray(args) ? args : [args, undefined];
  const res = await axiosServices.get(url, config);
  return res.data;
};

// ─── SWR-compatible POST fetcher ───────────────────────────────────────────────

export const fetcherPost = async (
  args: string | [string, Record<string, unknown>?],
) => {
  const [url, body] = Array.isArray(args) ? args : [args, undefined];
  const res = await axiosServices.post(url, body);
  return res.data;
};




// {
//     "id": "entities",
//     "label": "Reports",
//     "path": "/dashboard/entities",
//     "icon": "BusinessIcon"
//   },

//   {
//     "id": "projects",
//     "label": "Projects",
//     "path": "/dashboard/projects",
//     "icon": "ProjectsIcon"
//   },
//   {
//     "id": "analytics",
//     "label": "Analytics",
//     "path": "/dashboard/analytics",
//     "icon": "AnalyticsIcon"
//   },
//   {
//     "id": "settings",
//     "label": "Settings",
//     "path": "/dashboard/settings",
//     "icon": "SettingsIcon"
//   }