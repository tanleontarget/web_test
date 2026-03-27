// ==================== RANGE SLIDER ====================
document.getElementById('range-input').addEventListener('input', function () {
    document.getElementById('range-value').textContent = this.value;
});

// ==================== BUTTON CLICKS ====================
document.getElementById('btn-click').addEventListener('click', function () {
    document.getElementById('btn-click-result').textContent = 'Button clicked! Timestamp: ' + new Date().toLocaleTimeString();
});

document.getElementById('btn-double-click').addEventListener('dblclick', function () {
    document.getElementById('btn-double-click-result').textContent = 'Double clicked! Timestamp: ' + new Date().toLocaleTimeString();
});

document.getElementById('btn-right-click').addEventListener('contextmenu', function (e) {
    e.preventDefault();
    document.getElementById('btn-right-click-result').textContent = 'Right clicked! Timestamp: ' + new Date().toLocaleTimeString();
});

// Toggle button
document.getElementById('btn-toggle').addEventListener('click', function () {
    var isOff = this.classList.contains('toggle-off');
    this.classList.toggle('toggle-off', !isOff);
    this.classList.toggle('toggle-on', isOff);
    this.textContent = isOff ? 'ON' : 'OFF';
});

// Counter
var counterValue = 0;
document.getElementById('btn-increment').addEventListener('click', function () {
    counterValue++;
    document.getElementById('counter-value').textContent = counterValue;
});
document.getElementById('btn-decrement').addEventListener('click', function () {
    counterValue--;
    document.getElementById('counter-value').textContent = counterValue;
});

// ==================== SELECT ====================
document.getElementById('select-single').addEventListener('change', function () {
    document.getElementById('select-single-result').textContent = this.value ? 'Selected: ' + this.options[this.selectedIndex].text : '';
});

// ==================== CHECKBOXES ====================
function updateCheckboxResult() {
    var checked = [];
    document.querySelectorAll('input[name="skills"]:checked').forEach(function (cb) {
        checked.push(cb.value);
    });
    document.getElementById('checkbox-result').textContent = 'Selected: ' + (checked.length ? checked.join(', ') : 'none');
}

document.querySelectorAll('input[name="skills"]').forEach(function (cb) {
    cb.addEventListener('change', updateCheckboxResult);
});

document.getElementById('btn-check-all').addEventListener('click', function () {
    document.querySelectorAll('input[name="skills"]').forEach(function (cb) {
        cb.checked = true;
    });
    updateCheckboxResult();
});

document.getElementById('btn-uncheck-all').addEventListener('click', function () {
    document.querySelectorAll('input[name="skills"]').forEach(function (cb) {
        cb.checked = false;
    });
    updateCheckboxResult();
});

// ==================== RADIO BUTTONS ====================
document.querySelectorAll('input[name="color-choice"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
        document.getElementById('radio-result').textContent = 'Selected color: ' + this.value;
    });
});

// ==================== LINKS ====================
document.getElementById('link-js-alert').addEventListener('click', function (e) {
    e.preventDefault();
    alert('Link clicked! This is a JS alert from a link.');
});

// ==================== TABLE ====================
// Filter table
document.getElementById('table-search').addEventListener('input', function () {
    var filter = this.value.toLowerCase();
    var rows = document.querySelectorAll('#table-body tr');
    var visibleCount = 0;
    rows.forEach(function (row) {
        var text = row.textContent.toLowerCase();
        var match = text.indexOf(filter) !== -1;
        row.style.display = match ? '' : 'none';
        if (match) visibleCount++;
    });
    document.getElementById('table-row-count').textContent = 'Showing ' + visibleCount + ' rows';
});

