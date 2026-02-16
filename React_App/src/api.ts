import axios from "axios";
import type {
    LoginResponse,
    SignupResponse,
    FeedbackForm,
    FeedbackData,
    SummaryData
} from "./dto";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000", // Flask backend
});

export const signup = (data: { username: string; password: string }) =>
  API.post<SignupResponse>("/signup", data);

export const login = (data: { username: string; password: string }) =>
  API.post<LoginResponse>("/login", data);

export const submitFeedback = (data: { username: string } & FeedbackForm) =>
  API.post<{ message: string; sentiment: string }>("/feedback", data);

export const getAdminFeedbacks = (username: string) =>
  API.get<{ feedbacks: FeedbackData[] }>("/admin/feedbacks", {
    headers: { "X-User-Email": username },
  });

export const getAdminSummary = (username: string) =>
  API.get<SummaryData>("/admin/summary", {
    headers: { "X-User-Email": username },
  });
