// Initialize the application when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Set minimum date to today for violation date
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("violation-date").setAttribute("max", today);

  // Initialize with some sample reports in localStorage
  initSampleData();

  // Load recent reports for current user
  loadRecentReports();

  // Setup event listeners
  setupEventListeners();
});

// Initialize sample data if localStorage is empty
function initSampleData() {
  if (!localStorage.getItem("complaintReports")) {
    const sampleReports = [
      {
        id: "LP-2023-001",
        reporterName: "Ahmad Fauzi",
        reporterId: "20210001",
        reporterRole: "Mahasiswa",
        reporterEmail: "ahmad@example.com",
        violationType: "Keterlambatan",
        violationDate: "2023-10-15",
        violationTime: "08:30",
        violationLocation: "Gedung Kuliah Umum Lt. 3",
        violationDescription:
          "Terlambat masuk kelas lebih dari 30 menit saat ujian tengah semester",
        submissionDate: "2023-10-16",
        status: "completed",
        statusNotes:
          "Laporan telah ditindaklanjuti dengan memberikan peringatan tertulis",
      },
      {
        id: "LP-2023-002",
        reporterName: "Siti Rahma",
        reporterId: "20210025",
        reporterRole: "Siswa",
        reporterEmail: "siti@example.com",
        violationType: "Pelanggaran Tata Tertib",
        violationDate: "2023-10-18",
        violationTime: "12:15",
        violationLocation: "Perpustakaan",
        violationDescription:
          "Menggunakan ponsel di area perpustakaan yang dilarang",
        submissionDate: "2023-10-18",
        status: "process",
        statusNotes: "Sedang diverifikasi oleh petugas perpustakaan",
      },
      {
        id: "LP-2023-003",
        reporterName: "Budi Santoso",
        reporterId: "20210045",
        reporterRole: "Mahasiswa",
        reporterEmail: "budi@example.com",
        violationType: "Kecurangan Akademik",
        violationDate: "2023-10-20",
        violationTime: "10:00",
        violationLocation: "Ruang Ujian 201",
        violationDescription: "Membawa catatan tidak diperbolehkan saat ujian",
        submissionDate: "2023-10-20",
        status: "submitted",
        statusNotes: "Menunggu pemeriksaan oleh pengawas ujian",
      },
    ];

    localStorage.setItem("complaintReports", JSON.stringify(sampleReports));
  }
}

// Setup all event listeners
function setupEventListeners() {
  // Navigation tabs
  document.getElementById("nav-report").addEventListener("click", function (e) {
    e.preventDefault();
    switchTab("report");
    updateNavActive("nav-report");
  });

  document.getElementById("nav-status").addEventListener("click", function (e) {
    e.preventDefault();
    switchTab("status");
    updateNavActive("nav-status");
  });

  // Form tabs
  document.getElementById("tab-report").addEventListener("click", function () {
    switchTab("report");
  });

  document.getElementById("tab-status").addEventListener("click", function () {
    switchTab("status");
  });

  // Form submission
  document
    .getElementById("complaint-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      submitComplaint();
    });

  // Check status button
  document
    .getElementById("check-status-btn")
    .addEventListener("click", checkReportStatus);

  // New report button (from confirmation)
  document
    .getElementById("new-report-btn")
    .addEventListener("click", function () {
      document.getElementById("confirmation-section").classList.add("hidden");
      document.getElementById("report-tab").classList.add("active");
      document.getElementById("tab-report").classList.add("active");
      document.getElementById("status-tab").classList.remove("active");
      document.getElementById("tab-status").classList.remove("active");
      updateNavActive("nav-report");
    });

  // Check report button (from confirmation)
  document
    .getElementById("check-report-btn")
    .addEventListener("click", function () {
      document.getElementById("confirmation-section").classList.add("hidden");
      switchTab("status");
      updateNavActive("nav-status");
    });

  // File upload
  const fileUploadArea = document.getElementById("file-upload-area");
  const fileInput = document.getElementById("evidence-file");
  const fileNameDisplay = document.getElementById("file-name");

  fileUploadArea.addEventListener("click", function () {
    fileInput.click();
  });

  fileInput.addEventListener("change", function () {
    if (fileInput.files.length > 0) {
      const fileName = fileInput.files[0].name;
      fileNameDisplay.textContent = `File terpilih: ${fileName}`;
      fileUploadArea.style.borderColor = "#3498db";
    } else {
      fileNameDisplay.textContent = "";
      fileUploadArea.style.borderColor = "#ddd";
    }
  });

  // Drag and drop for file upload
  fileUploadArea.addEventListener("dragover", function (e) {
    e.preventDefault();
    fileUploadArea.style.borderColor = "#3498db";
    fileUploadArea.style.backgroundColor = "rgba(52, 152, 219, 0.1)";
  });

  fileUploadArea.addEventListener("dragleave", function () {
    fileUploadArea.style.borderColor = "#ddd";
    fileUploadArea.style.backgroundColor = "transparent";
  });

  fileUploadArea.addEventListener("drop", function (e) {
    e.preventDefault();
    fileUploadArea.style.borderColor = "#3498db";
    fileUploadArea.style.backgroundColor = "transparent";

    if (e.dataTransfer.files.length > 0) {
      fileInput.files = e.dataTransfer.files;
      const fileName = e.dataTransfer.files[0].name;
      fileNameDisplay.textContent = `File terpilih: ${fileName}`;
    }
  });
}