// Sort by name
var sortAsc = true;
document.getElementById('btn-sort-name').addEventListener('click', function () {
    var tbody = document.getElementById('table-body');
    var rows = Array.from(tbody.querySelectorAll('tr'));
    rows.sort(function (a, b) {
        var aText = a.cells[1].textContent;
        var bText = b.cells[1].textContent;
        return sortAsc ? aText.localeCompare(bText) : bText.localeCompare(aText);
    });
    rows.forEach(function (row) { tbody.appendChild(row); });
    sortAsc = !sortAsc;
});

// Add row
var rowCount = 5;
document.getElementById('btn-add-row').addEventListener('click', function () {
    rowCount++;
    var tbody = document.getElementById('table-body');
    var tr = document.createElement('tr');
    tr.id = 'row-' + rowCount;
    var names = ['Frank', 'Grace', 'Hank', 'Ivy', 'Jack', 'Kate', 'Leo', 'Mia'];
    var roles = ['Admin', 'User', 'Editor'];
    var statuses = ['Active', 'Inactive', 'Pending'];
    var name = names[Math.floor(Math.random() * names.length)] + ' ' + 'Doe';
    var role = roles[Math.floor(Math.random() * roles.length)];
    var status = statuses[Math.floor(Math.random() * statuses.length)];
    var badgeClass = status === 'Active' ? 'badge-active' : (status === 'Inactive' ? 'badge-inactive' : 'badge-pending');
    tr.innerHTML =
        '<td>' + rowCount + '</td>' +
        '<td>' + name + '</td>' +
        '<td>' + name.toLowerCase().replace(' ', '.') + '@example.com</td>' +
        '<td>' + role + '</td>' +
        '<td><span class="badge ' + badgeClass + '">' + status + '</span></td>' +
        '<td><button class="btn-small btn-edit" data-row="' + rowCount + '">Edit</button> <button class="btn-small btn-delete" data-row="' + rowCount + '">Delete</button></td>';
    tbody.appendChild(tr);
    document.getElementById('table-row-count').textContent = 'Showing ' + tbody.querySelectorAll('tr').length + ' rows';
});

// Delete last row
document.getElementById('btn-delete-row').addEventListener('click', function () {
    var tbody = document.getElementById('table-body');
    var rows = tbody.querySelectorAll('tr');
    if (rows.length > 0) {
        tbody.removeChild(rows[rows.length - 1]);
        document.getElementById('table-row-count').textContent = 'Showing ' + (rows.length - 1) + ' rows';
    }
});

// Table edit/delete buttons (event delegation)
document.getElementById('table-body').addEventListener('click', function (e) {
    if (e.target.classList.contains('btn-edit')) {
        var row = e.target.closest('tr');
        var name = row.cells[1].textContent;
        alert('Editing: ' + name);
    }
    if (e.target.classList.contains('btn-delete')) {
        var delRow = e.target.closest('tr');
        if (confirm('Delete ' + delRow.cells[1].textContent + '?')) {
            delRow.remove();
            var tbody = document.getElementById('table-body');
            document.getElementById('table-row-count').textContent = 'Showing ' + tbody.querySelectorAll('tr').length + ' rows';
        }
    }
});

// ==================== ALERTS / CONFIRMS / PROMPTS ====================
document.getElementById('btn-alert').addEventListener('click', function () {
    alert('This is a JS Alert!');
    document.getElementById('alert-result').textContent = 'Alert was dismissed';
});

document.getElementById('btn-confirm').addEventListener('click', function () {
    var result = confirm('Do you confirm this action?');
    document.getElementById('alert-result').textContent = 'Confirm result: ' + (result ? 'OK (true)' : 'Cancel (false)');
});

document.getElementById('btn-prompt').addEventListener('click', function () {
    var result = prompt('What is your name?', 'Test User');
    document.getElementById('alert-result').textContent = 'Prompt result: ' + (result !== null ? '"' + result + '"' : 'Cancelled');
});

// ==================== MODAL ====================
document.getElementById('btn-open-modal').addEventListener('click', function () {
    document.getElementById('modal-overlay').style.display = 'flex';
});

