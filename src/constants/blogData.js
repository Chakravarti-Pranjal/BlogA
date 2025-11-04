import blogTechImage from "/assets/blog-tech.jpg";
import blogDesignImage from "/assets/blog-design.jpg";
import blogProductivityImage from "/assets/blog-productivity.jpg";

export const blogPosts = [
  {
    id: "1",
    title: "The Future of Web Development: Trends to Watch in 2025",
    excerpt:
      "Explore the cutting-edge technologies and methodologies shaping the future of web development. From AI integration to serverless architecture, discover what's next.",
    content: `
      <p>Web development is evolving at an unprecedented pace, and 2025 promises to be a transformative year for the industry. As we look ahead, several key trends are emerging that will reshape how we build and interact with the web.</p>

      <h2>AI-Powered Development Tools</h2>
      <p>Artificial Intelligence is no longer just a buzzword—it's becoming an integral part of the development workflow. From code completion to automated testing, AI tools are making developers more productive than ever before.</p>

      <h2>Serverless Architecture Goes Mainstream</h2>
      <p>Serverless computing is revolutionizing how we deploy applications. By eliminating the need to manage infrastructure, developers can focus on what they do best: writing great code.</p>

      <h2>The Rise of Edge Computing</h2>
      <p>Edge computing brings computation and data storage closer to users, resulting in faster, more responsive applications. This trend is particularly important for global applications serving users across different regions.</p>

      <h2>WebAssembly for Performance</h2>
      <p>WebAssembly continues to gain traction, enabling near-native performance for web applications. This opens up new possibilities for browser-based applications that were previously impossible.</p>

      <h2>Conclusion</h2>
      <p>The future of web development is exciting and full of opportunities. By staying informed about these trends, developers can position themselves for success in the years ahead.</p>
    `,
    image: blogTechImage,
    date: "Jan 15, 2025",
    readTime: "5 min read",
    category: "Technology",
    author: "Sarah Johnson",
  },
  {
    id: "2",
    title: "Design Principles for Modern User Interfaces",
    excerpt:
      "Learn the fundamental design principles that create intuitive, beautiful, and accessible user interfaces. Practical tips from industry experts.",
    content: `
      <p>Creating exceptional user interfaces requires more than just aesthetic appeal—it demands a deep understanding of design principles that prioritize user experience and accessibility.</p>

      <h2>Consistency is Key</h2>
      <p>Maintaining consistency across your interface helps users build mental models of how your application works. This includes consistent use of colors, typography, spacing, and interaction patterns.</p>

      <h2>White Space Matters</h2>
      <p>Don't underestimate the power of white space. Proper spacing between elements improves readability and helps users focus on what's important.</p>

      <h2>Accessibility First</h2>
      <p>Designing for accessibility means designing for everyone. Consider color contrast, keyboard navigation, screen readers, and other assistive technologies from the start.</p>

      <h2>Mobile-First Thinking</h2>
      <p>With mobile usage surpassing desktop, starting your design process with mobile constraints forces you to prioritize what's truly essential.</p>

      <h2>Typography as a Foundation</h2>
      <p>Good typography forms the backbone of any interface. Choose fonts carefully, establish a clear hierarchy, and ensure text is readable across different devices and screen sizes.</p>

      <h2>Conclusion</h2>
      <p>By following these design principles, you'll create interfaces that users love to interact with. Remember, great design is invisible—it just works.</p>
    `,
    image: blogDesignImage,
    date: "Jan 10, 2025",
    readTime: "4 min read",
    category: "Design",
    author: "Michael Chen",
  },
  {
    id: "3",
    title: "Boosting Productivity: Tools and Techniques for Developers",
    excerpt:
      "Discover proven strategies and tools to maximize your productivity as a developer. Work smarter, not harder, and achieve more in less time.",
    content: `
      <p>In today's fast-paced development environment, productivity isn't just about working harder—it's about working smarter. Here are proven strategies to help you get more done.</p>

      <h2>Time Management Techniques</h2>
      <p>The Pomodoro Technique, time blocking, and other time management methods can help you maintain focus and avoid burnout. Find what works for you and stick with it.</p>

      <h2>Automate Repetitive Tasks</h2>
      <p>If you find yourself doing the same task repeatedly, it's time to automate it. Whether it's through scripts, CI/CD pipelines, or code generators, automation saves time and reduces errors.</p>

      <h2>Master Your Tools</h2>
      <p>Learning keyboard shortcuts, IDE features, and command-line tools deeply can save hours over the long term. Invest time in mastering your development environment.</p>

      <h2>Practice Deep Work</h2>
      <p>Set aside blocks of uninterrupted time for complex tasks. Turn off notifications, close unnecessary tabs, and give your full attention to the problem at hand.</p>

      <h2>Regular Breaks and Self-Care</h2>
      <p>Productivity isn't sustainable without proper rest. Take regular breaks, exercise, and maintain a healthy work-life balance.</p>

      <h2>Conclusion</h2>
      <p>Productivity is a journey, not a destination. Experiment with different techniques, measure what works, and continuously refine your approach.</p>
    `,
    image: blogProductivityImage,
    date: "Jan 5, 2025",
    readTime: "6 min read",
    category: "Productivity",
    author: "Emily Rodriguez",
  },
];
