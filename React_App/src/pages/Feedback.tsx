import { useState } from "react";
import { submitFeedback } from "../api";
import { useNavigate } from "react-router-dom";
import type { FeedbackForm, User } from "../dto";

export default function Feedback() {
  const navigate = useNavigate();
  const user: User = JSON.parse(localStorage.getItem("user") || "{}");
  const [form, setForm] = useState<FeedbackForm>({ rating: "", comments: "" });
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg("");
    try {
      const res = await submitFeedback({ username: user.username, ...form });
      setMsg(`Feedback submitted. Sentiment: ${res.data.sentiment}`);
      setForm({ rating: "", comments: "" }); // Clear form on success
    } catch {
      setMsg("Error submitting feedback");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Share Feedback</h2>
            <p className="text-sm text-gray-500">Logged in as <span className="font-semibold text-purple-600">{user.username}</span></p>
          </div>
          <button 
            onClick={handleLogout}
            className="text-xs font-medium text-gray-400 hover:text-red-500 transition-colors"
          >
            Logout
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Overall Rating
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setForm({ ...form, rating: num.toString() })}
                    className={`flex-1 py-3 rounded-lg border transition-all font-medium ${
                      form.rating === num.toString()
                        ? "bg-purple-600 border-purple-600 text-white shadow-md scale-105"
                        : "bg-white border-gray-200 text-gray-600 hover:border-purple-300"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Comments
              </label>
              <textarea 
                className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all min-h-[120px] resize-none"
                placeholder="What did you think of the experience?"
                value={form.comments}
                onChange={(e) => setForm({ ...form, comments: e.target.value })}
                required
              />
            </div>

            <button 
              disabled={isLoading || !form.rating}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-purple-100 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]"
            >
              {isLoading ? "Analyzing..." : "Send Feedback"}
            </button>
          </form>

          {msg && (
            <div className={`mt-6 p-4 rounded-xl text-center text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-300 ${
              msg.includes("Error") 
                ? "bg-red-50 text-red-700 border border-red-100" 
                : "bg-purple-50 text-purple-700 border border-purple-100"
            }`}>
              {msg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}