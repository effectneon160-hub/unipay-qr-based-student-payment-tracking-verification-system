import {
  UserRole,
  DocumentStatus,
  PaymentStatus,
  PaymentType,
  University,
  Student,
  Payment,
  Document,
  Notification,
  Subscription,
  User,
  Course,
  Enrollment,
  Ticket,
  TicketStatus,
  TicketPriority,
  AdminMessage } from
'../types';

export interface QRVerificationLog {
  id: string;
  receiptId: string;
  paymentId: string;
  universityId: string;
  scannedAt: string;
  scannedByIp: string;
  deviceInfo: string;
  status: 'valid' | 'invalid';
}

export const mockUniversities: University[] = [
{
  id: 'u1',
  name: 'Stanford University',
  location: 'Stanford, CA',
  studentCount: 16424,
  adminCount: 12,
  revenue: 1250000,
  status: 'active'
},
{
  id: 'u2',
  name: 'Massachusetts Institute of Technology',
  location: 'Cambridge, MA',
  studentCount: 11520,
  adminCount: 8,
  revenue: 980000,
  status: 'active'
},
{
  id: 'u3',
  name: 'Harvard University',
  location: 'Cambridge, MA',
  studentCount: 23731,
  adminCount: 15,
  revenue: 2100000,
  status: 'active'
}];


export const mockUsers: User[] = [
{
  id: 'su1',
  name: 'Alex Super',
  email: 'superadmin@demo.com',
  role: UserRole.SUPERADMIN,
  avatar: 'https://i.pravatar.cc/150?u=su1'
},
{
  id: 'a1',
  name: 'Sarah Admin',
  email: 'admin@demo.com',
  role: UserRole.ADMIN,
  universityId: 'u1',
  avatar: 'https://i.pravatar.cc/150?u=a1'
},
{
  id: 'a2',
  name: 'David Chen',
  email: 'admin@mit.com',
  role: UserRole.ADMIN,
  universityId: 'u2',
  avatar: 'https://i.pravatar.cc/150?u=a2'
},
{
  id: 'a3',
  name: 'Maria Garcia',
  email: 'admin@harvard.com',
  role: UserRole.ADMIN,
  universityId: 'u3',
  avatar: 'https://i.pravatar.cc/150?u=a3'
},
{
  id: 'f1',
  name: 'Rachel Finance',
  email: 'finance@demo.com',
  role: UserRole.FINANCE,
  universityId: 'u1',
  avatar: 'https://i.pravatar.cc/150?u=f1'
},
{
  id: 'f2',
  name: 'Tom Treasurer',
  email: 'finance@mit.com',
  role: UserRole.FINANCE,
  universityId: 'u2',
  avatar: 'https://i.pravatar.cc/150?u=f2'
},
{
  id: 's1',
  name: 'John Doe',
  email: 'student@demo.com',
  role: UserRole.STUDENT,
  universityId: 'u1',
  avatar: 'https://i.pravatar.cc/150?u=s1'
},
{
  id: 's2',
  name: 'Jane Smith',
  email: 'jane@demo.com',
  role: UserRole.STUDENT,
  universityId: 'u1',
  avatar: 'https://i.pravatar.cc/150?u=s2'
},
{
  id: 's3',
  name: 'Michael Johnson',
  email: 'michael@demo.com',
  role: UserRole.STUDENT,
  universityId: 'u2',
  avatar: 'https://i.pravatar.cc/150?u=s3'
},
{
  id: 's4',
  name: 'Emily Davis',
  email: 'emily@stanford.edu',
  role: UserRole.STUDENT,
  universityId: 'u1',
  avatar: 'https://i.pravatar.cc/150?u=s4'
},
{
  id: 's5',
  name: 'Robert Wilson',
  email: 'robert@stanford.edu',
  role: UserRole.STUDENT,
  universityId: 'u1',
  avatar: 'https://i.pravatar.cc/150?u=s5'
},
{
  id: 's6',
  name: 'Lisa Anderson',
  email: 'lisa@mit.edu',
  role: UserRole.STUDENT,
  universityId: 'u2',
  avatar: 'https://i.pravatar.cc/150?u=s6'
},
{
  id: 's7',
  name: 'James Taylor',
  email: 'james@mit.edu',
  role: UserRole.STUDENT,
  universityId: 'u2',
  avatar: 'https://i.pravatar.cc/150?u=s7'
},
{
  id: 's8',
  name: 'Amanda Martinez',
  email: 'amanda@harvard.edu',
  role: UserRole.STUDENT,
  universityId: 'u3',
  avatar: 'https://i.pravatar.cc/150?u=s8'
},
{
  id: 's9',
  name: 'Christopher Lee',
  email: 'chris@harvard.edu',
  role: UserRole.STUDENT,
  universityId: 'u3',
  avatar: 'https://i.pravatar.cc/150?u=s9'
},
{
  id: 's10',
  name: 'Jessica Brown',
  email: 'jessica@harvard.edu',
  role: UserRole.STUDENT,
  universityId: 'u3',
  avatar: 'https://i.pravatar.cc/150?u=s10'
},
{
  id: 's11',
  name: 'Daniel Kim',
  email: 'daniel@stanford.edu',
  role: UserRole.STUDENT,
  universityId: 'u1',
  avatar: 'https://i.pravatar.cc/150?u=s11'
}];