document.getElementById('btn-modal-ok').addEventListener('click', function () {
    var val = document.getElementById('modal-input').value;
    document.getElementById('modal-overlay').style.display = 'none';
    document.getElementById('alert-result').textContent = 'Modal OK clicked. Input: "' + val + '"';
    document.getElementById('modal-input').value = '';
});

document.getElementById('btn-modal-cancel').addEventListener('click', function () {
    document.getElementById('modal-overlay').style.display = 'none';
    document.getElementById('modal-input').value = '';
    document.getElementById('alert-result').textContent = 'Modal cancelled';
});

document.getElementById('modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) {
        this.style.display = 'none';
        document.getElementById('modal-input').value = '';
    }
});

// ==================== TOAST NOTIFICATIONS ====================
function showToast(type, message) {
    var container = document.getElementById('toast-container');
    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.textContent = message;
    toast.id = 'toast-' + Date.now();
    container.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 3000);
}

document.getElementById('btn-toast-success').addEventListener('click', function () {
    showToast('success', '✅ Success! Operation completed.');
});
document.getElementById('btn-toast-error').addEventListener('click', function () {
    showToast('error', '❌ Error! Something went wrong.');
});
document.getElementById('btn-toast-info').addEventListener('click', function () {
    showToast('info', 'ℹ️ Info: This is informational.');
});

// ==================== DYNAMIC CONTENT ====================
// Load delayed content
document.getElementById('btn-load-content').addEventListener('click', function () {
    var area = document.getElementById('dynamic-content-area');
    area.textContent = '⏳ Loading...';
    this.disabled = true;
    var btn = this;
    setTimeout(function () {
        area.innerHTML = '<strong id="loaded-content">✅ Content loaded successfully!</strong> This appeared after a 2 second delay. Timestamp: ' + new Date().toLocaleTimeString();
        btn.disabled = false;
    }, 2000);
});

// Show / hide toggle
document.getElementById('btn-show-hide').addEventListener('click', function () {
    var el = document.getElementById('toggle-element');
    if (el.style.display === 'none') {
        el.style.display = '';
        el.textContent = 'Now you see me!';
    } else {
        el.style.display = 'none';
    }
});

// Add / remove elements
var dynamicCount = 0;
document.getElementById('btn-add-element').addEventListener('click', function () {
    dynamicCount++;
    var container = document.getElementById('dynamic-list');
    var el = document.createElement('div');
    el.className = 'result-box';
    el.id = 'dynamic-element-' + dynamicCount;
    el.textContent = 'Dynamic Element #' + dynamicCount + ' (added at ' + new Date().toLocaleTimeString() + ')';
    container.appendChild(el);
});

document.getElementById('btn-remove-element').addEventListener('click', function () {
    var container = document.getElementById('dynamic-list');
    if (container.lastChild) {
        container.removeChild(container.lastChild);
    }
});

// Progress bar
document.getElementById('btn-start-progress').addEventListener('click', function () {
    var bar = document.getElementById('progress-bar');
    var label = document.getElementById('progress-value');
    var val = 0;
    bar.value = 0;
    this.disabled = true;
    var btn = this;
    var interval = setInterval(function () {
        val += 2;
        bar.value = val;
        label.textContent = val + '%';
        if (val >= 100) {
            clearInterval(interval);
            btn.disabled = false;
        }
    }, 50);
});

// Countdown
document.getElementById('btn-start-countdown').addEventListener('click', function () {
    var display = document.getElementById('countdown-display');
    var count = 10;
    display.textContent = count;
    this.disabled = true;
    var btn = this;
    var interval = setInterval(function () {
        count--;
        display.textContent = count;
        if (count <= 0) {
            clearInterval(interval);
            display.textContent = '💥';
            btn.disabled = false;
        }
    }, 1000);
});

