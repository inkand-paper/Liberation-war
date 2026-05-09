let currentType = 'all';

// Document Filtering logic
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

        doc.style.display = (typeMatch && dateMatch && relevanceMatch) ? 'block' : 'none';
    });
}

// Modal and Zoom Logic
let isZoomed = false;

function showImage(src) {
    const img = document.getElementById('modalImg');
    img.src = src;
    document.getElementById('downloadBtn').href = src;
    
    // Reset zoom state when opening new image
    img.style.transform = "scale(1)";
    isZoomed = false;

    const modal = new bootstrap.Modal(document.getElementById('imgModal'));
    modal.show();
}

// Toggle zoom on modal click
document.getElementById('modalImg').addEventListener('click', function() {
    if (!isZoomed) {
        this.style.transform = "scale(1.5)";
        this.style.cursor = "zoom-out";
        isZoomed = true;
    } else {
        this.style.transform = "scale(1)";
        this.style.cursor = "zoom-in";
        isZoomed = false;
    }
});

// Form Submission
function submitForm() {
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const subject = document.getElementById('subjectInput').value.trim();
    const formMsg = document.getElementById('formMsg');

    if (!name || !email || !subject) {
        formMsg.innerHTML = '<div class="alert alert-danger">Missing required fields.</div>';
        return;
    }

    if (!email.includes('@')) {
        formMsg.innerHTML = '<div class="alert alert-danger">Invalid email format.</div>';
        return;
    }

    formMsg.innerHTML = '<div class="alert alert-success">Submission successful!</div>';
    
    // Clear fields
    ['nameInput', 'emailInput', 'subjectInput', 'msgInput', 'fileInput'].forEach(id => {
        document.getElementById(id).value = '';
    });
}

function filterGallery(type, btn) {
    // 1. Find all items
    const items = document.querySelectorAll('.gallery-item');
    
    items.forEach(item => {
        // 2. Logic: Show if 'all' or if the item has the category class
        if (type === 'all' || item.classList.contains(type)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });

    // 3. Update the button "Active" vibe
    document.querySelectorAll('#gallery .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    btn.classList.add('active');
}