export const mockStudents: Student[] = [
{
  ...mockUsers[4],
  studentId: 'STU-2023-001',
  major: 'Computer Science',
  enrollmentYear: 2023
} as Student,
{
  ...mockUsers[5],
  studentId: 'STU-2023-002',
  major: 'Business Administration',
  enrollmentYear: 2023
} as Student,
{
  ...mockUsers[6],
  studentId: 'STU-2022-105',
  major: 'Mechanical Engineering',
  enrollmentYear: 2022
} as Student,
{
  ...mockUsers[7],
  studentId: 'STU-2021-042',
  major: 'Biology',
  enrollmentYear: 2021
} as Student,
{
  ...mockUsers[8],
  studentId: 'STU-2024-011',
  major: 'Economics',
  enrollmentYear: 2024
} as Student,
{
  ...mockUsers[9],
  studentId: 'STU-2022-088',
  major: 'Physics',
  enrollmentYear: 2022
} as Student,
{
  ...mockUsers[10],
  studentId: 'STU-2023-112',
  major: 'Mathematics',
  enrollmentYear: 2023
} as Student,
{
  ...mockUsers[11],
  studentId: 'STU-2021-099',
  major: 'History',
  enrollmentYear: 2021
} as Student,
{
  ...mockUsers[12],
  studentId: 'STU-2024-005',
  major: 'Political Science',
  enrollmentYear: 2024
} as Student,
{
  ...mockUsers[13],
  studentId: 'STU-2022-076',
  major: 'Psychology',
  enrollmentYear: 2022
} as Student,
{
  ...mockUsers[14],
  studentId: 'STU-2023-055',
  major: 'Chemistry',
  enrollmentYear: 2023
} as Student];