// Switch between tabs
function switchTab(tabName) {
  // Hide all tab contents
  document.getElementById("report-tab").classList.remove("active");
  document.getElementById("status-tab").classList.remove("active");
  document.getElementById("confirmation-section").classList.add("hidden");

  // Remove active class from all tabs
  document.getElementById("tab-report").classList.remove("active");
  document.getElementById("tab-status").classList.remove("active");

  // Show selected tab
  if (tabName === "report") {
    document.getElementById("report-tab").classList.add("active");
    document.getElementById("tab-report").classList.add("active");
  } else if (tabName === "status") {
    document.getElementById("status-tab").classList.add("active");
    document.getElementById("tab-status").classList.add("active");
  }
}

// Update active navigation
function updateNavActive(activeNavId) {
  document.getElementById("nav-report").classList.remove("active");
  document.getElementById("nav-status").classList.remove("active");
  document.getElementById(activeNavId).classList.add("active");
}

// Submit complaint form
function submitComplaint() {
  // Get form values
  const reporterName = document.getElementById("reporter-name").value.trim();
  const reporterId = document.getElementById("reporter-id").value.trim();
  const reporterRole = document.getElementById("reporter-role").value;
  const reporterEmail = document.getElementById("reporter-email").value.trim();
  const violationType = document.getElementById("violation-type").value;
  const violationDate = document.getElementById("violation-date").value;
  const violationTime = document.getElementById("violation-time").value;
  const violationLocation = document
    .getElementById("violation-location")
    .value.trim();
  const violationDescription = document
    .getElementById("violation-description")
    .value.trim();

  // Validate form
  if (!validateForm()) {
    return;
  }

  // Generate report ID
  const reportId = generateReportId();
  const submissionDate = new Date().toLocaleDateString("id-ID");

  // Create report object
  const report = {
    id: reportId,
    reporterName,
    reporterId,
    reporterRole,
    reporterEmail,
    violationType,
    violationDate,
    violationTime,
    violationLocation,
    violationDescription,
    submissionDate: new Date().toISOString().split("T")[0],
    status: "submitted",
    statusNotes: "Laporan telah diterima dan sedang menunggu verifikasi",
  };

  // Save to localStorage
  saveReport(report);

  // Show confirmation
  showConfirmation(report);

  // Reset form
  document.getElementById("complaint-form").reset();
  document.getElementById("file-name").textContent = "";
  fileUploadArea.style.borderColor = "#ddd";
}

