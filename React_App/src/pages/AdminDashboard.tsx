import { useEffect, useState } from "react";
import { getAdminFeedbacks, getAdminSummary } from "../api";
import { useNavigate } from "react-router-dom";
import type { FeedbackData, SummaryData, User } from "../dto";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user: User = JSON.parse(localStorage.getItem("user") || "{}");
  const [feedbacks, setFeedbacks] = useState<FeedbackData[]>([]);
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const fb = await getAdminFeedbacks(user.username);
        setFeedbacks(fb.data.feedbacks);
        const sum = await getAdminSummary(user.username);
        setSummary(sum.data);
      } catch (err) {
        console.error("Failed to fetch admin data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user.username]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h2>
            <p className="text-gray-500">Overview of all user feedback and system sentiment.</p>
          </div>
          <button 
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Summary Stat Cards */}
        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Feedback</p>
              <p className="text-4xl font-bold text-blue-600 mt-2">{summary.total_feedback}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Average Rating</p>
              <p className="text-4xl font-bold text-amber-500 mt-2">{summary.average_rating} <span className="text-lg text-gray-400">/ 5</span></p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Sentiment Split</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {Object.entries(summary.sentiment_counts).map(([label, count]) => (
                  <span key={label} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase">
                    {label}: {count}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Feedback Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">User</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Rating</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Comments</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">Sentiment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {feedbacks.map((f) => (
                  <tr key={f.feedback_id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{f.username}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                        Number(f.rating) >= 4 ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {f.rating} ★
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm max-w-xs truncate">{f.comments}</td>
                    <td className="px-6 py-4">
                      <span className={`capitalize text-sm font-medium ${
                        f.sentiment === 'Positive' ? 'text-green-600' : 
                        f.sentiment === 'Negative' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {f.sentiment}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}