export const mockPayments: Payment[] = [
{
  id: 'p1',
  studentId: 's1',
  universityId: 'u1',
  amount: 15000,
  currency: 'USD',
  description: 'Fall 2023 Tuition',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2023-08-15T10:30:00Z',
  receiptUrl: '#'
},
{
  id: 'p2',
  studentId: 's1',
  universityId: 'u1',
  amount: 500,
  currency: 'USD',
  description: 'Library Fee',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2023-09-01T14:20:00Z',
  receiptUrl: '#'
},
{
  id: 'p3',
  studentId: 's1',
  universityId: 'u1',
  amount: 1200,
  currency: 'USD',
  description: 'Housing Deposit',
  status: PaymentStatus.PENDING,
  type: PaymentType.ONE_TIME,
  date: '2023-10-10T09:15:00Z'
},
{
  id: 'p4',
  studentId: 's2',
  universityId: 'u1',
  amount: 15000,
  currency: 'USD',
  description: 'Fall 2023 Tuition',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2023-08-16T11:00:00Z',
  receiptUrl: '#'
},
{
  id: 'p5',
  studentId: 's3',
  universityId: 'u2',
  amount: 18000,
  currency: 'USD',
  description: 'Fall 2023 Tuition',
  status: PaymentStatus.FAILED,
  type: PaymentType.ONE_TIME,
  date: '2023-08-20T16:45:00Z'
},
{
  id: 'p6',
  studentId: 's4',
  universityId: 'u1',
  amount: 15000,
  currency: 'USD',
  description: 'Fall 2023 Tuition',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2023-08-10T09:00:00Z',
  receiptUrl: '#'
},
{
  id: 'p7',
  studentId: 's5',
  universityId: 'u1',
  amount: 7500,
  currency: 'USD',
  description: 'Spring 2024 Tuition (Partial)',
  status: PaymentStatus.PENDING,
  type: PaymentType.ONE_TIME,
  date: '2024-01-05T14:30:00Z'
},
{
  id: 'p8',
  studentId: 's6',
  universityId: 'u2',
  amount: 18000,
  currency: 'USD',
  description: 'Fall 2023 Tuition',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2023-08-12T11:15:00Z',
  receiptUrl: '#'
},
{
  id: 'p9',
  studentId: 's7',
  universityId: 'u2',
  amount: 250,
  currency: 'USD',
  description: 'Lab Equipment Fee',
  status: PaymentStatus.FAILED,
  type: PaymentType.ONE_TIME,
  date: '2023-09-15T10:00:00Z'
},
{
  id: 'p10',
  studentId: 's8',
  universityId: 'u3',
  amount: 25000,
  currency: 'USD',
  description: 'Fall 2023 Tuition',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2023-08-05T08:45:00Z',
  receiptUrl: '#'
},
{
  id: 'p11',
  studentId: 's9',
  universityId: 'u3',
  amount: 12500,
  currency: 'USD',
  description: 'Spring 2024 Tuition (Installment 1)',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2024-01-10T13:20:00Z',
  receiptUrl: '#'
},
{
  id: 'p12',
  studentId: 's10',
  universityId: 'u3',
  amount: 50,
  currency: 'USD',
  description: 'Student Union Fee',
  status: PaymentStatus.PENDING,
  type: PaymentType.ONE_TIME,
  date: '2023-10-01T09:00:00Z'
},
{
  id: 'p13',
  studentId: 's11',
  universityId: 'u1',
  amount: 15000,
  currency: 'USD',
  description: 'Fall 2023 Tuition',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.ONE_TIME,
  date: '2023-08-18T15:30:00Z',
  receiptUrl: '#'
},
{
  id: 'p14',
  studentId: 's4',
  universityId: 'u1',
  amount: 100,
  currency: 'USD',
  description: 'Parking Permit',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.SUBSCRIPTION,
  date: '2023-09-01T08:00:00Z',
  receiptUrl: '#'
},
{
  id: 'p15',
  studentId: 's8',
  universityId: 'u3',
  amount: 600,
  currency: 'USD',
  description: 'Premium Meal Plan',
  status: PaymentStatus.SUCCESS,
  type: PaymentType.SUBSCRIPTION,
  date: '2023-08-25T12:00:00Z',
  receiptUrl: '#'
}];


