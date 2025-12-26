// API Service Layer for BPJS Kesehatan Next.js Frontend
// Provides centralized API communication with the backend

// Use relative path - proxied through next.config.mjs to http://localhost:5189
const API_BASE_URL = '/api';

// Helper function untuk membuat header dengan authorization
const getAuthHeaders = () => {
    if (typeof window === 'undefined') return { 'Content-Type': 'application/json' };

    const token = localStorage.getItem('bpjs_token') || localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
};

// Helper function untuk handle response
const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
};

// Extract data from API response wrapper
const extractData = (result) => {
    return result.data || result;
};

// ============================================================================
// AUTH SERVICE
// ============================================================================
export const authService = {
    // Test API connection
    async test() {
        const response = await fetch(`${API_BASE_URL}/Auth/test`);
        return handleResponse(response);
    },

    // Login user
    async login(emailOrPhone, password, captchaToken = null) {
        const body = { emailOrPhone, password };
        if (captchaToken) body.captchaToken = captchaToken;

        const response = await fetch(`${API_BASE_URL}/Auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        return handleResponse(response);
    },

    // Register user
    async register(userData) {
        const response = await fetch(`${API_BASE_URL}/Auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return handleResponse(response);
    },

    // Create admin (development only)
    async createAdmin(adminData) {
        const response = await fetch(`${API_BASE_URL}/Auth/create-admin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(adminData)
        });
        return handleResponse(response);
    }
};

// ============================================================================
// BPJS SERVICE
// ============================================================================
export const bpjsService = {
    // Get all BPJS participants
    async getAll() {
        try {
            const response = await fetch(`${API_BASE_URL}/Bpjs`, {
                headers: getAuthHeaders()
            });
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            const data = extractData(result);

            if (Array.isArray(data)) {
                return data.map(item => ({
                    ...item,
                    statusPeserta: (item.statusPeserta || '').toUpperCase(),
                }));
            }
            return [];
        } catch (error) {
            console.error('Error in bpjsService.getAll:', error);
            return [];
        }
    },

    // Get BPJS by ID
    async getById(id) {
        const response = await fetch(`${API_BASE_URL}/Bpjs/${id}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Get BPJS by NIK
    async getByNik(nik) {
        const response = await fetch(`${API_BASE_URL}/Bpjs/nik/${nik}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            if (response.status === 404) {
                return null;
            }
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Create new BPJS participant
    async create(bpjsData) {
        const response = await fetch(`${API_BASE_URL}/Bpjs`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(bpjsData)
        });
        return handleResponse(response);
    },

    // Update BPJS participant
    async update(id, bpjsData) {
        const response = await fetch(`${API_BASE_URL}/Bpjs/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(bpjsData)
        });
        return handleResponse(response);
    },

    // Delete BPJS participant
    async delete(id) {
        const response = await fetch(`${API_BASE_URL}/Bpjs/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    },

    // Approve BPJS participant (Admin only)
    async approve(id) {
        const response = await fetch(`${API_BASE_URL}/Bpjs/${id}/approve`, {
            method: 'POST',
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    },

    // Deactivate BPJS participant (Admin only)
    async deactivate(id) {
        const response = await fetch(`${API_BASE_URL}/Bpjs/${id}/deactivate`, {
            method: 'POST',
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    }
};

// ============================================================================
// KTP/KK SERVICE
// ============================================================================
export const ktpService = {
    // Get all KTP/KK data
    async getAll() {
        const response = await fetch(`${API_BASE_URL}/KtpKk`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Get KTP/KK by NIK
    async getByNik(nik) {
        const response = await fetch(`${API_BASE_URL}/KtpKk/${nik}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Create KTP/KK data
    async create(ktpData) {
        const response = await fetch(`${API_BASE_URL}/KtpKk`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(ktpData)
        });
        return handleResponse(response);
    },

    // Update KTP/KK data
    async update(nik, ktpData) {
        const response = await fetch(`${API_BASE_URL}/KtpKk/${nik}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(ktpData)
        });
        return handleResponse(response);
    },

    // Delete KTP/KK data
    async delete(nik) {
        const response = await fetch(`${API_BASE_URL}/KtpKk/${nik}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    }
};

// ============================================================================
// PEMBAYARAN SERVICE
// ============================================================================
export const pembayaranService = {
    // Get all payments
    async getAll() {
        const response = await fetch(`${API_BASE_URL}/Pembayaran`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Get payment by ID
    async getById(id) {
        const response = await fetch(`${API_BASE_URL}/Pembayaran/${id}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Create new payment
    async create(paymentData) {
        const response = await fetch(`${API_BASE_URL}/Pembayaran`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(paymentData)
        });
        return handleResponse(response);
    },

    // Update payment
    async update(id, paymentData) {
        const response = await fetch(`${API_BASE_URL}/Pembayaran/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(paymentData)
        });
        return handleResponse(response);
    },

    // Delete payment
    async delete(id) {
        const response = await fetch(`${API_BASE_URL}/Pembayaran/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    }
};

// ============================================================================
// DASHBOARD SERVICE
// ============================================================================
export const dashboardService = {
    // Get dashboard statistics
    async getStats() {
        try {
            const [bpjsDataRaw, pembayaranDataRaw] = await Promise.all([
                bpjsService.getAll(),
                pembayaranService.getAll().catch(() => [])
            ]);

            const bpjsData = Array.isArray(bpjsDataRaw) ? bpjsDataRaw : [];
            const pembayaranData = Array.isArray(pembayaranDataRaw) ? pembayaranDataRaw : [];

            const totalPeserta = bpjsData.length;
            const pesertaAktif = bpjsData.filter(p => p.statusPeserta === 'AKTIF').length;
            const pesertaPending = bpjsData.filter(p => p.statusPeserta === 'PENDING').length;

            const totalPembayaran = pembayaranData.length;
            const pembayaranLunas = pembayaranData.filter(p => p.statusPembayaran === 'LUNAS').length;
            const totalNilaiPembayaran = pembayaranData
                .filter(p => p.statusPembayaran === 'LUNAS')
                .reduce((sum, p) => sum + (p.jumlah || 0), 0);

            return {
                totalPeserta,
                pesertaAktif,
                pesertaPending,
                totalPembayaran,
                pembayaranLunas,
                totalNilaiPembayaran,
                faskesAktif: 1247
            };
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
            return {
                totalPeserta: 0,
                pesertaAktif: 0,
                pesertaPending: 0,
                totalPembayaran: 0,
                pembayaranLunas: 0,
                totalNilaiPembayaran: 0,
                faskesAktif: 0
            };
        }
    }
};

// ============================================================================
// FASKES SERVICE
// ============================================================================
export const faskesService = {
    // Get all faskes
    async getAll() {
        const response = await fetch(`${API_BASE_URL}/Faskes`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Get faskes by ID
    async getById(id) {
        const response = await fetch(`${API_BASE_URL}/Faskes/${id}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Search faskes
    async search(query) {
        const response = await fetch(`${API_BASE_URL}/Faskes/search?query=${encodeURIComponent(query)}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    }
};

// ============================================================================
// KLAIM SERVICE
// ============================================================================
export const klaimService = {
    // Get all klaim
    async getAll(filters = {}) {
        const params = new URLSearchParams();
        if (filters.status) params.append('status', filters.status);
        if (filters.idFaskes) params.append('idFaskes', filters.idFaskes);
        if (filters.idBpjs) params.append('idBpjs', filters.idBpjs);

        const url = `${API_BASE_URL}/Klaim${params.toString() ? '?' + params.toString() : ''}`;
        const response = await fetch(url, {
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    },

    // Get klaim by ID
    async getById(id) {
        const response = await fetch(`${API_BASE_URL}/Klaim/${id}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Create new klaim
    async create(klaimData) {
        const response = await fetch(`${API_BASE_URL}/Klaim`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(klaimData)
        });
        return handleResponse(response);
    },

    // Update klaim
    async update(id, klaimData) {
        const response = await fetch(`${API_BASE_URL}/Klaim/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(klaimData)
        });
        return handleResponse(response);
    },

    // Approve klaim
    async approve(id, biayaDisetujui) {
        const response = await fetch(`${API_BASE_URL}/Klaim/${id}/approve`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(biayaDisetujui)
        });
        return handleResponse(response);
    },

    // Deny klaim
    async deny(id, catatan) {
        const response = await fetch(`${API_BASE_URL}/Klaim/${id}/deny`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(catatan)
        });
        return handleResponse(response);
    }
};

// ============================================================================
// ADUAN SERVICE
// ============================================================================
export const aduanService = {
    // Get all aduan
    async getAll(status = null) {
        const url = status
            ? `${API_BASE_URL}/Aduan?status=${status}`
            : `${API_BASE_URL}/Aduan`;
        const response = await fetch(url, {
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    },

    // Get aduan by ID
    async getById(id) {
        const response = await fetch(`${API_BASE_URL}/Aduan/${id}`, {
            headers: getAuthHeaders()
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        return extractData(result);
    },

    // Create new aduan
    async create(aduanData) {
        const response = await fetch(`${API_BASE_URL}/Aduan`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(aduanData)
        });
        return handleResponse(response);
    },

    // Update aduan
    async update(id, aduanData) {
        const response = await fetch(`${API_BASE_URL}/Aduan/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(aduanData)
        });
        return handleResponse(response);
    },

    // Change status aduan
    async changeStatus(id, status) {
        const response = await fetch(`${API_BASE_URL}/Aduan/${id}/status?status=${status}`, {
            method: 'POST',
            headers: getAuthHeaders()
        });
        return handleResponse(response);
    }
};

// Default export with all services
export default {
    authService,
    bpjsService,
    ktpService,
    pembayaranService,
    dashboardService,
    faskesService,
    klaimService,
    aduanService,
};
