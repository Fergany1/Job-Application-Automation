import { Interface } from "node:readline";

export interface PersonalInfo {
    fullName: string;
    jobTitle: string;
    location: string;
    phone: string;
    email: string;
    linkedIn?: string;
    github?: string
}

export interface ProfessionalInfo {
    roles: string[];
    skills: object[];
    yearsOfExperience: number;
}

export interface UserProfile {
    personal: PersonalInfo;
    professional: ProfessionalInfo;
}

export type ApplicationStatus = 
    | 'discovered'
    | 'submitted'
    | 'rejected'
    | 'pending-review'
    | 'interview'
    | 'failed'

export interface JobApplication {
    id: string;
    company: string;
    position: string;
    status: ApplicationStatus;
    jobUrl: string;
    platform: string;
    appliedAt?: string;
    notes?: string;
}

export interface FromFields {
    name: string;
    label: string;
    type: string;
    required: string;
    options?: string;
}

export interface FieldMapping {
    fileName: string
    profileKey?: string
    answer?: string
    confidence: number
}