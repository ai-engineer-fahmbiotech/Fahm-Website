
export interface NavLink {
  href: string;
  label: string;
}

export interface Service {
  title: string;
  summary: string;
  detail: string;
  badge?: string;
}

export interface WhyFahmItem {
  title: string;
  value?: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