// Infinite scroll
document.getElementById('infinite-scroll-container').addEventListener('scroll', function () {
    var el = this;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
        var itemCount = el.querySelectorAll('.scroll-item').length;
        for (var i = 1; i <= 3; i++) {
            var item = document.createElement('div');
            item.className = 'scroll-item';
            item.id = 'scroll-item-' + (itemCount + i);
            item.textContent = 'Item ' + (itemCount + i);
            el.appendChild(item);
        }
    }
});

// ==================== DRAG AND DROP ====================
// Source -> Target
document.querySelectorAll('.draggable').forEach(function (item) {
    item.addEventListener('dragstart', function (e) {
        e.dataTransfer.setData('text/plain', this.id);
        this.classList.add('dragging');
    });
    item.addEventListener('dragend', function () {
        this.classList.remove('dragging');
    });
});

var dropTarget = document.getElementById('drop-target');
dropTarget.addEventListener('dragover', function (e) {
    e.preventDefault();
    this.classList.add('drag-over');
});
dropTarget.addEventListener('dragleave', function () {
    this.classList.remove('drag-over');
});
dropTarget.addEventListener('drop', function (e) {
    e.preventDefault();
    this.classList.remove('drag-over');
    var id = e.dataTransfer.getData('text/plain');
    var el = document.getElementById(id);
    if (el) {
        this.appendChild(el);
    }
});

// Also allow dropping back to source
var dragSource = document.getElementById('drag-source');
dragSource.addEventListener('dragover', function (e) { e.preventDefault(); });
dragSource.addEventListener('drop', function (e) {
    e.preventDefault();
    var id = e.dataTransfer.getData('text/plain');
    var el = document.getElementById(id);
    if (el) {
        this.appendChild(el);
    }
});

// Sortable list
var sortableList = document.getElementById('sortable-list');
var draggedItem = null;

sortableList.addEventListener('dragstart', function (e) {
    if (e.target.classList.contains('sortable-item')) {
        draggedItem = e.target;
        e.target.classList.add('dragging');
    }
});

sortableList.addEventListener('dragend', function (e) {
    if (e.target.classList.contains('sortable-item')) {
        e.target.classList.remove('dragging');
        draggedItem = null;
    }
});

sortableList.addEventListener('dragover', function (e) {
    e.preventDefault();
    var target = e.target.closest('.sortable-item');
    if (target && target !== draggedItem) {
        var rect = target.getBoundingClientRect();
        var midY = rect.top + rect.height / 2;
        if (e.clientY < midY) {
            sortableList.insertBefore(draggedItem, target);
        } else {
            sortableList.insertBefore(draggedItem, target.nextSibling);
        }
    }
});

// ==================== HOVER EFFECTS ====================
document.getElementById('hover-area').addEventListener('mouseenter', function () {
    document.getElementById('hover-result').textContent = 'Hover status: HOVERING ✅';
});
document.getElementById('hover-area').addEventListener('mouseleave', function () {
    document.getElementById('hover-result').textContent = 'Hover status: not hovering';
});

// ==================== CONTEXT MENU ====================
document.getElementById('context-menu-area').addEventListener('contextmenu', function (e) {
    e.preventDefault();
    var menu = document.getElementById('custom-context-menu');
    menu.style.display = 'block';
    menu.style.left = e.clientX + 'px';
    menu.style.top = e.clientY + 'px';
});

document.addEventListener('click', function () {
    document.getElementById('custom-context-menu').style.display = 'none';
});

document.querySelectorAll('.context-menu-item').forEach(function (item) {
    item.addEventListener('click', function () {
        document.getElementById('context-menu-result').textContent = 'Context menu result: ' + this.textContent.trim();
    });
});

// ==================== KEYBOARD EVENTS ====================
document.getElementById('keyboard-input').addEventListener('keydown', function (e) {
    document.getElementById('key-pressed').textContent = e.key;
    document.getElementById('key-code').textContent = e.code;
    var mods = [];
    if (e.ctrlKey) mods.push('Ctrl');
    if (e.shiftKey) mods.push('Shift');
    if (e.altKey) mods.push('Alt');
    if (e.metaKey) mods.push('Meta');
    document.getElementById('modifier-keys').textContent = mods.length ? mods.join(' + ') : 'None';
});

