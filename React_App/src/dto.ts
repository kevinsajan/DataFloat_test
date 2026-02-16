export interface User {
  username: string;
  roles: string[];
}

export interface LoginResponse extends User {
  message: string;
}

export interface SignupResponse {
  message: string;
}

export interface FeedbackForm {
  rating: number | string;
  comments: string;
}

export interface FeedbackData {
  feedback_id: number;
  email: string;
  username: string;
  rating: number;
  comments: string;
  sentiment: string;
  created_at?: string;
}

export interface SummaryData {
  total_feedback: number;
  average_rating: number;
  sentiment_counts: Record<string, number>;
  rating_counts: Record<string, number>;
}
