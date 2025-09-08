// script.js

// Set current year in footer
document.addEventListener('DOMContentLoaded', function () {
  const y = new Date().getFullYear();
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = y;
});

// Example: function to add a notice dynamically (আপনি চাইলে backend এ যোগ করবেন)
function addNotice(dateText, message) {
  const noticeList = document.getElementById('noticeList');
  if (!noticeList) return;
  const li = document.createElement('li');
  li.innerHTML = `<strong>${dateText}:</strong> ${message}`;
  noticeList.prepend(li);
}

// Example usage (ডেভেলপমেন্টে লাগবে)
 // addNotice('08 Sep 2025', 'নতুন নোটিশ — টেস্ট নোটিশ।');
