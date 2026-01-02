
export interface User {
  id: string;
  name: string;
  classYear: string;
  avatar: string;
  major?: string;
  bio?: string;
}

export interface Signature {
  id: string;
  signerName: string;
  message: string;
  timestamp: string;
  giftAmount?: number;
  giftType?: string;
  coordinates: { x: number; y: number; rotation: number };
  color: string;
  fontType: 'handwriting' | 'marker' | 'salt';
  avatar: string;
}

export interface Activity {
  id: string;
  type: 'signature' | 'gift' | 'milestone';
  title: string;
  subtitle: string;
  timestamp: string;
  avatarInitials: string;
  accentColor: string;
}
