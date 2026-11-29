const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const activeCount = document.getElementById("activeCount");
const emptyState = document.getElementById("emptyState");

// متغير لتتبّع التصفية الحالية
let currentFilter = "all";

// ============================================
// TODO 2: دالة إضافة مهمة
// ============================================
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
        <input type="checkbox" class="task-checkbox">
        <span class="task-text">${text}</span>
        <button class="delete-btn">حذف</button>
    `;
    taskList.appendChild(li);
    taskInput.value = "";
    taskInput.focus();
    updateCounter();
    updateEmptyState();
}

// إضافة مستمع نقر (click) لزر الإضافة
addBtn.addEventListener("click", addTask);

// إضافة المهمة أيضًا عند الضغط على مفتاح Enter داخل حقل الإدخال
taskInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// ============================================
// TODO 3: تبديل حالة الإكمال
// ============================================
taskList.addEventListener("click", function(e) {
    if (e.target.classList.contains("task-checkbox")) {
        const li = e.target.closest(".task-item");
        li.classList.toggle("completed");
        updateCounter();
    }
});

// ============================================
// TODO 4: حذف المهمة مع حركة
// ============================================
taskList.addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-btn")) {
        const li = e.target.closest(".task-item");
        li.classList.add("removing");
        setTimeout(function() {
            li.remove();
            updateCounter();
            updateEmptyState();
        }, 300);
    }
});

// ============================================
// TODO 5: تصفية المهام
// ============================================
filterButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        filterButtons.forEach(function(b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        applyFilter();
    });
});

// دالة مساعدة لتطبيق التصفية الحالية
function applyFilter() {
    const tasks = taskList.querySelectorAll(".task-item");
    tasks.forEach(function(task) {
        if (currentFilter === "all") {
            task.style.display = "flex";
        } else if (currentFilter === "active") {
            if (task.classList.contains("completed")) {
                task.style.display = "none";
            } else {
                task.style.display = "flex";
            }
        } else if (currentFilter === "completed") {
            if (task.classList.contains("completed")) {
                task.style.display = "flex";
            } else {
                task.style.display = "none";
            }
        }
    });
}

// ============================================
// TODO 6: تعديل المهمة بالنقر المزدوج
// ============================================
taskList.addEventListener("dblclick", function(e) {
    if (e.target.classList.contains("task-text")) {
        const span = e.target;
        const currentText = span.textContent;
        const input = document.createElement("input");
        input.className = "task-text-input";
        input.value = currentText;
        span.replaceWith(input);
        input.focus();
        input.select();

        function save() {
            const newValue = input.value.trim();
            if (newValue === "") {
                input.closest(".task-item").remove();
                updateCounter();
                updateEmptyState();
            } else {
                const newSpan = document.createElement("span");
                newSpan.className = "task-text";
                newSpan.textContent = newValue;
                input.replaceWith(newSpan);
            }
        }

        input.addEventListener("blur", save);
        input.addEventListener("keydown", function(ev) {
            if (ev.key === "Enter") save();
        });
    }
});

// ============================================
// TODO 7: تحديث عدّاد المهام
// ============================================
function updateCounter() {
    const count = taskList.querySelectorAll(".task-item:not(.completed)").length;
    activeCount.textContent = count;
}

// ============================================
// TODO 8: حذف جميع المهام المكتملة
// ============================================
clearCompletedBtn.addEventListener("click", function() {
    const completed = taskList.querySelectorAll(".task-item.completed");
    completed.forEach(function(task) {
        task.classList.add("removing");
    });
    setTimeout(function() {
        completed.forEach(function(task) {
            task.remove();
        });
        updateCounter();
        updateEmptyState();
    }, 300);
});

// ============================================
// دالة مساعدة: تحديث حالة القائمة الفارغة
// ============================================
function updateEmptyState() {
    const tasks = taskList.querySelectorAll(".task-item");
    if (tasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }
}

// التهيئة عند بدء التشغيل
updateCounter();
updateEmptyState();