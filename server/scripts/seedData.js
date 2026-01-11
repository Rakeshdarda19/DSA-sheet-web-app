import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Topic from '../models/Topic.js';

dotenv.config();

const topicsData = [
  {
    name: 'Algorithms',
    description: 'Various algorithm patterns and techniques',
    subtopics: [
      {
        name: 'Sorting Algorithms',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=sorting',
        codeforcesLink: 'https://codeforces.com/problemset?tags=sortings',
        youtubeLink: 'https://www.youtube.com/results?search_query=sorting+algorithms',
        articleLink: 'https://www.geeksforgeeks.org/sorting-algorithms/',
        level: 'EASY'
      },
      {
        name: 'Searching Algorithms',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=binary-search',
        codeforcesLink: 'https://codeforces.com/problemset?tags=binary+search',
        youtubeLink: 'https://www.youtube.com/results?search_query=searching+algorithms',
        articleLink: 'https://www.geeksforgeeks.org/searching-algorithms/',
        level: 'EASY'
      },
      {
        name: 'Dynamic Programming',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=dynamic-programming',
        codeforcesLink: 'https://codeforces.com/problemset?tags=dp',
        youtubeLink: 'https://www.youtube.com/results?search_query=dynamic+programming',
        articleLink: 'https://www.geeksforgeeks.org/dynamic-programming/',
        level: 'MEDIUM'
      },
      {
        name: 'Greedy Algorithms',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=greedy',
        codeforcesLink: 'https://codeforces.com/problemset?tags=greedy',
        youtubeLink: 'https://www.youtube.com/results?search_query=greedy+algorithms',
        articleLink: 'https://www.geeksforgeeks.org/greedy-algorithms/',
        level: 'MEDIUM'
      },
      {
        name: 'Divide and Conquer',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=divide-and-conquer',
        codeforcesLink: 'https://codeforces.com/problemset?tags=divide+and+conquer',
        youtubeLink: 'https://www.youtube.com/results?search_query=divide+and+conquer',
        articleLink: 'https://www.geeksforgeeks.org/divide-and-conquer/',
        level: 'MEDIUM'
      },
      {
        name: 'Backtracking',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=backtracking',
        codeforcesLink: 'https://codeforces.com/problemset?tags=backtracking',
        youtubeLink: 'https://www.youtube.com/results?search_query=backtracking+algorithms',
        articleLink: 'https://www.geeksforgeeks.org/backtracking-algorithms/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Data Structures',
    description: 'Fundamental data structures',
    subtopics: [
      {
        name: 'Arrays',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=array',
        codeforcesLink: 'https://codeforces.com/problemset?tags=arrays',
        youtubeLink: 'https://www.youtube.com/results?search_query=arrays+data+structure',
        articleLink: 'https://www.geeksforgeeks.org/array-data-structure/',
        level: 'EASY'
      },
      {
        name: 'Linked Lists',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=linked-list',
        codeforcesLink: 'https://codeforces.com/problemset?tags=linked+list',
        youtubeLink: 'https://www.youtube.com/results?search_query=linked+lists',
        articleLink: 'https://www.geeksforgeeks.org/data-structures/linked-list/',
        level: 'MEDIUM'
      },
      {
        name: 'Stacks',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=stack',
        codeforcesLink: 'https://codeforces.com/problemset?tags=stack',
        youtubeLink: 'https://www.youtube.com/results?search_query=stack+data+structure',
        articleLink: 'https://www.geeksforgeeks.org/stack-data-structure/',
        level: 'MEDIUM'
      },
      {
        name: 'Queues',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=queue',
        codeforcesLink: 'https://codeforces.com/problemset?tags=queue',
        youtubeLink: 'https://www.youtube.com/results?search_query=queue+data+structure',
        articleLink: 'https://www.geeksforgeeks.org/queue-data-structure/',
        level: 'MEDIUM'
      },
      {
        name: 'Trees',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=tree',
        codeforcesLink: 'https://codeforces.com/problemset?tags=trees',
        youtubeLink: 'https://www.youtube.com/results?search_query=trees+data+structure',
        articleLink: 'https://www.geeksforgeeks.org/binary-tree-data-structure/',
        level: 'MEDIUM'
      },
      {
        name: 'Graphs',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=graph',
        codeforcesLink: 'https://codeforces.com/problemset?tags=graphs',
        youtubeLink: 'https://www.youtube.com/results?search_query=graphs+data+structure',
        articleLink: 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/',
        level: 'HARD'
      },
      {
        name: 'Hash Tables',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=hash-table',
        codeforcesLink: 'https://codeforces.com/problemset?tags=hash',
        youtubeLink: 'https://www.youtube.com/results?search_query=hash+tables',
        articleLink: 'https://www.geeksforgeeks.org/hashing-data-structure/',
        level: 'MEDIUM'
      },
      {
        name: 'Heaps',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=heap',
        codeforcesLink: 'https://codeforces.com/problemset?tags=heap',
        youtubeLink: 'https://www.youtube.com/results?search_query=heap+data+structure',
        articleLink: 'https://www.geeksforgeeks.org/heap-data-structure/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Databases',
    description: 'Database concepts and SQL',
    subtopics: [
      {
        name: 'SQL Basics',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=database',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=sql+basics',
        articleLink: 'https://www.geeksforgeeks.org/sql-tutorial/',
        level: 'EASY'
      },
      {
        name: 'Joins',
        leetcodeLink: 'https://leetcode.com/problemset/all/?page=1&topicSlugs=database',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=sql+joins',
        articleLink: 'https://www.geeksforgeeks.org/sql-join-set-1-inner-left-right-and-full-joins/',
        level: 'MEDIUM'
      },
      {
        name: 'Indexing',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=database+indexing',
        articleLink: 'https://www.geeksforgeeks.org/indexing-in-databases-set-1/',
        level: 'MEDIUM'
      },
      {
        name: 'Transactions',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=database+transactions',
        articleLink: 'https://www.geeksforgeeks.org/acid-properties-in-dbms/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Machine Learning',
    description: 'ML fundamentals and algorithms',
    subtopics: [
      {
        name: 'Linear Regression',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=linear+regression',
        articleLink: 'https://www.geeksforgeeks.org/ml-linear-regression/',
        level: 'EASY'
      },
      {
        name: 'Classification',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=machine+learning+classification',
        articleLink: 'https://www.geeksforgeeks.org/ml-classification-algorithms/',
        level: 'MEDIUM'
      },
      {
        name: 'Neural Networks',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=neural+networks',
        articleLink: 'https://www.geeksforgeeks.org/introduction-to-neural-networks/',
        level: 'HARD'
      }
    ]
  },
  {
    name: 'Operating Systems',
    description: 'OS concepts and principles',
    subtopics: [
      {
        name: 'Process Management',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=process+management+operating+system',
        articleLink: 'https://www.geeksforgeeks.org/operating-systems-process-scheduler/',
        level: 'MEDIUM'
      },
      {
        name: 'Memory Management',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=memory+management+operating+system',
        articleLink: 'https://www.geeksforgeeks.org/operating-systems-memory-management/',
        level: 'HARD'
      },
      {
        name: 'File Systems',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=file+systems+operating+system',
        articleLink: 'https://www.geeksforgeeks.org/file-systems-in-operating-system/',
        level: 'MEDIUM'
      }
    ]
  },
  {
    name: 'Networks',
    description: 'Computer networking concepts',
    subtopics: [
      {
        name: 'TCP/IP',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=tcp+ip+protocol',
        articleLink: 'https://www.geeksforgeeks.org/tcp-ip-model/',
        level: 'MEDIUM'
      },
      {
        name: 'HTTP/HTTPS',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=http+https+protocol',
        articleLink: 'https://www.geeksforgeeks.org/http-non-persistent-persistent-connection/',
        level: 'EASY'
      },
      {
        name: 'DNS',
        leetcodeLink: '',
        codeforcesLink: '',
        youtubeLink: 'https://www.youtube.com/results?search_query=dns+domain+name+system',
        articleLink: 'https://www.geeksforgeeks.org/domain-name-system-dns-in-application-layer/',
        level: 'MEDIUM'
      }
    ]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dsa-sheet-app');
    console.log('Connected to MongoDB');

    await Topic.deleteMany({});
    console.log('Cleared existing topics');

    await Topic.insertMany(topicsData);
    console.log('Seeded topics successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