// Validate form inputs
function validateForm() {
  let isValid = true;

  // Clear previous error messages
  clearErrors();

  // Validate name
  const name = document.getElementById("reporter-name").value.trim();
  if (name === "") {
    showError("name-error", "Nama lengkap wajib diisi");
    isValid = false;
  }

  // Validate ID
  const id = document.getElementById("reporter-id").value.trim();
  if (id === "") {
    showError("id-error", "NIM/NIS wajib diisi");
    isValid = false;
  }

  // Validate role
  const role = document.getElementById("reporter-role").value;
  if (role === "") {
    showError("role-error", "Peran pelapor wajib dipilih");
    isValid = false;
  }

  // Validate email
  const email = document.getElementById("reporter-email").value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    showError("email-error", "Email wajib diisi");
    isValid = false;
  } else if (!emailRegex.test(email)) {
    showError("email-error", "Format email tidak valid");
    isValid = false;
  }

  // Validate violation type
  const violationType = document.getElementById("violation-type").value;
  if (violationType === "") {
    showError("violation-error", "Jenis pelanggaran wajib dipilih");
    isValid = false;
  }

  // Validate date
  const violationDate = document.getElementById("violation-date").value;
  if (violationDate === "") {
    showError("date-error", "Tanggal kejadian wajib diisi");
    isValid = false;
  }

  // Validate location
  const location = document.getElementById("violation-location").value.trim();
  if (location === "") {
    showError("location-error", "Lokasi kejadian wajib diisi");
    isValid = false;
  }

  // Validate description
  const description = document
    .getElementById("violation-description")
    .value.trim();
  if (description === "") {
    showError("description-error", "Deskripsi kejadian wajib diisi");
    isValid = false;
  } else if (description.length < 20) {
    showError("description-error", "Deskripsi kejadian minimal 20 karakter");
    isValid = false;
  }

  return isValid;
}

// Show error message
function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.style.color = "#e74c3c";
  errorElement.style.fontSize = "0.9rem";
  errorElement.style.marginTop = "5px";
}

// Clear all error messages
function clearErrors() {
  const errorElements = document.querySelectorAll(".form-error");
  errorElements.forEach((element) => {
    element.textContent = "";
  });
}

// Generate unique report ID
function generateReportId() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const randomNum = Math.floor(Math.random() * 900) + 100;
  return `LP-${year}-${month}${day}${randomNum}`;
}

// Save report to localStorage
function saveReport(report) {
  let reports = JSON.parse(localStorage.getItem("complaintReports")) || [];
  reports.push(report);
  localStorage.setItem("complaintReports", JSON.stringify(reports));
}

// Show confirmation page
function showConfirmation(report) {
  // Set confirmation values
  document.getElementById("confirmation-id").textContent = report.id;
  document.getElementById("confirmation-name").textContent =
    report.reporterName;
  document.getElementById("confirmation-nim").textContent = report.reporterId;
  document.getElementById("confirmation-role").textContent =
    report.reporterRole;
  document.getElementById("confirmation-violation").textContent =
    report.violationType;
  document.getElementById("confirmation-date").textContent = formatDate(
    report.violationDate
  );
  document.getElementById("confirmation-location").textContent =
    report.violationLocation;
  document.getElementById("confirmation-submit-date").textContent = formatDate(
    report.submissionDate
  );

  // Show confirmation and hide other sections
  document.getElementById("report-tab").classList.remove("active");
  document.getElementById("status-tab").classList.remove("active");
  document.getElementById("tab-report").classList.remove("active");
  document.getElementById("tab-status").classList.remove("active");
  document.getElementById("confirmation-section").classList.remove("hidden");

  // Update recent reports
  loadRecentReports();
}

