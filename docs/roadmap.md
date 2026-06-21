# JobPilot AI Development Roadmap

This roadmap outlines the milestones and tasks to build JobPilot AI incrementally.

## Phase 1: Project Setup & Foundation
- [x] Task 1: Install and configure frontend UI dependencies (Lucide icons, Recharts, Zustand, React Query)
- [x] Task 2: Configure UI theme and global layout styling (ShadCN style defaults)

## Phase 2: Job Tracker (Core CRUD & Filters)
- [x] Task 3: Create Job Application server actions & API endpoints
- [x] Task 4: Create Job Application creation and edit form UI
- [x] Task 5: Build Job Applications dashboard showing searchable, filterable, and sorted lists of job applications
- [x] Task 6: Implement detailed application view with status/notes updates

## Phase 3: AI Resume Analyzer
- [ ] Task 7: Integrate Gemini API helper service for ATS analysis
- [ ] Task 8: Build Resume Upload (.tex) and Job Description entry section
- [ ] Task 9: Design and build ATS Analysis Report display UI (ATS Score, skills matching, feedback)

## Phase 4: AI Resume Tailoring
- [ ] Task 10: Implement Gemini resume tailoring prompt service (preserving LaTeX structure)
- [ ] Task 11: Build Resume Tailoring interface with side-by-side comparison (diff view)
- [ ] Task 12: Implement approval workflow controls (Approve, Regenerate, Edit Manually)

## Phase 5: Resume Version Control
- [ ] Task 13: Create Resume and ResumeVersion models integration & version saving API
- [ ] Task 14: Build Resume Version Control UI (View, download TEX/PDF, copy LaTeX, compare)

## Phase 6: PDF Generation
- [ ] Task 15: Create LaTeX compiler mock/SaaS client adapter
- [ ] Task 16: Implement browser preview and PDF download action

## Phase 7: Analytics & Polishing
- [ ] Task 17: Build Dashboard analytics metrics UI (Success rate, counts by stage)
- [ ] Task 18: Embed visual charts using Recharts and final code quality audit