export const mockQRVerificationLogs: QRVerificationLog[] = [
{
  id: 'v1',
  receiptId: 'RCP-P1-4829',
  paymentId: 'p1',
  universityId: 'u1',
  scannedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
  scannedByIp: '192.168.1.45',
  deviceInfo: 'Mobile Safari / iOS',
  status: 'valid'
},
{
  id: 'v2',
  receiptId: 'RCP-P2-9182',
  paymentId: 'p2',
  universityId: 'u1',
  scannedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
  scannedByIp: '10.0.0.12',
  deviceInfo: 'Chrome / Windows',
  status: 'valid'
},
{
  id: 'v3',
  receiptId: 'RCP-FAKE-9999',
  paymentId: 'unknown',
  universityId: 'u1',
  scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  scannedByIp: '172.16.0.5',
  deviceInfo: 'Firefox / Android',
  status: 'invalid'
},
{
  id: 'v4',
  receiptId: 'RCP-P10-1122',
  paymentId: 'p10',
  universityId: 'u3',
  scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
  scannedByIp: '192.168.1.100',
  deviceInfo: 'Safari / macOS',
  status: 'valid'
},
{
  id: 'v5',
  receiptId: 'RCP-P8-5544',
  paymentId: 'p8',
  universityId: 'u2',
  scannedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
  scannedByIp: '10.0.0.50',
  deviceInfo: 'Chrome / iOS',
  status: 'valid'
}];


export const mockSubscriptions: Subscription[] = [
{
  id: 'sub1',
  studentId: 's1',
  planName: 'Meal Plan - Premium',
  amount: 450,
  interval: 'monthly',
  nextBillingDate: '2023-11-01T00:00:00Z',
  status: 'active'
},
{
  id: 'sub2',
  studentId: 's2',
  planName: 'Gym Membership',
  amount: 50,
  interval: 'monthly',
  nextBillingDate: '2023-11-05T00:00:00Z',
  status: 'active'
},
{
  id: 'sub3',
  studentId: 's4',
  planName: 'Parking Permit',
  amount: 100,
  interval: 'monthly',
  nextBillingDate: '2023-11-01T00:00:00Z',
  status: 'active'
},
{
  id: 'sub4',
  studentId: 's8',
  planName: 'Premium Meal Plan',
  amount: 600,
  interval: 'monthly',
  nextBillingDate: '2023-11-25T00:00:00Z',
  status: 'active'
},
{
  id: 'sub5',
  studentId: 's10',
  planName: 'Software License Bundle',
  amount: 25,
  interval: 'monthly',
  nextBillingDate: '2023-11-15T00:00:00Z',
  status: 'past_due'
}];


