// Remove .hovered logic completely

// Menu Toggle
let toggle = document.querySelector(".toggle");
let navigation = document.querySelector(".navigation");
let main = document.querySelector(".main");

toggle.onclick = function () {
  navigation.classList.toggle("active");
  main.classList.toggle("active");
};



// Show/hide actions menu for each user row, close on outside click, or on new click
function toggleActionsMenu(e, id) {
  e.stopPropagation();
  // Hide all first
  document.querySelectorAll('.users-action-dropdown-v2').forEach(el => el.style.display = 'none');
  const dropdown = document.getElementById('users-action-dropdown-' + id);
  dropdown.style.display = dropdown.style.display === 'flex' ? 'none' : 'flex';
  dropdown.style.flexDirection = 'column';
}

// Hide menu when clicking outside
document.addEventListener('click', function(e) {
  document.querySelectorAll('.users-action-dropdown-v2').forEach(el => el.style.display = 'none');
});

// --- Actions for menu (stub implementations) ---
function changeUserRole(e, id, role) {
  e.stopPropagation();
  // Change status in the table row
  const statusCell = document.querySelector(`#users-action-dropdown-${id}`).closest('tr').querySelector('.users-status-v2');
  statusCell.textContent = (role === 'Admin') ? 'Admin' : 'User';
  statusCell.className = 'users-status-v2 ' + (role === 'Admin' ? 'users-status-admin-v2' : 'users-status-active-v2');
  // Hide menu
  document.getElementById('users-action-dropdown-' + id).style.display = 'none';
}

function viewDetails(e, id) {
  e.stopPropagation();
  alert('View details for user ' + id);
  document.getElementById('users-action-dropdown-' + id).style.display = 'none';
}

function suspendUser(e, id) {
  e.stopPropagation();
  const statusCell = document.querySelector(`#users-action-dropdown-${id}`).closest('tr').querySelector('.users-status-v2');
  statusCell.textContent = 'Suspended';
  statusCell.className = 'users-status-v2 users-status-suspended-v2';
  document.getElementById('users-action-dropdown-' + id).style.display = 'none';
}

function deleteUser(e, id) {
  e.stopPropagation();
  if (confirm('Delete user ' + id + '?')) {
    document.querySelector(`#users-action-dropdown-${id}`).closest('tr').remove();
  }
}

// Optionally, style admin status
const style = document.createElement('style');
style.textContent = `
.users-status-admin-v2 { background: #e6f1fe; color: #247cff; }
`;
document.head.appendChild(style);










// Show popup when "New User" button is clicked
document.querySelector('.users-new-btn-v2').addEventListener('click', function() {
  document.getElementById('users-popup-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
});

// Hide popup when close button or overlay is clicked
document.getElementById('users-popup-close').addEventListener('click', closeUserPopup);
document.getElementById('users-popup-overlay').addEventListener('click', function(e) {
  if(e.target === this) closeUserPopup();
});

function closeUserPopup() {
  document.getElementById('users-popup-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

// (Optional) Handle form submission
document.getElementById('users-popup-form').addEventListener('submit', function(e) {
  e.preventDefault();
  // You can add your form submission logic here (AJAX, etc.)
  // For now, just close the popup and reset the form
  closeUserPopup();
  this.reset();
});





// User Table Filtering by User Type (Admin/Customer/Suspended/All)

const ADMIN_LABELS = ['Admin'];
const CUSTOMER_LABELS = ['User'];
const SUSPENDED_LABELS = ['Suspended'];

document.querySelector('.users-filter-select-v2').addEventListener('change', function() {
  const selected = this.value;
  const rows = document.querySelectorAll('.users-list-table-v2 tbody tr');

  rows.forEach(row => {
    const statusCell = row.querySelector('td:nth-child(5) .users-status-v2');
    if (!statusCell) {
      row.style.display = '';
      return;
    }
    const userType = statusCell.textContent.trim();

    if (selected === 'All') {
      row.style.display = '';
    } else if (selected === 'Admins' && ADMIN_LABELS.includes(userType)) {
      row.style.display = '';
    } else if (selected === 'Users' && CUSTOMER_LABELS.includes(userType)) {
      row.style.display = '';
    } else if (selected === 'Suspended' && SUSPENDED_LABELS.includes(userType)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
});







document.querySelectorAll('.admin-booking-card').forEach(function(card) {
  const approveBtn = card.querySelector('.booking-approve-btn');
  const cancelBtn = card.querySelector('.booking-cancel-btn');
  const deleteBtn = card.querySelector('.booking-delete-btn');
  const adminNote = card.querySelector('.admin-leave-note-textarea');
  const messageDiv = card.querySelector('.admin-action-message');

  approveBtn.addEventListener('click', function() {
    // Optionally, get the adminNote.value here to send to backend
    approveBtn.disabled = true;
    cancelBtn.disabled = false;
    approveBtn.classList.add('booking-action-disabled');
    cancelBtn.classList.remove('booking-action-disabled');
    messageDiv.textContent = "Approved successfully!";
    messageDiv.className = "admin-action-message approved";
    deleteBtn.style.display = "inline-flex";
    setTimeout(() => {
      messageDiv.classList.add('visible');
    }, 20);
  });

  cancelBtn.addEventListener('click', function() {
    // Optionally, get the adminNote.value here to send to backend
    cancelBtn.disabled = true;
    approveBtn.disabled = false;
    cancelBtn.classList.add('booking-action-disabled');
    approveBtn.classList.remove('booking-action-disabled');
    messageDiv.textContent = "Canceled successfully!";
    messageDiv.className = "admin-action-message canceled";
    deleteBtn.style.display = "inline-flex";
    setTimeout(() => {
      messageDiv.classList.add('visible');
    }, 20);
  });

  deleteBtn.addEventListener('click', function() {
    // Remove the booking card from DOM
    card.remove();
  });
});






