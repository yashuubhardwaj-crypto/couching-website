// Configuration Constants
const TOTAL_FRAMES = 240;
const FRAME_DIRECTORY = './ezgif-607d94289bba4b85-jpg';
const FRAME_PREFIX = 'ezgif-frame-';
const FRAME_EXTENSION = 'jpg';

// Overlays scroll config (ranges are based on frame index 1 to 240)
const OVERLAYS_CONFIG = [
  { id: 'overlay-1', start: 25, end: 75, fadeDuration: 12 },
  { id: 'overlay-2', start: 105, end: 155, fadeDuration: 12 },
  { id: 'overlay-3', start: 185, end: 235, fadeDuration: 12 }
];

// App State
const state = {
  images: [],
  imagesLoadedCount: 0,
  currentFrameIndex: 1, // Lerped frame index for drawing (float)
  targetFrameIndex: 1,  // Target frame index based on scroll (integer)
  velocity: 0,
  lastTimestamp: 0,
  isAnimLoopRunning: false
};

// Elements
const canvas = document.getElementById('animation-canvas');
const ctx = canvas.getContext('2d');
const scrollSection = document.getElementById('interactive-experience');
const attendanceStorageKey = 'academy-attendance-records';
const attendanceSessionKey = 'academy-attendance-session';
const attendanceTableBody = document.getElementById('attendance-table-body');
const addStudentBtn = document.getElementById('add-student-btn');
const sendReportBtn = document.getElementById('send-report-btn');
const studentNameInput = document.getElementById('student-name');
const parentNameInput = document.getElementById('parent-name');
const parentPhoneInput = document.getElementById('parent-phone');
const attendanceSearchInput = document.getElementById('attendance-search');
const attendanceAdminControls = document.getElementById('attendance-admin-controls');
const attendanceActionsHeader = document.getElementById('attendance-actions-header');
const attendanceAuthPanel = document.getElementById('attendance-auth-panel');
const attendanceDashboard = document.getElementById('attendance-dashboard');
const sessionInfo = document.getElementById('session-info');
const logoutBtn = document.getElementById('logout-btn');
const authMessage = document.getElementById('auth-message');
const adminEmailInput = document.getElementById('admin-email');
const adminPasswordInput = document.getElementById('admin-password');
const adminLoginBtn = document.getElementById('admin-login-btn');
const studentLoginNameInput = document.getElementById('student-login-name');
const studentLoginPhoneInput = document.getElementById('student-login-phone');
const studentLoginBtn = document.getElementById('student-login-btn');
const programSearchInput = document.getElementById('program-search');
const totalStudentsEl = document.getElementById('total-students');
const presentCountEl = document.getElementById('present-count');
const absentCountEl = document.getElementById('absent-count');
const notificationList = document.getElementById('notification-list');

// Helper to pad numbers with leading zeros (e.g., 5 -> "005")
function padZero(num, size = 3) {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
}

// Attendance helpers
function normalizeStudentRecord(student) {
  return {
    ...student,
    id: Number(student.id) || Date.now(),
    name: student.name || 'Unknown Student',
    parentName: student.parentName || 'Parent',
    parentPhone: student.parentPhone || student.parentEmail || '',
    status: student.status || 'present'
  };
}

function loadAttendanceData() {
  const saved = localStorage.getItem(attendanceStorageKey);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.map(normalizeStudentRecord);
      }
    } catch (e) {
      console.warn('Could not parse saved attendance data.', e);
    }
  }

  return [
    { id: 1, name: 'Aarav Singh', parentName: 'Mr. Singh', parentPhone: '+91 98765 43210', status: 'present' },
    { id: 2, name: 'Mia Johnson', parentName: 'Mrs. Johnson', parentPhone: '+91 91234 56789', status: 'late' },
    { id: 3, name: 'Noah Patel', parentName: 'Mr. Patel', parentPhone: '+91 99876 54321', status: 'absent' }
  ].map(normalizeStudentRecord);
}

