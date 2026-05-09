// =========================
// DOCUMENT FILTER
// =========================
let currentType = 'all';

function filterDocs(type, btn) {
    currentType = type;
    document.querySelectorAll('#documents .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    btn.classList.add('active');
    applyFilters();
}

function applyFilters() {
    const docs = document.querySelectorAll('.doc');
    const selectedDate = document.getElementById('dateFilter').value;
    const selectedRelevance = document.getElementById('relevanceFilter').value;

    docs.forEach(doc => {
        const typeMatch = currentType === 'all' || doc.classList.contains(currentType);
        const dateMatch = selectedDate === 'all' || doc.dataset.date === selectedDate;
        const relevanceMatch = selectedRelevance === 'all' || doc.dataset.relevance === selectedRelevance;

        if (typeMatch && dateMatch && relevanceMatch) {
            doc.style.display = 'block';
        } else {
            doc.style.display = 'none';
        }
    });
}

// =========================
// GALLERY FILTER
// =========================
function filterGallery(type, btn) {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        if (type === 'all' || item.classList.contains(type)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    document.querySelectorAll('#gallery .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    btn.classList.add('active');
}

// =========================
// IMAGE MODAL
// =========================
function showImage(src) {
    document.getElementById('modalImg').src = src;
    document.getElementById('downloadBtn').href = src;

    const modal = new bootstrap.Modal(document.getElementById('imgModal'));
    modal.show();
}

// =========================
// CONTACT FORM
// =========================
function submitForm() {
    var name = document.getElementById('nameInput').value.trim();
    var email = document.getElementById('emailInput').value.trim();
    var subject = document.getElementById('subjectInput').value.trim();
    var formMsg = document.getElementById('formMsg');

    if (!name || !email || !subject) {
        formMsg.innerHTML = '<div class="alert alert-danger">Please fill in Name, Email, and Subject.</div>';
        return;
    }

    if (!email.includes('@')) {
        formMsg.innerHTML = '<div class="alert alert-danger">Please enter a valid email.</div>';
        return;
    }

    formMsg.innerHTML = '<div class="alert alert-success">Thank you! Your message has been submitted.</div>';

    document.getElementById('nameInput').value = '';
    document.getElementById('emailInput').value = '';
    document.getElementById('subjectInput').value = '';
    document.getElementById('msgInput').value = '';
    document.getElementById('fileInput').value = '';
}