export const mockDocuments: Document[] = [
{
  id: 'd1',
  studentId: 's1',
  universityId: 'u1',
  name: 'High School Transcript.pdf',
  type: 'Transcript',
  uploadDate: '2023-07-10T08:00:00Z',
  status: DocumentStatus.VERIFIED,
  fileUrl: '#'
},
{
  id: 'd2',
  studentId: 's1',
  universityId: 'u1',
  name: 'Passport_Copy.jpg',
  type: 'ID Proof',
  uploadDate: '2023-07-12T10:30:00Z',
  status: DocumentStatus.VERIFIED,
  fileUrl: '#'
},
{
  id: 'd3',
  studentId: 's1',
  universityId: 'u1',
  name: 'Medical_Clearance.pdf',
  type: 'Health Record',
  uploadDate: '2023-10-05T14:20:00Z',
  status: DocumentStatus.PENDING,
  fileUrl: '#'
},
{
  id: 'd4',
  studentId: 's2',
  universityId: 'u1',
  name: 'Previous_Degree.pdf',
  type: 'Certificate',
  uploadDate: '2023-08-01T09:15:00Z',
  status: DocumentStatus.REJECTED,
  fileUrl: '#',
  notes: 'Document is blurry. Please re-upload.'
},
{
  id: 'd5',
  studentId: 's3',
  universityId: 'u2',
  name: 'Visa_Document.pdf',
  type: 'Immigration',
  uploadDate: '2023-08-15T11:45:00Z',
  status: DocumentStatus.PENDING,
  fileUrl: '#'
},
{
  id: 'd6',
  studentId: 's4',
  universityId: 'u1',
  name: 'Immunization_Record.pdf',
  type: 'Health Record',
  uploadDate: '2023-07-20T10:00:00Z',
  status: DocumentStatus.VERIFIED,
  fileUrl: '#'
},
{
  id: 'd7',
  studentId: 's5',
  universityId: 'u1',
  name: 'Drivers_License.jpg',
  type: 'ID Proof',
  uploadDate: '2023-08-05T14:30:00Z',
  status: DocumentStatus.PENDING,
  fileUrl: '#'
},
{
  id: 'd8',
  studentId: 's6',
  universityId: 'u2',
  name: 'Bachelors_Transcript.pdf',
  type: 'Transcript',
  uploadDate: '2023-06-15T09:15:00Z',
  status: DocumentStatus.VERIFIED,
  fileUrl: '#'
},
{
  id: 'd9',
  studentId: 's7',
  universityId: 'u2',
  name: 'Financial_Affidavit.pdf',
  type: 'Immigration',
  uploadDate: '2023-07-01T11:00:00Z',
  status: DocumentStatus.REJECTED,
  fileUrl: '#',
  notes: 'Missing signature on page 2.'
},
{
  id: 'd10',
  studentId: 's8',
  universityId: 'u3',
  name: 'National_ID.png',
  type: 'ID Proof',
  uploadDate: '2023-07-10T16:45:00Z',
  status: DocumentStatus.VERIFIED,
  fileUrl: '#'
},
{
  id: 'd11',
  studentId: 's9',
  universityId: 'u3',
  name: 'Recommendation_Letter.pdf',
  type: 'Certificate',
  uploadDate: '2023-08-20T10:30:00Z',
  status: DocumentStatus.PENDING,
  fileUrl: '#'
},
{
  id: 'd12',
  studentId: 's10',
  universityId: 'u3',
  name: 'Health_Insurance.pdf',
  type: 'Health Record',
  uploadDate: '2023-09-05T13:20:00Z',
  status: DocumentStatus.VERIFIED,
  fileUrl: '#'
},
{
  id: 'd13',
  studentId: 's11',
  universityId: 'u1',
  name: 'Transfer_Credits.pdf',
  type: 'Transcript',
  uploadDate: '2023-07-25T09:00:00Z',
  status: DocumentStatus.PENDING,
  fileUrl: '#'
}];


export const mockNotifications: Notification[] = [
{
  id: 'n1',
  userId: 's1',
  title: 'Payment Successful',
  message: 'Your payment of $15,000 for Fall 2023 Tuition was successful.',
  date: '2023-08-15T10:35:00Z',
  read: true,
  type: 'success'
},
{
  id: 'n2',
  userId: 's1',
  title: 'Document Verified',
  message: 'Your High School Transcript has been verified.',
  date: '2023-07-15T09:00:00Z',
  read: true,
  type: 'success'
},
{
  id: 'n3',
  userId: 's1',
  title: 'Action Required',
  message: 'Your Housing Deposit payment is pending.',
  date: '2023-10-10T09:20:00Z',
  read: false,
  type: 'warning'
},
{
  id: 'n4',
  userId: 'a1',
  title: 'New Document Uploaded',
  message: 'John Doe uploaded Medical_Clearance.pdf',
  date: '2023-10-05T14:25:00Z',
  read: false,
  type: 'info'
},
{
  id: 'n5',
  userId: 'a1',
  title: 'Payment Failed',
  message: 'Payment of $18,000 by Michael Johnson failed.',
  date: '2023-08-20T16:50:00Z',
  read: false,
  type: 'error'
},
{
  id: 'n6',
  userId: 's4',
  title: 'Welcome to UniPay',
  message: 'Your account has been successfully created.',
  date: '2023-07-01T09:00:00Z',
  read: true,
  type: 'info'
},
{
  id: 'n7',
  userId: 's7',
  title: 'Document Rejected',
  message:
  'Your Financial Affidavit was rejected. Please review the notes and re-upload.',
  date: '2023-07-05T14:00:00Z',
  read: false,
  type: 'error'
},
{
  id: 'n8',
  userId: 'a2',
  title: 'High Volume Alert',
  message: 'There are 15 pending document verifications in your queue.',
  date: '2023-08-01T08:30:00Z',
  read: false,
  type: 'warning'
},
{
  id: 'n9',
  userId: 'a3',
  title: 'Large Payment Received',
  message: 'A payment of $25,000 was received from Amanda Martinez.',
  date: '2023-08-05T09:00:00Z',
  read: true,
  type: 'success'
},
{
  id: 'n10',
  userId: 'su1',
  title: 'System Update',
  message: 'Platform maintenance scheduled for Sunday at 2 AM EST.',
  date: '2023-10-15T10:00:00Z',
  read: false,
  type: 'info'
},
{
  id: 'n11',
  userId: 's10',
  title: 'Subscription Past Due',
  message: 'Your Software License Bundle subscription is past due.',
  date: '2023-11-16T08:00:00Z',
  read: false,
  type: 'error'
}];