function saveAttendanceData(data) {
  const normalizedData = Array.isArray(data) ? data.map(normalizeStudentRecord) : [];
  localStorage.setItem(attendanceStorageKey, JSON.stringify(normalizedData));
}

function getTodayLabel() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });
}

function getStatusClass(status) {
  return `status-${status}`;
}

function getStatusLabel(status) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function getSession() {
  const saved = localStorage.getItem(attendanceSessionKey);
  if (!saved) return null;

  try {
    return JSON.parse(saved);
  } catch (e) {
    return null;
  }
}

function saveSession(session) {
  localStorage.setItem(attendanceSessionKey, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(attendanceSessionKey);
}

function getCurrentRole() {
  const session = getSession();
  return session && session.role ? session.role : null;
}

function updateAttendanceMode() {
  const session = getSession();
  const isAdmin = session && session.role === 'admin';
  const isStudent = session && session.role === 'student';

  if (attendanceAuthPanel) {
    attendanceAuthPanel.style.display = session ? 'none' : '';
  }

  if (attendanceDashboard) {
    attendanceDashboard.style.display = session ? '' : 'none';
  }

  if (logoutBtn) {
    logoutBtn.style.display = session ? '' : 'none';
  }

  if (attendanceAdminControls) {
    attendanceAdminControls.style.display = isAdmin ? '' : 'none';
  }

  if (attendanceActionsHeader) {
    attendanceActionsHeader.style.display = isAdmin ? '' : 'none';
  }

  if (sendReportBtn) {
    sendReportBtn.style.display = isAdmin ? '' : 'none';
  }

  if (sessionInfo) {
    if (isAdmin) {
      sessionInfo.textContent = 'Logged in as Admin';
    } else if (isStudent && session.studentName) {
      sessionInfo.textContent = `Logged in as ${session.studentName}`;
    } else {
      sessionInfo.textContent = '';
    }
  }
}

function updateAttendanceSummary(students) {
  const total = students.length;
  const present = students.filter(student => student.status === 'present').length;
  const absent = students.filter(student => student.status === 'absent').length;

  if (totalStudentsEl) totalStudentsEl.textContent = total;
  if (presentCountEl) presentCountEl.textContent = present;
  if (absentCountEl) absentCountEl.textContent = absent;
}

function renderAttendanceTable() {
  updateAttendanceMode();

  const session = getSession();
  if (!session) {
    if (attendanceTableBody) attendanceTableBody.innerHTML = '';
    return;
  }

  const students = loadAttendanceData().map(normalizeStudentRecord);
  const role = session.role;
  const searchTerm = attendanceSearchInput ? attendanceSearchInput.value.trim().toLowerCase() : '';

  let filteredStudents = students;

  if (role === 'admin') {
    filteredStudents = students.filter(student => {
      const searchableText = `${student.name} ${student.parentName} ${student.parentPhone}`.toLowerCase();
      return !searchTerm || searchableText.includes(searchTerm);
    });
    updateAttendanceSummary(students);
  } else if (role === 'student') {
    filteredStudents = students.filter(student => student.id === session.studentId);
    if (attendanceSearchInput) attendanceSearchInput.value = '';
  }

  saveAttendanceData(students);

  if (!attendanceTableBody) return;

  attendanceTableBody.innerHTML = '';

  filteredStudents.forEach(student => {
    const contactText = student.parentPhone || 'No phone added';
    const row = document.createElement('tr');

    const actionCell = role === 'admin'
      ? `
        <td>
          <div class="action-btns">
            <button type="button" data-action="present" data-id="${student.id}">Present</button>
            <button type="button" data-action="late" data-id="${student.id}">Late</button>
            <button type="button" data-action="absent" data-id="${student.id}">Absent</button>
            <button type="button" data-action="excused" data-id="${student.id}">Excused</button>
          </div>
        </td>
      `
      : '';

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.parentName} <br><small>${contactText}</small></td>
      <td><span class="status-badge ${getStatusClass(student.status)}">${getStatusLabel(student.status)}</span></td>
      ${actionCell}
    `;
    attendanceTableBody.appendChild(row);
  });
}

async function authenticateAdmin() {
  const email = adminEmailInput.value.trim();
  const password = adminPasswordInput.value.trim();

  try {
    const response = await fetch('/api/auth/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const result = await response.json();

    if (result.success) {
      saveSession({ role: 'admin' });
      authMessage.textContent = 'Admin logged in successfully.';
      authMessage.style.color = '#8affb7';
      adminEmailInput.value = '';
      adminPasswordInput.value = '';
      renderAttendanceTable();
    } else {
      authMessage.textContent = result.error || 'Invalid admin credentials.';
      authMessage.style.color = '#ff7f7f';
    }
  } catch (error) {
    authMessage.textContent = 'Unable to reach login service.';
    authMessage.style.color = '#ff7f7f';
  }
}

async function authenticateStudent() {
  const studentName = studentLoginNameInput.value.trim();
  const parentPhone = studentLoginPhoneInput.value.trim();

  if (!studentName || !parentPhone) {
    authMessage.textContent = 'Please enter student name and parent phone.';
    authMessage.style.color = '#ff7f7f';
    return;
  }

  try {
    const response = await fetch('/api/auth/student', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentName, parentPhone })
    });
    const result = await response.json();

    if (result.success) {
      saveSession({
        role: 'student',
        studentId: result.studentId,
        studentName: result.studentName
      });
      authMessage.textContent = 'Student logged in successfully.';
      authMessage.style.color = '#8affb7';
      studentLoginNameInput.value = '';
      studentLoginPhoneInput.value = '';
      renderAttendanceTable();
    } else {
      authMessage.textContent = result.error || 'No matching student record found.';
      authMessage.style.color = '#ff7f7f';
    }
  } catch (error) {
    authMessage.textContent = 'Unable to reach login service.';
    authMessage.style.color = '#ff7f7f';
  }
}

function addStudent() {
  if (getCurrentRole() !== 'admin') {
    alert('Only admins can add students.');
    return;
  }

  const name = studentNameInput.value.trim();
  const parentName = parentNameInput.value.trim();
  const parentPhone = parentPhoneInput.value.trim();

  if (!name || !parentName || !parentPhone) {
    alert('Please fill in student name, parent name, and parent phone number.');
    return;
  }

  const students = loadAttendanceData();
  const newStudent = {
    id: Date.now(),
    name,
    parentName,
    parentPhone,
    status: 'present'
  };

  students.push(newStudent);
  saveAttendanceData(students);
  renderAttendanceTable();

  studentNameInput.value = '';
  parentNameInput.value = '';
  parentPhoneInput.value = '';
}

function updateStudentStatus(studentId, status) {
  if (getCurrentRole() !== 'admin') return;

  const students = loadAttendanceData();
  const updated = students.map(student =>
    student.id === studentId ? { ...student, status } : student
  );
  saveAttendanceData(updated);
  renderAttendanceTable();
}

async function sendDailyReport() {
  if (getCurrentRole() !== 'admin') {
    alert('Only admins can send attendance updates.');
    return;
  }

  const students = loadAttendanceData();
  const today = getTodayLabel();

  notificationList.innerHTML = '';

  for (const student of students) {
    const message = `${today} — ${student.name} attendance status: ${student.status}. Parent update from Academy Elite.`;

    try {
      const response = await fetch('/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: student.parentPhone,
          message
        })
      });

      const result = await response.json();

      const li = document.createElement('li');
      li.textContent = result.success
        ? `SMS sent to ${student.parentName} (${student.parentPhone})`
        : `SMS failed for ${student.parentName} (${student.parentPhone}): ${result.error}`;
      notificationList.appendChild(li);
    } catch (error) {
      const li = document.createElement('li');
      li.textContent = `SMS failed for ${student.parentName} (${student.parentPhone}): ${error.message}`;
      notificationList.appendChild(li);
    }
  }

  alert('Daily SMS attendance updates have been sent.');
}

function initializeAttendanceSystem() {
  if (!attendanceTableBody || !addStudentBtn || !sendReportBtn) return;

  renderAttendanceTable();

  addStudentBtn.addEventListener('click', addStudent);
  sendReportBtn.addEventListener('click', sendDailyReport);

  if (adminLoginBtn) {
    adminLoginBtn.addEventListener('click', authenticateAdmin);
  }

  if (studentLoginBtn) {
    studentLoginBtn.addEventListener('click', authenticateStudent);
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearSession();
      authMessage.textContent = 'You have been logged out.';
      authMessage.style.color = '#fabd00';
      renderAttendanceTable();
    });
  }

  if (attendanceSearchInput) {
    attendanceSearchInput.addEventListener('input', renderAttendanceTable);
  }

  if (programSearchInput) {
    programSearchInput.addEventListener('input', () => {
      const query = programSearchInput.value.trim().toLowerCase();
      document.querySelectorAll('.program-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  attendanceTableBody.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const studentId = Number(button.dataset.id);
    const action = button.dataset.action;
    updateStudentStatus(studentId, action);
  });
}

// 1. Asynchronously Preload All Frames
function preloadImages() {
  return new Promise((resolve) => {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const filename = `${FRAME_PREFIX}${padZero(i)}.${FRAME_EXTENSION}`;
      img.src = `${FRAME_DIRECTORY}/${filename}`;
      
      img.onload = async () => {
        try {
          // Pre-decode image asynchronously off the main thread to prevent scrolling stutter
          if (typeof img.decode === 'function') {
            await img.decode();
          }
        } catch (e) {
          console.warn(`Failed to decode image frame: ${filename}`, e);
        }
        
        state.imagesLoadedCount++;
        if (state.imagesLoadedCount === TOTAL_FRAMES) {
          resolve();
        }
      };

      img.onerror = () => {
        // Log error and count as loaded so page doesn't get stuck if one image fails
        console.error(`Failed to load image frame: ${filename}`);
        state.imagesLoadedCount++;
        if (state.imagesLoadedCount === TOTAL_FRAMES) {
          resolve();
        }
      };

      state.images.push(img);
    }
  });
}

// Draw the current frame onto the canvas, centered and scaled appropriately
function drawFrame(frameIndexFloat) {
  const frameIndex = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameIndexFloat)));
  const img = state.images[frameIndex - 1];

  if (!img || !img.complete) return;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Set high quality image interpolation settings
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Calculate scaling factors to cover/contain the canvas nicely
  const canvasAspect = canvas.width / canvas.height;
  const imgAspect = img.width / img.height;

  let drawWidth = canvas.width;
  let drawHeight = canvas.height;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasAspect > imgAspect) {
    drawWidth = canvas.height * imgAspect;
    offsetX = (canvas.width - drawWidth) / 2;
  } else {
    drawHeight = canvas.width / imgAspect;
    offsetY = (canvas.height - drawHeight) / 2;
  }

  // Subtle zoom motion to give the animation more cinematic depth.
  const normalized = (frameIndex - 1) / (TOTAL_FRAMES - 1);
  const zoomStrength = 1 + Math.sin(normalized * Math.PI) * 0.015;
  const zoomedWidth = drawWidth * zoomStrength;
  const zoomedHeight = drawHeight * zoomStrength;
  const zoomOffsetX = offsetX - (zoomedWidth - drawWidth) / 2;
  const zoomOffsetY = offsetY - (zoomedHeight - drawHeight) / 2;

  // Draw scaled and centered image
  ctx.drawImage(img, zoomOffsetX, zoomOffsetY, zoomedWidth, zoomedHeight);
}

// 2. Adjust Canvas internal dimension for DPI (High resolution screens)
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  
  // Re-draw current frame immediately on resize
  drawFrame(state.currentFrameIndex);
}

// 3. Calculate target frame index based on scroll position
function updateScrollProgress() {
  const rect = scrollSection.getBoundingClientRect();
  const scrollHeight = rect.height;
  const viewportHeight = window.innerHeight;

  // scrollSection.offsetTop is relative to parent, rect.top is relative to viewport
  // Target starts when top of container reaches top of screen
  const scrolled = Math.max(0, -rect.top);
  const maxScroll = Math.max(1, scrollHeight - viewportHeight);
  const fraction = Math.max(0, Math.min(1, scrolled / maxScroll));

  state.targetFrameIndex = 1 + fraction * (TOTAL_FRAMES - 1);

  // If scroll changes and loop isn't running, start it
  if (!state.isAnimLoopRunning) {
    state.isAnimLoopRunning = true;
    state.lastTimestamp = 0;
    requestAnimationFrame(animationLoop);
  }
}

// 4. Smooth spring-like interpolation for a cleaner motion curve
function animationLoop(timestamp) {
  if (!state.lastTimestamp) {
    state.lastTimestamp = timestamp;
  }

  const delta = Math.min(32, timestamp - state.lastTimestamp) / 16.67;
  state.lastTimestamp = timestamp;

  const diff = state.targetFrameIndex - state.currentFrameIndex;
  const springForce = diff * 0.16;
  const damping = 0.82;
  const adaptive = Math.min(0.18, 0.06 + Math.abs(diff) * 0.008);

  state.velocity += springForce * delta;
  state.velocity *= Math.pow(damping, delta);
  state.currentFrameIndex += state.velocity * delta + diff * adaptive * 0.08;

  if (Math.abs(diff) < 0.015 && Math.abs(state.velocity) < 0.015) {
    state.currentFrameIndex = state.targetFrameIndex;
    state.velocity = 0;
    drawFrame(state.currentFrameIndex);
    updateOverlays(state.currentFrameIndex);
    state.isAnimLoopRunning = false;
    return;
  }

  drawFrame(state.currentFrameIndex);
  updateOverlays(state.currentFrameIndex);

  requestAnimationFrame(animationLoop);
}

// 5. Update floating card overlays based on frame index
function updateOverlays(frameIndex) {
  OVERLAYS_CONFIG.forEach(config => {
    const card = document.getElementById(config.id);
    if (!card) return;

    const opacity = calculateOpacity(frameIndex, config.start, config.end, config.fadeDuration);
    
    if (opacity > 0) {
      card.classList.add('active');
      card.style.opacity = opacity;
      
      // Slide up subtly as it fades in
      const translateY = (1 - opacity) * 30;
      card.style.transform = `translateY(${translateY}px) scale(${0.97 + opacity * 0.03})`;
    } else {
      card.classList.remove('active');
      card.style.opacity = 0;
      card.style.transform = 'translateY(30px) scale(0.97)';
    }
  });
}

// Helper to calculate opacity with smooth fade-in/fade-out buffers
function calculateOpacity(frame, start, end, fadeDuration) {
  if (frame < start || frame > end) return 0;
  
  if (frame >= start && frame < start + fadeDuration) {
    return (frame - start) / fadeDuration; // Fade in
  }
  
  if (frame <= end && frame > end - fadeDuration) {
    return (end - frame) / fadeDuration; // Fade out
  }
  
  return 1; // Fully visible
}

// Initialize Application
function init() {
  // Initialize Canvas layout sizing
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Start preloading frames without blocking the page
  preloadImages();

  // Set initial frame draw
  drawFrame(1);

  // Scroll Listeners
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  
  // Set initial scroll calculations
  updateScrollProgress();

  // Navigation micro-interaction scaling
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('mousedown', () => btn.style.transform = 'scale(0.96)');
    btn.addEventListener('mouseup', () => btn.style.transform = 'scale(1.03)');
    btn.addEventListener('mouseleave', () => btn.style.transform = '');
  });

  // Initialize attendance dashboard
  initializeAttendanceSystem();
}

// Run App on DOM Loaded
document.addEventListener('DOMContentLoaded', init);
