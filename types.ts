
export interface YogaClass {
  id: string;
  title: string;
  instructor: string;
  category: string;
  time: string;
  duration: string;
  imageUrl: string;
  instructorImageUrl: string;
  studio: string;
  spotsLeft?: number;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Membership {
  id: string;
  name: string;
  type: 'Unlimited' | 'ClassPack' | 'Trial';
  validUntil?: string;
  remainingClasses?: number;
  status: 'Active' | 'Expired';
  color: string;
}

export interface Booking {
  id: string;
  classTitle: string;
  instructor: string;
  date: string;
  time: string;
  imageUrl: string;
  status: 'Upcoming' | 'Past';
  category: string;
}
