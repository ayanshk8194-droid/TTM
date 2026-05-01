# 🎬 Demo Video Recording Script (3-4 minutes)

## ✅ Pre-Recording Checklist
- [ ] Backend running: `python main.py` (port 8000)
- [ ] Frontend running: `npm run dev` (port 5174)
- [ ] Database populated with test data
- [ ] Browser cache cleared
- [ ] Screen resolution set to 1920x1080 or 1280x720
- [ ] Audio levels checked
- [ ] Recording software ready (OBS, Loom, etc.)

---

## 🎥 Scene-by-Scene Script

### Scene 1 — Signup & Login (25 seconds)

**Opening Shot:**
- Open http://localhost:5174
- Show the beautiful purple gradient login page with "Team Task Manager" branding

**Narration:**
"This is our Team Task Manager application. Let me start by creating a new account and logging in. Notice the professional gradient UI and clean design."

**Actions:**
1. Click "Sign up here"
2. Create a new user:
   - Username: `demoadmin`
   - Email: `admin@demo.com`
   - Password: `Demo@1234`
3. Verify email validation works (show validation error if email is invalid)
4. Click Sign Up
5. Automatically redirected to Dashboard
6. Show "Welcome, demoadmin!" greeting

**Key Points to Highlight:**
- ✅ Email validation working
- ✅ Professional layout with gradient background
- ✅ Smooth navigation after signup

---

### Scene 2 — Create a Project (30 seconds)

**Opening:**
"Now I'm logged in. Let me navigate to the Projects page to create a new project."

**Actions:**
1. Navigate to Projects page (click Projects link or button on Dashboard)
2. Click "+ New Project" button
3. Fill in project form:
   - Name: `Q2 Product Roadmap`
   - Description: `Planning and tracking Q2 features for the mobile app`
4. Click "Create Project"
5. **Wait for green notification** — "Project created successfully!"
6. Show project card appearing in the grid with:
   - Project name "Q2 Product Roadmap"
   - Status badge "Active" (green)
   - Creation date
   - Description text
   - "View Details" button
   - "View Board" button

**Narration:**
"I'll create a new project. Notice the green success notification at the top right that confirms 'Project created successfully!' The project card appears immediately with all the metadata and action buttons."

**Key Points:**
- ✅ Toast notification (green, top-right)
- ✅ Project card with status badge and metadata
- ✅ Two action buttons visible

---

### Scene 3 — Project Detail Page (30 seconds)

**Opening:**
"Now let me click 'View Details' to see the project management dashboard."

**Actions:**
1. Click "View Details" on the project card
2. **Show ProjectDetail page with:**
   - Project name and description as header
   - "Edit Project" button (if owner)
   - Team Members section showing "+ Add Member" button
   - Activity Log section (currently empty with "No activities yet")
3. Click "+ Add Member" button
4. Add a team member:
   - Email: `team@demo.com`
   - Click "Add"
5. **Show success notification** — "Member added successfully!"
6. Verify member appears in the list with email

**Narration:**
"The Project Details page shows the project information, team members section, and activity log. I can add team members by email. Notice the instant feedback when the member is added successfully."

**Key Points:**
- ✅ Project info display
- ✅ TeamMembers component functional
- ✅ Add member notification working
- ✅ Member appears in list immediately

---

### Scene 4 — Kanban Board & Task Creation (40 seconds)

**Opening:**
"Now let me view the Kanban board where we manage tasks with a visual workflow."

**Actions:**
1. Click "View Board" button
2. Show the board with 3 columns:
   - To Do (0 tasks)
   - In Progress (0 tasks)
   - Completed (0 tasks)
3. **Highlight the Socket.io status:** "🟢 Live" (green dot) showing real-time is active
4. Click "+ New Task" button
5. Create tasks (create 2-3 different ones):
   - Task 1:
     - Title: `Design mobile dashboard`
     - Priority: `HIGH`
   - Task 2:
     - Title: `Implement API authentication`
     - Priority: `MEDIUM`
   - Task 3:
     - Title: `Write unit tests`
     - Priority: `LOW`
6. Show tasks appearing in "To Do" column
7. **Highlight task counts updating:** 0 → 1 → 2 → 3

**Narration:**
"This is our Kanban board. The green status indicator shows '🟢 Live', meaning real-time updates are active. As I create tasks, they appear immediately in the To Do column with priority badges. Notice the task count updating in real-time."

**Key Points:**
- ✅ Socket.io "🟢 Live" indicator visible
- ✅ Task creation form functional
- ✅ Tasks appear with priority badges
- ✅ Column counts update (0 → 3)
- ✅ No duplicate tasks (fixed bug)

---

### Scene 5 — Drag & Drop Status Updates (30 seconds)

**Opening:**
"Now I'll demonstrate the drag-and-drop functionality by moving tasks between columns."

**Actions:**
1. **Drag Task 1** (`Design mobile dashboard` - HIGH priority):
   - From "To Do" → "In Progress"
   - Show it moves smoothly
   - Show counts update (To Do: 3→2, In Progress: 0→1)

2. **Drag Task 2** (`Implement API authentication` - MEDIUM priority):
   - From "To Do" → "Completed"
   - Show counts update (To Do: 2→1, Completed: 0→1)

3. **Drag Task 3** (`Write unit tests` - LOW priority):
   - From "To Do" → "In Progress"
   - Show counts update (To Do: 1→0, In Progress: 1→2)

**Narration:**
"I can drag and drop tasks between columns to update their status. As each task moves, the task counts update automatically. The columns visually respond to indicate you can drop here."

