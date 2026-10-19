export type UserRole = "Owner" | "Trainer" | "Client";

export type Trainer = {
  id: number;
  name: string;
  specialty: string;
  sessions: number;
  revenue: number;
  target: number;
  color: string;
};

export const trainers: Trainer[] = [
  {
    id: 1,
    name: "Olivia Martin",
    specialty: "Strength",
    sessions: 112,
    revenue: 8450,
    target: 8000,
    color: "#c6f36b",
  },
  {
    id: 2,
    name: "Marcus Chen",
    specialty: "Athletic performance",
    sessions: 96,
    revenue: 7200,
    target: 7800,
    color: "#8b9cf6",
  },
  {
    id: 3,
    name: "Sofia Patel",
    specialty: "Yoga & mobility",
    sessions: 88,
    revenue: 6600,
    target: 6000,
    color: "#f5a6cf",
  },
  {
    id: 4,
    name: "James Wilson",
    specialty: "Weight loss",
    sessions: 74,
    revenue: 5100,
    target: 6500,
    color: "#f6b76b",
  },
];

export const revenueByMonth = [
  { month: "May", revenue: 18200, expenses: 9100 },
  { month: "Jun", revenue: 20100, expenses: 10200 },
  { month: "Jul", revenue: 19400, expenses: 9800 },
  { month: "Aug", revenue: 22300, expenses: 11100 },
  { month: "Sep", revenue: 21800, expenses: 10700 },
  { month: "Oct", revenue: 24850, expenses: 11900 },
];

export const weeklySessions = [
  { day: "Mon", completed: 24, cancelled: 3 },
  { day: "Tue", completed: 31, cancelled: 2 },
  { day: "Wed", completed: 28, cancelled: 4 },
  { day: "Thu", completed: 35, cancelled: 2 },
  { day: "Fri", completed: 29, cancelled: 3 },
  { day: "Sat", completed: 18, cancelled: 1 },
  { day: "Sun", completed: 10, cancelled: 1 },
];

export type Client = {
  id: number;
  name: string;
  email: string;
  membership: string;
  lastVisit: string;
  status: "Active" | "At risk" | "Expired";
};

export const clients: Client[] = [
  {
    id: 1,
    name: "Ava Thompson",
    email: "ava.t@example.com",
    membership: "Premium",
    lastVisit: "Today",
    status: "Active",
  },
  {
    id: 2,
    name: "Noah Williams",
    email: "noah.w@example.com",
    membership: "Standard",
    lastVisit: "Yesterday",
    status: "Active",
  },
  {
    id: 3,
    name: "Mia Rodriguez",
    email: "mia.r@example.com",
    membership: "Premium",
    lastVisit: "12 days ago",
    status: "At risk",
  },
  {
    id: 4,
    name: "Ethan Brown",
    email: "ethan.b@example.com",
    membership: "Basic",
    lastVisit: "35 days ago",
    status: "At risk",
  },
  {
    id: 5,
    name: "Isabella Davis",
    email: "isabella.d@example.com",
    membership: "Premium",
    lastVisit: "Today",
    status: "Active",
  },
  {
    id: 6,
    name: "Liam Garcia",
    email: "liam.g@example.com",
    membership: "Standard",
    lastVisit: "Expired",
    status: "Expired",
  },
];

export const upcomingSessions = [
  {
    time: "09:00 AM",
    client: "Ava Thompson",
    trainer: "Olivia Martin",
    service: "Strength training",
    status: "Confirmed",
  },
  {
    time: "10:30 AM",
    client: "Noah Williams",
    trainer: "Marcus Chen",
    service: "Performance coaching",
    status: "Confirmed",
  },
  {
    time: "12:00 PM",
    client: "Mia Rodriguez",
    trainer: "Sofia Patel",
    service: "Mobility session",
    status: "Pending",
  },
  {
    time: "02:00 PM",
    client: "Ethan Brown",
    trainer: "James Wilson",
    service: "Personal training",
    status: "Confirmed",
  },
];

export const alerts = [
  {
    title: "Members inactive for 30+ days",
    description: "12 clients may need a check-in.",
    type: "warning",
  },
  {
    title: "Memberships expiring soon",
    description: "8 memberships expire within 14 days.",
    type: "info",
  },
  {
    title: "Unscheduled purchases",
    description: "5 purchased services have no session booked.",
    type: "warning",
  },
];

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
