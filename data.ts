
import { YogaClass, Membership, Booking } from './types';

export const CLASSES: YogaClass[] = [
  {
    id: '1',
    title: 'Hatha Flow',
    instructor: 'Sarah Jenkins',
    category: 'Hatha',
    time: '08:00 AM',
    duration: '75 min',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWHW6ssmCbf5KjOnLhjUlpwYU3Cyq3N8au0U3HVmQY0CbQ_bNDdquOksF-vZuhoU7GSlbTpEz5CzhWrUeQjziTTT2aRkrBA2BDWbyNTCY_Z935sWnc4tZFol9IiMmSs1bb-tn9964DZWX5xlWZB3zPbd8XyyhAWPGUJV0d9OHdKefwLB7dyZDgwDbN9FgMdtKkdSEI200xof0_rfwX1cx8DjNwknjqhHIDeJCNUB9D7-YVhwmjs9YwJdG-uEEkh5i0kRMubzQWB54',
    instructorImageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzyo73gJglkcsXZqULQwwIjOE4ZbxdaZ9vedc3oPwMksJwIR_U9mO8x9XdJSCZXOy2SlgPXfJkAg7Boj71GKj9u9bWrTV2rEJHuqAd3vRinuQPKYdtMpbyRsxgoQ0PviLl1KG1KdGFolqlyYzaUHc_QF6Bc0JnO7qpNtV3sQqiQZy8-XBtgNIJi6BQogleEFU-AAu588uSbfhC_3jdXdNuczkMY12-FbLLpZ3gdu3W40GSVIPg6pSLgsk1tenT7lcT9uw4AD-269U',
    studio: 'Earth Room',
    description: 'A balanced practice focusing on physical postures (asanas) and breathing techniques. Perfect for finding your center and building a solid foundation for your practice.',
    price: 25,
    rating: 4.9,
    reviews: 124,
    difficulty: 'Beginner'
  },
  {
    id: '2',
    title: 'Vinyasa Energy',
    instructor: 'Elena Rodriguez',
    category: 'Vinyasa',
    time: '10:30 AM',
    duration: '75 min',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzIDyNLuIKbZlySNzbzxlI762Vvo0ejayRflbHQj90V5DjpT1T3Ee4NUtzvJh3v1o4GpWM2WXA8UDILOupICVFXkUzBwnMS54SYe3hF2g7qPxw7EmoYen-CTDOehPRT7CqsWjzUlf91ABDsAivCjGueD2s08vx_pR7wK4PCpmfh_hfx8ixKYslw9JjyxOPqv0pjLz-NTh93q7LKGlUj6mT2BNq-355e0V8oaPi9F70lSwwQELo8F67GUZEm2ypA8CoafEI81PvifM',
    instructorImageUrl: 'https://picsum.photos/200/200?random=1',
    studio: 'Sky Room',
    description: 'Dynamic and powerful flow that links breath with movement. Prepare to sweat and leave feeling energized and revitalized.',
    price: 30,
    rating: 4.8,
    reviews: 89,
    difficulty: 'Intermediate'
  },
  {
    id: '3',
    title: 'Restorative Yin',
    instructor: 'Maya Patel',
    category: 'Yin',
    time: '05:00 PM',
    duration: '75 min',
    spotsLeft: 2,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_327jXsxPy7iurFZwHJLd28BiKULRzqCKA1qlFl1H5E4w08feuR3dZ_-fWsTGN5j5NyXNVR4jOtGmvWEb1vAQQH7H01cjJAC3ZG-7l_kDJLmWaVM3-C0rQmAUSFSylRLsv-ynTLA6TKRcmV2mw4Gpyf0yxySC0okhhtvnAFeNj5hns9W25Iv9kisLguNH3pxtFCHxmYpyO031wnKyd1Xij2rCAUMmKUCkN0IKxS7fXAp2FShxqHucv183rnjZcxG4WVgTKRQ5jLw',
    instructorImageUrl: 'https://picsum.photos/200/200?random=2',
    studio: 'Zen Room',
    description: 'A deeply relaxing practice using props to support the body in passive poses for long periods. Ideal for stress relief and improving flexibility.',
    price: 25,
    rating: 5.0,
    reviews: 215,
    difficulty: 'Beginner'
  }
];

export const MEMBERSHIPS: Membership[] = [
  {
    id: 'm1',
    name: 'Lotus Pass',
    type: 'Unlimited',
    validUntil: 'Dec 31, 2024',
    status: 'Active',
    color: 'from-primary to-[#28c56a]'
  },
  {
    id: 'm2',
    name: '10-Session Bundle',
    type: 'ClassPack',
    remainingClasses: 4,
    status: 'Active',
    color: 'bg-[#e7f3ec]'
  }
];

export const BOOKINGS: Booking[] = [
  {
    id: 'b1',
    classTitle: 'Morning Vinyasa Flow',
    instructor: 'Elena',
    date: 'Monday, Oct 14',
    time: '08:30 AM',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCRIx4QcoIBqzf7LmsPVXlJJSMmr5GaTXx_UI-1KppDAZWwybj2F2QEllBq4wU9BzDinVuPs1R88ylaIu6GLAGjJSmP-CMZlkQ_nm1vPUZmd0aEb5TvzOe0ejXOpYLafaePNRE92xwVCUKUZsnHLw9WkYAYlxX3YQCEOncrz6f8b3WpqLosmIDj9x7JcnAW9_FpM3Z-q17znawGOK_XPUG8aePD7oU0K_8EdpPJoJaKx4CHrwIKrepqRCnz1DnLVyToGiDu2rPMEk',
    status: 'Upcoming',
    category: 'Vinyasa'
  },
  {
    id: 'b2',
    classTitle: 'Restorative Yin Yoga',
    instructor: 'Sophia',
    date: 'Thursday, Oct 17',
    time: '06:15 PM',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAca7SmfpdFN-y2gvlovNVRg6NUew-6KZ6ic3RatCYh3QEjDnCkQIUYoIhxV1DyUdHoQIOxsohTTCOONakLtGzMlEFyMrI3UBhyVwnoGSVl-xM-HI7W_pirq0FRA1SCDS0V6WVt2aGbf5HPYRBWMDKZdc1brpPP-reidWlcFAs54OhG1pS2TQncB_FI-UjtEvANzM8_1oGhek2ZnV7XE0bmUbp-UDVwM0rsWSGX_ItltERbCgxOyOPEWsXa2mzrUStL_mdNqUGbaN8',
    status: 'Upcoming',
    category: 'Yin'
  }
];