**Key Points:**
- ✅ Drag-and-drop working smoothly
- ✅ Task counts updating in real-time
- ✅ Visual feedback for drop zones
- ✅ Status changes persisted on backend

---

### Scene 6 — Real-Time Demo (30 seconds)

**Opening:**
"Now let me demonstrate the real-time collaboration feature. I'll open a second browser tab logged in as a different user."

**Actions:**
1. **Original tab:** Stay on the Kanban board
2. **Open new browser tab:** http://localhost:5174/login
3. **New tab actions:**
   - Login as the team member added earlier (email: team@demo.com, password: password123)
   - Navigate to the same project board
4. **Original tab:** Create a new task while both tabs are visible
   - Title: `Real-time collaboration test`
   - Priority: `HIGH`
5. **New tab:** Show the task appearing **WITHOUT refreshing** the page
6. Highlight the "🟢 Live" indicator on both tabs

**Narration:**
"This is where the real-time magic happens. I have the board open in two browser tabs — one as the admin and one as a team member. When I create a new task on the left, it appears instantly on the right without any page refresh. The '🟢 Live' indicator shows that Socket.io is synchronizing everything in real-time across all connected users."

**Key Points:**
- ✅ Real-time synchronization via Socket.io
- ✅ Multiple users see updates instantly
- ✅ No manual refresh needed
- ✅ Professional collaboration experience

---

### Scene 7 — RBAC (Role-Based Access Control) (20 seconds)

**Opening:**
"Our application enforces role-based access control both at the UI level and the API level."

**Actions:**
1. **As Team Member (new tab):**
   - Try to click "Edit Project" button (if visible)
   - Try to delete the project
   - Show that delete button is missing or disabled
2. **As Admin (original tab):**
   - Show "Edit Project" and "Delete" buttons are available
   - Optionally click "Edit Project" to show edit form

**Narration:**
"Role-based access control is enforced. As a team member, you can't edit or delete the project — only the owner can. This restriction is not just hidden in the UI; it's enforced at the API level on the server for security."

**Key Points:**
- ✅ UI reflects user permissions
- ✅ Only owner can edit/delete project
- ✅ API-level enforcement (mentioned)
- ✅ Professional security implementation

---

### Scene 8 — API Documentation (15 seconds)

**Opening:**
"Finally, let me show you the auto-generated API documentation, which is production-grade."

**Actions:**
1. Open `/api-docs` endpoint: http://localhost:8000/api-docs
2. Show Swagger UI loading
3. Demonstrate:
   - API sections (auth, tasks, projects, activities)
   - Endpoint documentation
   - Request/response schemas
   - "Try it out" feature

**Narration:**
"The API is fully documented with Swagger/OpenAPI. This auto-generated documentation includes all endpoints, request/response schemas, and allows testing directly from the docs. This is a professional-grade API."

**Key Points:**
- ✅ Interactive Swagger UI
- ✅ All endpoints documented
- ✅ Request/response examples
- ✅ Production-quality

---

## 📊 Talking Points to Emphasize

### Technical Highlights:
- **Full-Stack:** React frontend + FastAPI backend + Socket.io real-time
- **Real-Time Collaboration:** Socket.io ensures all users see updates instantly
- **Authentication:** JWT with secure password hashing (bcrypt)
- **Database:** SQLAlchemy ORM with SQLite (local) / PostgreSQL (production)
- **Modern UI:** React hooks, Context API for state management
- **Drag-and-Drop:** react-beautiful-dnd library for smooth task movement

### Features Demonstrated:
- ✅ User signup with validation
- ✅ Role-based access control (RBAC)
- ✅ Project management
- ✅ Team member management
- ✅ Kanban board with drag-and-drop
- ✅ Real-time task synchronization
- ✅ Activity logging
- ✅ Toast notifications
- ✅ Professional API documentation

### Design & UX:
- Gradient purple theme throughout
- Responsive layout
- Smooth animations and transitions
- Clear visual feedback for all actions
- Intuitive drag-and-drop
- Professional branding

---

## 🔧 Demo Troubleshooting

| Issue | Solution |
|-------|----------|
| Socket.io shows 🔴 Offline | Refresh page, check backend is running on port 8000 |
| Tasks don't update in real-time | Ensure Socket.io is connected (🟢 Live) |
| Drag-and-drop doesn't work | Verify react-beautiful-dnd is installed, ignore dnd warnings |
| Login fails | Check database has test users, verify credentials |
| API docs don't load | Ensure FastAPI backend is running, open http://localhost:8000/api-docs |
| Projects not loading | Check network tab in DevTools, ensure backend is responding |

---

## ⏱️ Timing Guide

- **Scene 1:** 0:00-0:25 (Signup & Login)
- **Scene 2:** 0:25-0:55 (Create Project)
- **Scene 3:** 0:55-1:25 (Project Details)
- **Scene 4:** 1:25-2:05 (Kanban & Task Creation)
- **Scene 5:** 2:05-2:35 (Drag & Drop)
- **Scene 6:** 2:35-3:05 (Real-Time Demo)
- **Scene 7:** 3:05-3:25 (RBAC)
- **Scene 8:** 3:25-3:40 (API Docs)

**Total: 3:40 (well within 3-4 minute target)**

---

## 📝 Post-Demo Talking Points

"What you've just seen is a fully functional, production-ready task management application built in ~2 days. It demonstrates:

- Modern full-stack development practices
- Real-time collaboration using WebSockets
- Secure authentication and authorization
- Professional UI/UX with smooth interactions
- Scalable architecture ready for deployment
- Professional API with auto-generated documentation

The codebase is clean, well-structured, and follows industry best practices. Every feature is tested and working, from user authentication to real-time updates to role-based access control."
