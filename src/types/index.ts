export enum UserRole {
  STUDENT = 'student',
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
  FINANCE = 'finance',
}

export enum DocumentStatus {
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
}

export enum PaymentStatus {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed',
}

export enum PaymentType {
  ONE_TIME = 'one_time',
  SUBSCRIPTION = 'subscription',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  universityId?: string;
}

export interface University {
  id: string;
  name: string;
  location: string;
  studentCount: number;
  adminCount: number;
  revenue: number;
  status: 'active' | 'inactive';
  logo?: string;
}

export interface Student extends User {
  studentId: string;
  major: string;
  enrollmentYear: number;
}

export interface Payment {
  id: string;
  studentId: string;
  universityId: string;
  amount: number;
  currency: string;
  description: string;
  status: PaymentStatus;
  type: PaymentType;
  date: string;
  receiptUrl?: string;
}

export interface Subscription {
  id: string;
  studentId: string;
  planName: string;
  amount: number;
  interval: 'monthly' | 'yearly';
  nextBillingDate: string;
  status: 'active' | 'canceled' | 'past_due';
}

export interface Document {
  id: string;
  studentId: string;
  universityId: string;
  name: string;
  type: string;
  uploadDate: string;
  status: DocumentStatus;
  fileUrl: string;
  notes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export enum TicketStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
}

export enum TicketPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  instructor: string;
  schedule: string;
  capacity: number;
  enrolled: number;
  description: string;
  syllabusUrl?: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  semester: string;
  status: 'active' | 'completed' | 'dropped';
  grade?: string;
  enrollmentDate: string;
}

export interface Ticket {
  id: string;
  studentId: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminMessage {
  id: string;
  senderId: string;
  universityId: string;
  recipientIds: string[]; // Array of user IDs or 'all_students', 'all_staff'
  subject: string;
  body: string;
  sentAt: string;
  type: 'email' | 'in_app' | 'sms';
  status: 'sent' | 'scheduled' | 'draft';
}