// Helper functions
export const getStudentById = (id: string) =>
mockStudents.find((s) => s.id === id);
export const getUniversityById = (id: string) =>
mockUniversities.find((u) => u.id === id);
export const getPaymentsByStudent = (studentId: string) =>
mockPayments.filter((p) => p.studentId === studentId);
export const getDocumentsByStudent = (studentId: string) =>
mockDocuments.filter((d) => d.studentId === studentId);
export const getNotificationsByUser = (userId: string) =>
mockNotifications.filter((n) => n.userId === userId);
export const getPaymentsByUniversity = (universityId: string) =>
mockPayments.filter((p) => p.universityId === universityId);
export const getDocumentsByUniversity = (universityId: string) =>
mockDocuments.filter((d) => d.universityId === universityId);
export const getStudentsByUniversity = (universityId: string) =>
mockStudents.filter((s) => s.universityId === universityId);
export const getUsersByUniversity = (universityId: string) =>
mockUsers.filter((u) => u.universityId === universityId);
export const getAllAdmins = () =>
mockUsers.filter((u) => u.role === UserRole.ADMIN);
export const getUserById = (id: string) => mockUsers.find((u) => u.id === id);

export const mockCourses: Course[] = [
{
  id: 'c1',
  code: 'CS101',
  name: 'Introduction to Computer Science',
  credits: 3,
  instructor: 'Dr. Alan Turing',
  schedule: 'Mon/Wed 10:00 AM - 11:30 AM',
  capacity: 150,
  enrolled: 145,
  description:
  'An introduction to programming and computer science principles using Python.',
  syllabusUrl: '#'
},
{
  id: 'c2',
  code: 'MATH201',
  name: 'Calculus II',
  credits: 4,
  instructor: 'Prof. Isaac Newton',
  schedule: 'Tue/Thu 1:00 PM - 2:45 PM',
  capacity: 100,
  enrolled: 98,
  description:
  'Advanced calculus covering integration techniques, sequences, and series.',
  syllabusUrl: '#'
},
{
  id: 'c3',
  code: 'ENG105',
  name: 'Academic Writing',
  credits: 3,
  instructor: 'Dr. Virginia Woolf',
  schedule: 'Mon/Wed/Fri 9:00 AM - 9:50 AM',
  capacity: 30,
  enrolled: 30,
  description:
  'Develop critical reading and writing skills for academic success.',
  syllabusUrl: '#'
},
{
  id: 'c4',
  code: 'PHY101',
  name: 'General Physics I',
  credits: 4,
  instructor: 'Dr. Albert Einstein',
  schedule: 'Tue/Thu 10:00 AM - 11:45 AM',
  capacity: 120,
  enrolled: 85,
  description: 'Fundamentals of mechanics, kinematics, and thermodynamics.',
  syllabusUrl: '#'
}];