// Check report status
function checkReportStatus() {
  const reportId = document.getElementById("report-id-check").value.trim();
  const reporterId = document.getElementById("reporter-id-check").value.trim();

  if (!reportId || !reporterId) {
    alert("Harap masukkan ID Laporan dan NIM/NIS Anda");
    return;
  }

  const reports = JSON.parse(localStorage.getItem("complaintReports")) || [];
  const report = reports.find(
    (r) => r.id === reportId && r.reporterId === reporterId
  );

  if (report) {
    // Display report status
    document.getElementById("status-report-id").textContent = report.id;
    document.getElementById("status-reporter-name").textContent =
      report.reporterName;
    document.getElementById("status-violation-type").textContent =
      report.violationType;
    document.getElementById("status-violation-date").textContent = formatDate(
      report.violationDate
    );
    document.getElementById("status-submission-date").textContent = formatDate(
      report.submissionDate
    );
    document.getElementById("status-notes").textContent = report.statusNotes;

    // Set status badge
    const statusBadge = document.getElementById("status-badge");
    statusBadge.textContent = getStatusText(report.status);
    statusBadge.className = "status-badge " + getStatusClass(report.status);

    // Show results
    document.getElementById("status-results").classList.remove("hidden");
  } else {
    alert(
      "Laporan tidak ditemukan. Pastikan ID Laporan dan NIM/NIS sudah benar."
    );
    document.getElementById("status-results").classList.add("hidden");
  }

  // Update recent reports
  loadRecentReports();
}

// Load recent reports for current user
function loadRecentReports() {
  const reporterId =
    document.getElementById("reporter-id").value ||
    document.getElementById("reporter-id-check").value;

  if (!reporterId) {
    document.getElementById("recent-reports").classList.add("hidden");
    return;
  }

  const reports = JSON.parse(localStorage.getItem("complaintReports")) || [];
  const userReports = reports.filter((r) => r.reporterId === reporterId);

  const reportsList = document.getElementById("reports-list");
  reportsList.innerHTML = "";

  if (userReports.length === 0) {
    const noReports = document.createElement("p");
    noReports.textContent = "Anda belum memiliki laporan.";
    noReports.style.color = "#95a5a6";
    noReports.style.textAlign = "center";
    noReports.style.padding = "20px";
    reportsList.appendChild(noReports);
    return;
  }

  // Sort by submission date (newest first)
  userReports.sort(
    (a, b) => new Date(b.submissionDate) - new Date(a.submissionDate)
  );

  // Display up to 5 most recent reports
  const recentReports = userReports.slice(0, 5);

  recentReports.forEach((report) => {
    const reportCard = document.createElement("div");
    reportCard.className = "report-card";

    const statusClass = getStatusClass(report.status);
    const statusText = getStatusText(report.status);

    reportCard.innerHTML = `
                    <div class="report-header">
                        <div class="report-title">${report.violationType}</div>
                        <span class="status-badge ${statusClass}">${statusText}</span>
                    </div>
                    <div class="report-date">ID: ${
                      report.id
                    } | Tanggal: ${formatDate(report.submissionDate)}</div>
                    <div class="report-details">${report.violationDescription.substring(
                      0,
                      100
                    )}${
      report.violationDescription.length > 100 ? "..." : ""
    }</div>
                    <div style="font-size: 0.9rem; color: #7f8c8d;">Lokasi: ${
                      report.violationLocation
                    }</div>
                `;

    reportsList.appendChild(reportCard);
  });

  document.getElementById("recent-reports").classList.remove("hidden");
}

// Get status text based on status code
function getStatusText(status) {
  switch (status) {
    case "submitted":
      return "Diajukan";
    case "process":
      return "Dalam Proses";
    case "completed":
      return "Selesai";
    case "rejected":
      return "Ditolak";
    default:
      return "Diajukan";
  }
}

// Get status class based on status code
function getStatusClass(status) {
  switch (status) {
    case "submitted":
      return "status-submitted";
    case "process":
      return "status-process";
    case "completed":
      return "status-completed";
    case "rejected":
      return "status-rejected";
    default:
      return "status-submitted";
  }
}

// Format date to Indonesian format
function formatDate(dateString) {
  if (!dateString) return "-";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  const options = { day: "numeric", month: "long", year: "numeric" };
  return date.toLocaleDateString("id-ID", options);
}
