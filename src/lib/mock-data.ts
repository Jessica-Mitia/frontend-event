export interface Speaker {
  id: string;
  name: string;
  photo: string;
  bio: string;
  links: { label: string; url: string }[];
}

export interface Question {
  id: string;
  content: string;
  author?: string;
  upvotes: number;
  createdAt: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  startTime: string; // ISO string or simple HH:mm for simplicity in this MVP
  endTime: string;
  roomId: string;
  roomName: string;
  speakers: Speaker[];
  capacity?: number;
  questions: Question[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  sessions: Session[];
}

const speakers: Speaker[] = [
  {
    id: 's1',
    name: 'Sarah Connor',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    bio: 'Expert in AI safety and future systems. Leading researcher at TechGlobal.',
    links: [{ label: 'Twitter', url: '#' }, { label: 'LinkedIn', url: '#' }]
  },
  {
    id: 's2',
    name: 'James Smith',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    bio: 'Software Architect with 15 years of experience in distributed systems.',
    links: [{ label: 'GitHub', url: '#' }]
  }
];

export const mockEvent: Event = {
  id: 'e1',
  title: 'EventSync Conf 2026',
  description: 'The premier conference for real-time engagement and event technology.',
  startDate: '2026-05-10',
  endDate: '2026-05-12',
  location: 'Paris, France',
  sessions: [
    {
      id: 'sess1',
      title: 'Opening Keynote: The Future of Events',
      description: 'Discover how technology is transforming how we meet and interact.',
      startTime: '09:00',
      endTime: '10:00',
      roomId: 'r1',
      roomName: 'Grand Hall',
      speakers: [speakers[0]],
      questions: [
        { id: 'q1', content: 'How do you see AI affecting small local meetups?', author: 'John', upvotes: 12, createdAt: new Date().toISOString() }
      ]
    },
    {
      id: 'sess2',
      title: 'Building Real-time Dashboards',
      description: 'A deep dive into WebSockets and high-performance frontend architectures.',
      startTime: '10:30',
      endTime: '12:00',
      roomId: 'r2',
      roomName: 'Room A',
      speakers: [speakers[1]],
      questions: []
    },
    {
      id: 'sess3',
      title: 'Networking Brunch',
      description: 'Time to connect with fellow attendees.',
      startTime: '12:00',
      endTime: '13:30',
      roomId: 'r1',
      roomName: 'Grand Hall',
      speakers: [],
      questions: []
    }
  ]
};

export const mockSpeakers = speakers;
export const mockRooms = [
  { id: 'r1', name: 'Grand Hall' },
  { id: 'r2', name: 'Room A' },
  { id: 'r3', name: 'Room B' }
];