export const mockEnrollments: Enrollment[] = [
{
  id: 'e1',
  studentId: 's1',
  courseId: 'c1',
  semester: 'Fall 2023',
  status: 'active',
  enrollmentDate: '2023-08-15T10:00:00Z'
},
{
  id: 'e2',
  studentId: 's1',
  courseId: 'c2',
  semester: 'Fall 2023',
  status: 'active',
  enrollmentDate: '2023-08-15T10:05:00Z'
},
{
  id: 'e3',
  studentId: 's1',
  courseId: 'c3',
  semester: 'Spring 2023',
  status: 'completed',
  grade: 'A',
  enrollmentDate: '2023-01-10T09:00:00Z'
}];


export const mockTickets: Ticket[] = [
{
  id: 't1',
  studentId: 's1',
  subject: 'Cannot access course materials',
  description:
  'I am getting a 403 error when trying to download the syllabus for CS101.',
  status: TicketStatus.IN_PROGRESS,
  priority: TicketPriority.HIGH,
  category: 'Technical Support',
  createdAt: '2023-10-20T14:30:00Z',
  updatedAt: '2023-10-21T09:15:00Z'
},
{
  id: 't2',
  studentId: 's1',
  subject: 'Question about tuition fee installment',
  description:
  'Can I split my remaining tuition balance into three payments instead of two?',
  status: TicketStatus.RESOLVED,
  priority: TicketPriority.MEDIUM,
  category: 'Billing',
  createdAt: '2023-09-05T10:00:00Z',
  updatedAt: '2023-09-07T16:20:00Z'
},
{
  id: 't3',
  studentId: 's1',
  subject: 'Update major in profile',
  description:
  'I recently switched my major to Computer Science but it still shows Undeclared.',
  status: TicketStatus.OPEN,
  priority: TicketPriority.LOW,
  category: 'Academic',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
}];


export const mockAdminMessages: AdminMessage[] = [
{
  id: 'm1',
  senderId: 'a1',
  universityId: 'u1',
  recipientIds: ['all_students'],
  subject: 'Fall 2023 Tuition Deadline Reminder',
  body: 'Dear Students, Please be reminded that the deadline for Fall 2023 tuition payment is approaching. Ensure your payments are completed by August 15th to avoid late fees.',
  sentAt: '2023-08-01T09:00:00Z',
  type: 'email',
  status: 'sent'
},
{
  id: 'm2',
  senderId: 'a1',
  universityId: 'u1',
  recipientIds: ['s1', 's4'],
  subject: 'Missing Document: Health Record',
  body: 'We noticed your health records are incomplete. Please upload the required immunization forms via the portal as soon as possible.',
  sentAt: '2023-08-10T14:30:00Z',
  type: 'in_app',
  status: 'sent'
},
{
  id: 'm3',
  senderId: 'a1',
  universityId: 'u1',
  recipientIds: ['all_staff'],
  subject: 'System Maintenance Scheduled',
  body: 'The UniPay portal will undergo scheduled maintenance this Sunday from 2 AM to 4 AM EST. Expect brief outages.',
  sentAt: '2023-10-12T10:00:00Z',
  type: 'email',
  status: 'scheduled'
}];


export const getCourses = () => mockCourses;
export const getEnrollmentsByStudent = (studentId: string) =>
mockEnrollments.filter((e) => e.studentId === studentId);
export const getTicketsByStudent = (studentId: string) =>
mockTickets.filter((t) => t.studentId === studentId);
export const getAdminMessagesByUniversity = (universityId: string) =>
mockAdminMessages.filter((m) => m.universityId === universityId);
export const getQRLogsByUniversity = (universityId: string) =>
mockQRVerificationLogs.filter((l) => l.universityId === universityId);