// ==================== ACCORDION ====================
document.querySelectorAll('.accordion-header').forEach(function (header) {
    header.addEventListener('click', function () {
        var body = this.nextElementSibling;
        var isOpen = body.classList.contains('open');

        // Close all
        document.querySelectorAll('.accordion-body').forEach(function (b) { b.classList.remove('open'); });
        document.querySelectorAll('.accordion-header').forEach(function (h) { h.classList.remove('active'); });

        // Toggle current
        if (!isOpen) {
            body.classList.add('open');
            this.classList.add('active');
        }
    });
});

// ==================== TABS ====================
document.querySelectorAll('.tab-header').forEach(function (tab) {
    tab.addEventListener('click', function () {
        document.querySelectorAll('.tab-header').forEach(function (t) { t.classList.remove('active'); });
        document.querySelectorAll('.tab-body').forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        document.getElementById(this.dataset.tab).classList.add('active');
    });
});

// ==================== FORM VALIDATION ====================
var form = document.getElementById('registration-form');

document.getElementById('form-bio').addEventListener('input', function () {
    document.getElementById('bio-char-count').textContent = this.value.length + '/200';
});

form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;

    // Clear errors
    document.querySelectorAll('.error-msg').forEach(function (el) { el.textContent = ''; });
    document.querySelectorAll('input.invalid, textarea.invalid').forEach(function (el) { el.classList.remove('invalid'); });

    var firstname = document.getElementById('form-firstname');
    if (!firstname.value.trim() || firstname.value.trim().length < 2) {
        document.getElementById('error-firstname').textContent = 'First name is required (min 2 chars)';
        firstname.classList.add('invalid');
        valid = false;
    }

    var lastname = document.getElementById('form-lastname');
    if (!lastname.value.trim() || lastname.value.trim().length < 2) {
        document.getElementById('error-lastname').textContent = 'Last name is required (min 2 chars)';
        lastname.classList.add('invalid');
        valid = false;
    }

    var email = document.getElementById('form-email');
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
        document.getElementById('error-email').textContent = 'Valid email is required';
        email.classList.add('invalid');
        valid = false;
    }

    var password = document.getElementById('form-password');
    if (!password.value || password.value.length < 8) {
        document.getElementById('error-password').textContent = 'Password must be at least 8 characters';
        password.classList.add('invalid');
        valid = false;
    }

    var confirm = document.getElementById('form-confirm-password');
    if (confirm.value !== password.value) {
        document.getElementById('error-confirm-password').textContent = 'Passwords do not match';
        confirm.classList.add('invalid');
        valid = false;
    }

    var age = document.getElementById('form-age');
    if (age.value && (parseInt(age.value) < 18 || parseInt(age.value) > 120)) {
        document.getElementById('error-age').textContent = 'Age must be between 18 and 120';
        age.classList.add('invalid');
        valid = false;
    }

    var terms = document.getElementById('form-terms');
    if (!terms.checked) {
        document.getElementById('error-terms').textContent = 'You must agree to the terms';
        valid = false;
    }

    if (valid) {
        document.getElementById('form-success-message').style.display = 'block';
        document.getElementById('form-success-name').textContent = firstname.value + ' ' + lastname.value;
    } else {
        document.getElementById('form-success-message').style.display = 'none';
    }
});

form.addEventListener('reset', function () {
    document.querySelectorAll('.error-msg').forEach(function (el) { el.textContent = ''; });
    document.querySelectorAll('input.invalid, textarea.invalid').forEach(function (el) { el.classList.remove('invalid'); });
    document.getElementById('form-success-message').style.display = 'none';
    document.getElementById('bio-char-count').textContent = '0/200';
});

