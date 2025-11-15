export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorImage: string;
  category: 'cow-care' | 'nutrition' | 'success-stories' | 'events';
  image: string;
  date: Date;
  readTime: number;
  featured: boolean;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Essential Guide to Daily Cow Care',
    excerpt: 'Learn the fundamental practices for maintaining healthy and happy cows through proper daily care routines.',
    content: `
      <h2>Understanding Daily Cow Care</h2>
      <p>Proper daily care is essential for maintaining the health and wellbeing of cows. This comprehensive guide covers everything you need to know about establishing effective daily routines.</p>
      
      <h3>Morning Routine</h3>
      <p>The day should start with a thorough health check. Observe each cow for signs of distress, injury, or illness. Check their eyes, nose, and overall demeanor. A healthy cow should be alert and responsive.</p>
      
      <h3>Feeding Schedule</h3>
      <p>Cows require consistent feeding times and access to clean, fresh water throughout the day. A balanced diet should include quality hay, grains, and mineral supplements tailored to their needs.</p>
      
      <h3>Shelter Maintenance</h3>
      <p>Clean shelters are crucial for preventing disease. Daily cleaning of resting areas and proper ventilation help maintain a healthy environment.</p>
      
      <h3>Evening Care</h3>
      <p>The evening routine should include another health check, ensuring all cows are comfortable and have access to food and water overnight.</p>
    `,
    author: 'Dr. Rajesh Kumar',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    category: 'cow-care',
    image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800',
    date: new Date('2025-11-01'),
    readTime: 5,
    featured: true,
    tags: ['daily care', 'health', 'routine'],
  },
  {
    id: '2',
    title: 'Nutritional Needs of Dairy Cows',
    excerpt: 'Understanding the specific nutritional requirements for dairy cows to ensure optimal milk production and health.',
    content: `
      <h2>Dairy Cow Nutrition Basics</h2>
      <p>Proper nutrition is the foundation of healthy dairy cows and quality milk production. Understanding their dietary needs is crucial for any dairy operation.</p>
      
      <h3>Protein Requirements</h3>
      <p>Dairy cows require higher protein intake than beef cattle. Quality alfalfa hay and protein supplements ensure adequate amino acids for milk production.</p>
      
      <h3>Energy Balance</h3>
      <p>Maintaining proper energy balance prevents metabolic disorders. Grains and concentrates provide necessary calories, especially during lactation.</p>
      
      <h3>Vitamins and Minerals</h3>
      <p>Essential minerals like calcium, phosphorus, and trace minerals support bone health and milk quality. Vitamin supplementation is crucial during winter months.</p>
    `,
    author: 'Priya Sharma',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    category: 'nutrition',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800',
    date: new Date('2025-10-28'),
    readTime: 7,
    featured: true,
    tags: ['nutrition', 'dairy', 'health'],
  },
  {
    id: '3',
    title: 'Rescued and Thriving: Ganga\'s Story',
    excerpt: 'The inspiring journey of Ganga, a cow rescued from severe neglect who now lives a happy and healthy life.',
    content: `
      <h2>A Second Chance at Life</h2>
      <p>When we first found Ganga, she was severely malnourished and suffering from multiple health issues. Her transformation is a testament to the power of compassionate care.</p>
      
      <h3>The Rescue</h3>
      <p>Ganga was discovered in a rural area, abandoned and unable to stand. Our rescue team immediately transported her to our facility for emergency care.</p>
      
      <h3>Road to Recovery</h3>
      <p>With round-the-clock veterinary care, proper nutrition, and lots of love, Ganga slowly regained her strength. Within three months, she was walking freely and showing her gentle personality.</p>
      
      <h3>Life Today</h3>
      <p>Today, Ganga is one of the most beloved residents at our shelter. She enjoys grazing in the pasture, socializing with other cows, and receiving visits from volunteers who adore her.</p>
    `,
    author: 'Meera Singh',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    category: 'success-stories',
    image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800',
    date: new Date('2025-11-05'),
    readTime: 4,
    featured: true,
    tags: ['rescue', 'success story', 'inspiration'],
  },
  {
    id: '4',
    title: 'Organic Farming Workshop Highlights',
    excerpt: 'Key takeaways from our recent workshop on integrating cow care with sustainable organic farming practices.',
    content: `
      <h2>Workshop Overview</h2>
      <p>Our recent workshop brought together farmers, veterinarians, and cow welfare advocates to explore sustainable farming practices.</p>
      
      <h3>Key Topics Covered</h3>
      <p>Participants learned about cow-based organic farming, composting techniques, and natural pest control methods that benefit both cattle and crops.</p>
      
      <h3>Community Impact</h3>
      <p>Over 80 participants attended, with many committing to implement sustainable practices on their farms. The workshop fostered valuable connections within the farming community.</p>
    `,
    author: 'Arun Patel',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800',
    date: new Date('2025-10-30'),
    readTime: 6,
    featured: false,
    tags: ['workshop', 'organic farming', 'community'],
  },
  {
    id: '5',
    title: 'Signs of Heat Stress in Cattle',
    excerpt: 'Recognizing and preventing heat stress is crucial for cow welfare during summer months.',
    content: `
      <h2>Understanding Heat Stress</h2>
      <p>Heat stress can severely impact cow health and productivity. Early recognition and prevention are essential for their wellbeing.</p>
      
      <h3>Warning Signs</h3>
      <p>Excessive panting, reduced feed intake, and clustering in shaded areas are key indicators of heat stress in cattle.</p>
      
      <h3>Prevention Strategies</h3>
      <p>Providing adequate shade, fresh cool water, and adjusting feeding times to cooler parts of the day can significantly reduce heat stress risk.</p>
    `,
    author: 'Dr. Rajesh Kumar',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    category: 'cow-care',
    image: 'https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?w=800',
    date: new Date('2025-10-25'),
    readTime: 5,
    featured: false,
    tags: ['health', 'summer care', 'prevention'],
  },
  {
    id: '6',
    title: 'Herbal Supplements for Cattle Health',
    excerpt: 'Exploring traditional Ayurvedic herbal supplements that support bovine health and immunity.',
    content: `
      <h2>Ancient Wisdom Meets Modern Care</h2>
      <p>Traditional Ayurvedic medicine offers valuable herbal supplements that can enhance modern cattle care practices.</p>
      
      <h3>Common Herbs</h3>
      <p>Tulsi, neem, and turmeric have proven benefits for cattle immunity and digestive health when properly administered.</p>
      
      <h3>Integration Guidelines</h3>
      <p>Work with experienced practitioners to safely integrate herbal supplements alongside conventional veterinary care.</p>
    `,
    author: 'Arun Patel',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    category: 'nutrition',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800',
    date: new Date('2025-10-20'),
    readTime: 6,
    featured: false,
    tags: ['ayurveda', 'herbs', 'health'],
  },
];

export const getCategoryName = (category: string): string => {
  const categoryNames: Record<string, string> = {
    'cow-care': 'Cow Care',
    'nutrition': 'Nutrition',
    'success-stories': 'Success Stories',
    'events': 'Events',
  };
  return categoryNames[category] || category;
};

export const getRelatedPosts = (currentPostId: string, category: string, limit: number = 3): BlogPost[] => {
  return blogPosts
    .filter(post => post.id !== currentPostId && post.category === category)
    .slice(0, limit);
};
