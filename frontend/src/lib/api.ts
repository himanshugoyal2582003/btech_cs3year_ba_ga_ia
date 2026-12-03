import type { Enquiry, EnquiryStatus, Industry, PaginatedResponse, Project } from './types';
import { FALLBACK_PROJECTS } from '@/content/studioData';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export class ApiError extends Error {
  status: number;
  code: string;
  details?: Array<{ path?: string; message?: string }>;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: Array<{ path?: string; message?: string }>
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<{ data: T; message?: string }> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    cache: 'no-store',
  });

  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    throw new ApiError(
      res.status,
      json?.error?.code || 'REQUEST_FAILED',
      json?.error?.message || 'Unable to complete request',
      json?.error?.details
    );
  }

  return { data: json.data as T, message: json.message };
}

export async function fetchProjects(params?: {
  industry?: Industry | 'ALL';
  featured?: boolean;
  search?: string;
  limit?: number;
  token?: string;
  includeUnpublished?: boolean;
}): Promise<PaginatedResponse<Project>> {
  const query = new URLSearchParams();
  if (params?.industry && params.industry !== 'ALL') query.set('industry', params.industry);
  if (params?.featured) query.set('featured', 'true');
  if (params?.search) query.set('search', params.search);
  if (params?.limit) query.set('limit', String(params.limit));
  if (params?.includeUnpublished) query.set('includeUnpublished', 'true');

  try {
    const qs = query.toString();
    const { data } = await request<PaginatedResponse<Project>>(`/projects${qs ? `?${qs}` : ''}`, {
      headers: params?.token ? { Authorization: `Bearer ${params.token}` } : undefined,
    });
    return data;
  } catch {
    // Graceful fallback to local sample data when API/MongoDB is offline
    let items = [...FALLBACK_PROJECTS];
    if (params?.industry && params.industry !== 'ALL') {
      items = items.filter((p) => p.industry === params.industry);
    }
    if (params?.featured) {
      items = items.filter((p) => p.featured);
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }
    return {
      items: items.slice(0, params?.limit || 20),
      page: 1,
      limit: params?.limit || 20,
      total: items.length,
      totalPages: 1,
    };
  }
}

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const { data } = await request<Project>(`/projects/${encodeURIComponent(slug)}`);
    return data;
  } catch {
    const idx = FALLBACK_PROJECTS.findIndex((p) => p.slug === slug);
    if (idx === -1) return null;
    const project = FALLBACK_PROJECTS[idx];
    const next = FALLBACK_PROJECTS[(idx + 1) % FALLBACK_PROJECTS.length];
    return {
      ...project,
      nextProject:
        next.slug !== project.slug
          ? {
              title: next.title,
              slug: next.slug,
              industry: next.industry,
              coverImage: next.coverImage,
            }
          : null,
    };
  }
}

export async function submitContact(payload: {
  name: string;
  email: string;
  company?: string;
  budget: string;
  service: string;
  timing?: string;
  message: string;
}) {
  return request<{ id: string }>('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function subscribeNewsletter(email: string) {
  return request<{ id: string }>('/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function adminLogin(email: string, password: string) {
  return request<{
    accessToken: string;
    user: { id: string; name: string; email: string; role: string };
  }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function adminCreateProject(token: string, payload: Partial<Project>) {
  return request<Project>('/projects', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function adminUpdateProject(token: string, id: string, payload: Partial<Project>) {
  return request<Project>(`/projects/${id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function adminDeleteProject(token: string, id: string) {
  return request<{ id: string }>(`/projects/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function adminFetchEnquiries(token: string, status?: EnquiryStatus | 'ALL') {
  const qs = status && status !== 'ALL' ? `?status=${status}` : '';
  return request<PaginatedResponse<Enquiry>>(`/enquiries${qs}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function adminUpdateEnquiryStatus(
  token: string,
  id: string,
  status: EnquiryStatus
) {
  return request<Enquiry>(`/enquiries/${id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status }),
  });
}

export async function sendAiChatMessage(
  messages: Array<{ role: 'user' | 'model'; text: string }>
) {
  return request<{
    reply: string;
    actionsTaken: Array<{ tool: string; result: Record<string, unknown> }>;
    suggestBookingForm?: boolean;
  }>('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ messages }),
  });
}
