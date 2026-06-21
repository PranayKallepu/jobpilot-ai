# JobPilot AI

## Overview

JobPilot AI is an AI-powered job application management platform that helps job seekers track applications, analyze resume-job matching, and generate tailored LaTeX resumes optimized for specific job descriptions.

The platform combines application tracking, ATS analysis, AI-powered resume tailoring, PDF generation, and resume version management into a single workflow.

---

## Problem Statement

Job seekers often:

- Apply to hundreds of jobs across multiple portals
- Lose track of application statuses
- Manually edit resumes for each role
- Struggle to identify missing skills and keywords
- Maintain multiple resume versions without organization

JobPilot AI solves these problems by providing a centralized platform for tracking applications and generating role-specific resumes using AI.

---

## Core Features

### 1. Job Application Tracking

Track all job applications in one dashboard.

Fields:

- Company
- Role
- Job Portal
- Status
- Applied Date
- Notes
- Tailored Resume

Supported Job Portals:

- Company Site
- LinkedIn
- Wellfound
- Naukri
- Indeed
- Foundit
- Referral
- Other

Application Status:

- Applied
- Reviewed
- In Progress
- Interview
- Offer
- Hired
- Rejected
- Cancelled

---

### 2. Resume Analysis

Analyze resume compatibility against a job description.

Inputs:

- Resume (LaTeX Source)
- Job Description

Outputs:

- ATS Score
- Skill Match Analysis
- Missing Skills
- Keyword Match Analysis
- Missing Keywords
- Improvement Suggestions

---

### 3. AI Resume Tailoring

Generate job-specific resumes while preserving LaTeX formatting.

Workflow:

1. Create Job Application
2. Paste Job Description
3. Upload Resume LaTeX
4. Analyze Resume
5. Review Suggestions
6. Generate Tailored Resume
7. Approve Changes
8. Export PDF
9. Save Resume Version

Rules:

- Preserve LaTeX structure
- Preserve formatting
- Preserve document layout
- Modify only resume content
- Maintain valid LaTeX syntax

---

### 4. Resume Version Management

Store and manage resume versions.

Examples:

- Original Resume
- Frontend Developer Resume
- Full Stack Developer Resume
- React Developer Resume
- Startup Resume

Capabilities:

- View Resume
- Compare Versions
- Download PDF
- Copy LaTeX Source
- Restore Previous Version

---

### 5. PDF Export

Convert tailored LaTeX resumes into downloadable PDF files.

Features:

- Generate PDF
- Preview PDF
- Download PDF
- Store PDF Versions

---

## MVP Scope

### Phase 1

- Authentication
- Job Tracking
- Resume Upload
- Job Description Storage

### Phase 2

- ATS Analysis
- Skill Gap Detection
- Keyword Analysis

### Phase 3

- AI Resume Tailoring
- Resume Versioning
- PDF Export

### Phase 4

- Analytics Dashboard
- Cover Letter Generator
- Interview Question Generator

---

## Future Features

### Auto Job Import

Import jobs directly from:

- LinkedIn URLs
- Wellfound URLs
- Company Career Pages

### AI Cover Letter Generator

Generate personalized cover letters based on:

- Job Description
- Resume
- Company Information

### Interview Preparation

Generate:

- Technical Questions
- Behavioral Questions
- Project-Based Questions

### Analytics Dashboard

Track:

- Total Applications
- Interview Rate
- Offer Rate
- Portal Performance
- Monthly Activity

### Chrome Extension

Save jobs directly from:

- LinkedIn
- Wellfound
- Company Websites

---

## Tech Stack

### Frontend

- Next.js 15
- TypeScript
- Tailwind CSS
- ShadCN UI
- React Query
- Zustand

### Backend

- Next.js Route Handlers
- TypeScript

### Database

- PostgreSQL
- Prisma ORM

### AI Layer

- Gemini API

### File Storage

- Cloudflare R2 (Preferred)
- AWS S3

### PDF Generation

- Docker
- TeXLive

### Authentication

- NextAuth.js

---

## Database Entities

### Users

Stores user information and authentication details.

### Applications

Stores job application records.

### Resumes

Stores uploaded and generated resumes.

### Resume Versions

Stores historical resume versions.

### Resume Analysis

Stores ATS analysis results.

### Generated PDFs

Stores generated PDF metadata and file URLs.

---

## High-Level Architecture

Frontend (Next.js)

↓

API Layer

↓

PostgreSQL + Prisma

↓

AI Services (Gemini)

↓

File Storage (R2 / S3)

↓

PDF Generation Service

---

## Project Goals

- Simplify job application tracking
- Improve ATS compatibility
- Automate resume tailoring
- Maintain resume version history
- Increase interview conversion rates
- Provide a professional job search workflow

---

## Status

Current Version: MVP Planning

Development Roadmap:

- [ ] Authentication
- [ ] Database Design
- [ ] Job Tracking Module
- [ ] Resume Upload
- [ ] ATS Analysis
- [ ] Resume Tailoring Engine
- [ ] PDF Export
- [ ] Resume Versioning
- [ ] Analytics Dashboard
- [ ] Deployment