// ==================== WINDOW HANDLING ====================
document.getElementById('btn-new-window').addEventListener('click', function () {
    window.open('about:blank', '_blank', 'width=400,height=300');
});

document.getElementById('btn-print').addEventListener('click', function () {
    window.print();
});

document.getElementById('btn-scroll-top').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('btn-scroll-bottom').addEventListener('click', function () {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
});

// ==================== BROWSER STORAGE ====================
document.getElementById('btn-set-local').addEventListener('click', function () {
    var key = document.getElementById('storage-key').value;
    var val = document.getElementById('storage-value').value;
    if (key) {
        localStorage.setItem(key, val);
        document.getElementById('storage-result').textContent = 'Local Storage set: ' + key + ' = ' + val;
    }
});

document.getElementById('btn-get-local').addEventListener('click', function () {
    var key = document.getElementById('storage-key').value;
    if (key) {
        var val = localStorage.getItem(key);
        document.getElementById('storage-result').textContent = 'Local Storage get: ' + key + ' = ' + (val !== null ? val : '(not found)');
    }
});

document.getElementById('btn-set-session').addEventListener('click', function () {
    var key = document.getElementById('storage-key').value;
    var val = document.getElementById('storage-value').value;
    if (key) {
        sessionStorage.setItem(key, val);
        document.getElementById('storage-result').textContent = 'Session Storage set: ' + key + ' = ' + val;
    }
});

document.getElementById('btn-get-session').addEventListener('click', function () {
    var key = document.getElementById('storage-key').value;
    if (key) {
        var val = sessionStorage.getItem(key);
        document.getElementById('storage-result').textContent = 'Session Storage get: ' + key + ' = ' + (val !== null ? val : '(not found)');
    }
});

document.getElementById('btn-clear-storage').addEventListener('click', function () {
    localStorage.clear();
    sessionStorage.clear();
    document.getElementById('storage-result').textContent = 'All storage cleared!';
});

// ==================== COOKIES ====================
document.getElementById('btn-set-cookie').addEventListener('click', function () {
    document.cookie = 'testCookie=automation_value; path=/; max-age=3600; SameSite=Lax';
    document.getElementById('cookie-result').textContent = 'Cookie set: testCookie=automation_value';
});

document.getElementById('btn-get-cookies').addEventListener('click', function () {
    var cookies = document.cookie || '(no cookies)';
    document.getElementById('cookie-result').textContent = 'Cookies: ' + cookies;
});

document.getElementById('btn-delete-cookies').addEventListener('click', function () {
    var cookies = document.cookie.split(';');
    cookies.forEach(function (c) {
        var name = c.split('=')[0].trim();
        document.cookie = name + '=; path=/; max-age=0';
    });
    document.getElementById('cookie-result').textContent = 'All cookies deleted!';
});

// ==================== SHADOW DOM ====================
(function () {
    var host = document.getElementById('shadow-host');
    if (host.attachShadow) {
        var shadow = host.attachShadow({ mode: 'open' });
        shadow.innerHTML =
            '<style>' +
            '  .shadow-box { padding: 1rem; background: #fef3c7; border: 2px solid #f59e0b; border-radius: 8px; }' +
            '  .shadow-box p { margin: 0.5rem 0; }' +
            '  .shadow-box button { padding: 0.4rem 1rem; background: #f59e0b; color: white; border: none; border-radius: 6px; cursor: pointer; }' +
            '</style>' +
            '<div class="shadow-box">' +
            '  <p id="shadow-text">This content is inside Shadow DOM</p>' +
            '  <input type="text" id="shadow-input" placeholder="Shadow DOM input">' +
            '  <button id="shadow-btn">Shadow Button</button>' +
            '  <p id="shadow-result"></p>' +
            '</div>';
        shadow.getElementById('shadow-btn').addEventListener('click', function () {
            shadow.getElementById('shadow-result').textContent = 'Shadow clicked! Value: ' + shadow.getElementById('shadow-input').value;
        });
    }
})();
