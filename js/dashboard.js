/**
 * Dr. John Dashboard - JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
    initSidebar();
    initFilterTabs();
    initSearch();
    initChart();
});

/**
 * Sidebar toggle for mobile
 */
function initSidebar() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (sidebarToggle && sidebar && overlay) {
        sidebarToggle.addEventListener('click', function () {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', function () {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
}

/**
 * Filter tabs functionality
 */
function initFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const tableBody = document.getElementById('appointmentsTableBody');

    // Sample appointment data
    const appointments = [
        { name: 'Sarah Mitchell', email: 'sarah.m@email.com', avatar: 'https://i.pravatar.cc/150?img=1', service: 'Cardiology', date: 'Feb 03, 2026', time: '10:00 AM', status: 'confirmed' },
        { name: 'Michael Roberts', email: 'm.roberts@email.com', avatar: 'https://i.pravatar.cc/150?img=8', service: 'General Checkup', date: 'Feb 03, 2026', time: '11:30 AM', status: 'pending' },
        { name: 'Emily Johnson', email: 'emily.j@email.com', avatar: 'https://i.pravatar.cc/150?img=5', service: 'Video Consultation', date: 'Feb 03, 2026', time: '2:00 PM', status: 'confirmed' },
        { name: 'David Chen', email: 'd.chen@email.com', avatar: 'https://i.pravatar.cc/150?img=12', service: 'Cardiology', date: 'Feb 04, 2026', time: '9:00 AM', status: 'pending' },
        { name: 'Lisa Wang', email: 'lisa.w@email.com', avatar: 'https://i.pravatar.cc/150?img=25', service: 'Consultation', date: 'Feb 04, 2026', time: '3:30 PM', status: 'completed' },
        { name: 'James Wilson', email: 'j.wilson@email.com', avatar: 'https://i.pravatar.cc/150?img=32', service: 'Dermatology', date: 'Feb 05, 2026', time: '10:30 AM', status: 'confirmed' },
        { name: 'Amanda Brown', email: 'a.brown@email.com', avatar: 'https://i.pravatar.cc/150?img=44', service: 'Pediatrics', date: 'Feb 05, 2026', time: '2:00 PM', status: 'pending' },
        { name: 'Robert Taylor', email: 'r.taylor@email.com', avatar: 'https://i.pravatar.cc/150?img=53', service: 'Cardiology', date: 'Feb 06, 2026', time: '11:00 AM', status: 'completed' }
    ];

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;
            renderAppointments(filter, appointments, tableBody);
        });
    });
}

/**
 * Render appointments based on filter
 */
function renderAppointments(filter, appointments, container) {
    let filtered = appointments;

    if (filter !== 'all') {
        filtered = appointments.filter(a => {
            if (filter === 'assigned') {
                return a.status === 'confirmed';
            }
            return a.status === filter;
        });
    }

    container.innerHTML = filtered.map(apt => `
    <tr>
      <td>
        <div class="patient-cell">
          <img src="${apt.avatar}" alt="${apt.name}" class="patient-avatar">
          <div>
            <div class="patient-name">${apt.name}</div>
            <div class="patient-email">${apt.email}</div>
          </div>
        </div>
      </td>
      <td>${apt.service}</td>
      <td>${apt.date}</td>
      <td>${apt.time}</td>
      <td><span class="status-badge status-${apt.status}">${capitalizeFirst(apt.status)}</span></td>
      <td>
        <button class="action-btn">See more</button>
        <button class="more-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="1"/>
            <circle cx="12" cy="5" r="1"/>
            <circle cx="12" cy="19" r="1"/>
          </svg>
        </button>
      </td>
    </tr>
  `).join('');
}

/**
 * Capitalize first letter
 */
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Search functionality
 */
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const tableBody = document.getElementById('appointmentsTableBody');

    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            const query = e.target.value.toLowerCase();
            const rows = tableBody.querySelectorAll('tr');

            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }
}

/**
 * Initialize chart
 */
function initChart() {
    const canvas = document.getElementById('appointmentsChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.offsetWidth;
    const height = 250;

    canvas.width = width;
    canvas.height = height;

    // Chart data
    const data = [
        { label: 'Jan', value: 65 },
        { label: 'Feb', value: 85 },
        { label: 'Mar', value: 45 },
        { label: 'Apr', value: 75 },
        { label: 'May', value: 90 },
        { label: 'Jun', value: 70 },
        { label: 'Jul', value: 100 },
        { label: 'Aug', value: 80 },
        { label: 'Sep', value: 95 },
        { label: 'Oct', value: 60 },
        { label: 'Nov', value: 85 },
        { label: 'Dec', value: 75 }
    ];

    const maxValue = Math.max(...data.map(d => d.value));
    const padding = { top: 20, right: 20, bottom: 40, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    const barWidth = (chartWidth / data.length) * 0.6;
    const barGap = (chartWidth / data.length) * 0.4;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;

    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();

        // Y-axis labels
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'right';
        const labelValue = Math.round(maxValue - (maxValue / 5) * i);
        ctx.fillText(`${labelValue}%`, padding.left - 10, y + 4);
    }

    // Draw bars
    data.forEach((d, i) => {
        const x = padding.left + (chartWidth / data.length) * i + barGap / 2;
        const barHeight = (d.value / maxValue) * chartHeight;
        const y = padding.top + chartHeight - barHeight;

        // Create gradient
        const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
        gradient.addColorStop(0, '#374151');
        gradient.addColorStop(1, '#6B7280');

        // Draw bar with rounded corners
        ctx.fillStyle = gradient;
        roundedRect(ctx, x, y, barWidth, barHeight, 4);

        // X-axis labels
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(d.label, x + barWidth / 2, height - 10);
    });

    // Add peak indicator
    const peakIndex = data.findIndex(d => d.value === maxValue);
    const peakX = padding.left + (chartWidth / data.length) * peakIndex + barGap / 2 + barWidth / 2;
    const peakY = padding.top;

    ctx.fillStyle = '#1F2937';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${data[peakIndex].label}`, peakX, peakY - 5);
}

/**
 * Draw rounded rectangle
 */
function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height);
    ctx.lineTo(x, y + height);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}

// Redraw chart on window resize
let resizeTimeout;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initChart, 250);
});
