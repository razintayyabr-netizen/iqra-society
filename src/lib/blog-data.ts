export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'expanding-community-schools',
    title: 'Expanding Our Community Schools: A New Chapter',
    date: 'April 5, 2026',
    category: 'Updates',
    excerpt: 'Thanks to your generous support, Iqra Society has successfully opened three new community schools in deeply marginalized regions.',
    content: `
      <p>Education is a light that cannot be extinguished. We are incredibly excited to announce the opening of three new community schools over the past month.</p>
      
      <h3>Building Resilience</h3>
      <p>For decades, Rohingya children have faced systematic educational erasure. These new classrooms represent far more than just four walls—they represent hope, faith, and a pathway to a better future. Each school is equipped with basic learning materials, and we have hired dedicated local teachers who are passionate about empowering the next generation.</p>

      <h3>Focusing on Faith and Modern Learning</h3>
      <p>Our curriculum strikes a crucial balance. We ensure that our students receive a robust foundation in their Deen by teaching the Noble Quran and Islamic values, while simultaneously providing modern worldly education. This comprehensive approach is essential for nurturing children of noble character who are prepared for the world ahead.</p>

      <p>Thank you to all our donors and volunteers who made this possible. Together, we continue to read, learn, and grow.</p>
    `
  },
  {
    id: '2',
    slug: 'the-importance-of-deen',
    title: 'Nurturing Noble Character: Promoting Deen',
    date: 'March 20, 2026',
    category: 'Stories of Faith',
    excerpt: 'Discover how introducing structured Islamic education is transforming the lives and character of our students.',
    content: `
      <p>At Iqra Society, our mission extends beyond the basic ABCs. The core of our identity is rooted in faith and the teaching of the Noble Quran.</p>

      <h3>A Divine Mandate</h3>
      <p>The very word "Iqra" means "Read," symbolizing the first revelation and the divine mandate to seek knowledge. For a community that has endured so much loss, holding onto our faith is our strongest anchor.</p>

      <p>In our classrooms, the day begins with recitation and reflections on the Quran. Teachers focus heavily on instilling values of patience, honesty, and compassion—nurturing a generation characterized by noble traits. By promoting Deen, we are not just educating minds; we are healing hearts and rebuilding our society from the inside out.</p>
    `
  },
  {
    id: '3',
    slug: 'volunteers-on-the-ground',
    title: 'Voices from the Ground: Meet Our Volunteer Teachers',
    date: 'February 15, 2026',
    category: 'Stories',
    excerpt: 'An inside look into the daily lives, challenges, and unshakeable dedication of our volunteer teaching staff.',
    content: `
      <p>Without our teachers, there is no Iqra Society. These brave men and women work under some of the most challenging conditions imaginable to ensure education reaches every child.</p>

      <h3>A Dedication to the Youth</h3>
      <p>Many of our teachers are themselves survivors. They understand firsthand the pain of being denied a future. Despite the lack of formal recognition and limited resources, they show up every single day.</p>

      <p>"When I see the children learning to read the Quran and simultaneously solving math problems, I know that they will be the ones to change our history," says Abdullah, a volunteer in one of our rural outposts. Our teachers are not just educators; they are community leaders, mentors, and the guardians of our future.</p>
    `
  }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}
