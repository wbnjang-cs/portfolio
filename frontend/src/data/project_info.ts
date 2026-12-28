import type {Project} from "../types/project";

export const projects_info_dict: Record<string, Project> = {

  "spiderfiles" : {
    name: "Spider Files"
    ,shortDescription: "A secure local file transfer tool with token-based authentication and duplicate-upload prevention"
    ,description: "A self hosted file transfer and backup system that turns a Windows PC into a private LAN server, " +
      "letting any phone or tablet upload and download files through the browser, with no cloud, accounts, or client install."
    ,techStack: ["Python", "React", "FastAPI", "SQLite", "Vite", "pytest"]
    ,bulletPoints: [
      "Architected a full stack app with a FastAPI REST backend, SQLite persistence, and a React frontend"
      ,"Engineered a secure device pairing flow with token based authentication and brute force protection"
      ,"Implemented content based deduplication using SHA-256 hashing"
      ,"Wrote 90+ pytest tests covering authentication, database migrations, file saving, and config endpoints"
    ]
    ,startDate: "April 2026"
    ,endDate: "Present"
    ,github: "https://github.com/wbnjang-cs/spider-files"
  }

  
  ,"fundong" : {
    name: "FUndong"
    ,shortDescription: "An AI powered fitness app, with posture checking and rep counting"
    ,description: "An AI fitness trainer that uses your webcam to count reps and flag bad form in real time, " +
      "then gives AI coaching feedback on your workout."
    ,techStack: ["JavaScript", "React", "Vite", "MediaPipe", "Python", "FastAPI", "Gemini API"]
    ,bulletPoints: [
      "Built real time pose tracking in the browser with MediaPipe, using joint angles to count reps and sets"
      ,"Designed modular exercise definitions for curls, squats, and reverse flys, each with its own form warnings"
      ,"Added audio cues, warning cooldowns, and a settings page for tuning angle thresholds with a live webcam preview"
      ,"Integrated a FastAPI backend with the Gemini API to turn workout summaries into coaching feedback"
    ]
    ,startDate: "Sep 2026"
    ,endDate: "Nov 2026"
    ,github: "https://github.com/wbnjang-cs/FUndong"
  }

}