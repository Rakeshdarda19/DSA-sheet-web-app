import { useState, useEffect } from 'react';
import api from '../config/axios';
import DashboardLayout from '../components/DashboardLayout';

const Topics = () => {
  const [topics, setTopics] = useState([]);
  const [expandedTopics, setExpandedTopics] = useState(new Set());
  const [progressMap, setProgressMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopics();
    fetchProgress();
  }, []);

  const fetchTopics = async () => {
    try {
      const response = await api.get('/topics');
      setTopics(response.data);
      // Expand first topic by default
      if (response.data.length > 0) {
        setExpandedTopics(new Set([response.data[0]._id]));
      }
    } catch (error) {
      console.error('Error fetching topics:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    try {
      const response = await api.get('/progress');
      const progressData = {};
      response.data.forEach((p) => {
        const key = `${p.topicId}-${p.subtopicId}`;
        progressData[key] = p.completed;
      });
      setProgressMap(progressData);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const toggleTopic = (topicId) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topicId)) {
      newExpanded.delete(topicId);
    } else {
      newExpanded.add(topicId);
    }
    setExpandedTopics(newExpanded);
  };

  const handleCheckboxChange = async (topicId, subtopicId, completed) => {
    try {
      await api.post('/progress/update', {
        topicId,
        subtopicId,
        completed,
      });
      const key = `${topicId}-${subtopicId}`;
      setProgressMap({ ...progressMap, [key]: completed });
    } catch (error) {
      console.error('Error updating progress:', error);
      alert('Failed to update progress. Please try again.');
    }
  };

  const getStatusCount = (topic) => {
    const counts = { total: 0, done: 0, pending: 0 };
    topic.subtopics.forEach((subtopic) => {
      counts.total++;
      const key = `${topic._id}-${subtopic._id}`;
      if (progressMap[key]) {
        counts.done++;
      } else {
        counts.pending++;
      }
    });
    return counts;
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'EASY':
        return 'bg-green-100 text-green-800';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800';
      case 'HARD':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-gray-600">Loading topics...</div>
        </div>
      </DashboardLayout>
    );
  }

  if (topics.length === 0) {
    return (
      <DashboardLayout>
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Topics</h1>
          <p className="text-gray-600 mb-8">Explore these exciting topics!</p>
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">No topics available. Please seed the database.</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Topics</h1>
        <p className="text-gray-600 mb-8">Explore these exciting topics!</p>

        <div className="space-y-4">
          {topics.map((topic) => {
            const isExpanded = expandedTopics.has(topic._id);
            const statusCount = getStatusCount(topic);
            const allDone = statusCount.done === statusCount.total && statusCount.total > 0;
            const hasPending = statusCount.pending > 0;

            return (
              <div
                key={topic._id}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200"
              >
                {/* Topic Header */}
                <div
                  className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-4 cursor-pointer hover:from-indigo-600 hover:to-indigo-700 transition"
                  onClick={() => toggleTopic(topic._id)}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl font-semibold">{topic.name}</span>
                      {allDone && (
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                          Completed
                        </span>
                      )}
                      {hasPending && !allDone && (
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                          Pending
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm">
                        {statusCount.done}/{statusCount.total} completed
                      </span>
                      <svg
                        className={`w-6 h-6 transform transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Subtopic Table */}
                {isExpanded && (
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Sub Topics</h3>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Name
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              LeetCode Link
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              YouTube Link
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Article Link
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Level
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {topic.subtopics.map((subtopic) => {
                            const key = `${topic._id}-${subtopic._id}`;
                            const isCompleted = progressMap[key] || false;

                            return (
                              <tr
                                key={subtopic._id}
                                className={isCompleted ? 'bg-green-50' : 'hover:bg-gray-50'}
                              >
                                <td className="px-4 py-4 whitespace-nowrap">
                                  <input
                                    type="checkbox"
                                    checked={isCompleted}
                                    onChange={(e) =>
                                      handleCheckboxChange(
                                        topic._id,
                                        subtopic._id,
                                        e.target.checked
                                      )
                                    }
                                    className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                  />
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-gray-900">
                                    {subtopic.name}
                                  </div>
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                  {subtopic.leetcodeLink ? (
                                    <a
                                      href={subtopic.leetcodeLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                                    >
                                      Practise
                                    </a>
                                  ) : (
                                    <span className="text-gray-400 text-sm">-</span>
                                  )}
                                  {subtopic.codeforcesLink && (
                                    <a
                                      href={subtopic.codeforcesLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="ml-2 text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                                    >
                                      Codeforces
                                    </a>
                                  )}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                  {subtopic.youtubeLink ? (
                                    <a
                                      href={subtopic.youtubeLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                                    >
                                      Watch
                                    </a>
                                  ) : (
                                    <span className="text-gray-400 text-sm">-</span>
                                  )}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                  {subtopic.articleLink ? (
                                    <a
                                      href={subtopic.articleLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
                                    >
                                      Read
                                    </a>
                                  ) : (
                                    <span className="text-gray-400 text-sm">-</span>
                                  )}
                                </td>
                                <td className="px-4 py-4 whitespace-nowrap">
                                  <span
                                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getLevelColor(
                                      subtopic.level
                                    )}`}
                                  >
                                    {subtopic.level}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Topics;
