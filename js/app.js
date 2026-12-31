// StudyShare frontend preview. Firebase will replace demo-only localStorage logic.

const sampleNotes = [
    {
        id: "n1",
        title: "Data Structures - Unit 1 Notes",
        subject: "Data Structures",
        branch: "CSE",
        year: "2nd Year",
        type: "Subject Notes",
        description: "Clear notes covering fundamentals, arrays and linked lists.",
        by: "Student contributor"
    },
    {
        id: "n2",
        title: "Discrete Mathematics Question Paper",
        subject: "Discrete Mathematics",
        branch: "CSE",
        year: "2nd Year",
        type: "Question Paper",
        description: "Practice questions for revision and exam preparation.",
        by: "Student contributor"
    },
    {
        id: "n3",
        title: "DBMS Lab Manual",
        subject: "Database Management Systems",
        branch: "CSE",
        year: "3rd Year",
        type: "Lab Manual",
        description: "A collection of database lab exercises and examples.",
        by: "Student contributor"
    },
    {
        id: "n4",
        title: "Engineering Mathematics Notes",
        subject: "Mathematics",
        branch: "ECE",
        year: "1st Year",
        type: "Subject Notes",
        description: "Important concepts and worked examples for revision.",
        by: "Student contributor"
    },
    {
        id: "n5",
        title: "Java Programming Assignments",
        subject: "Java Programming",
        branch: "IT",
        year: "2nd Year",
        type: "Assignment",
        description: "Practice tasks covering Java programming fundamentals.",
        by: "Student contributor"
    },
    {
        id: "n6",
        title: "Computer Networks - Revision Notes",
        subject: "Computer Networks",
        branch: "CSE",
        year: "3rd Year",
        type: "Subject Notes",
        description: "Organized revision notes for key networking topics.",
        by: "Student contributor"
    }
];

const getStore = (key, fallback = []) => {
    try {
        return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
        return fallback;
    }
};

const setStore = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

function toggleMenu() {
    document.getElementById("mainNav")?.classList.toggle("open");
}

function toggleSidebar() {
    document.querySelector(".sidebar")?.classList.toggle("open");
}

function currentUser() {
    return getStore("ss_user", null);
}

function logout() {
    localStorage.removeItem("ss_user");
    location.href = "index.html";
}

function showMessage(id, message, success = false) {
    const el = document.getElementById(id);

    if (el) {
        el.textContent = message;
        el.style.color = success ? "#26966f" : "#b45c58";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const user = currentUser();
    const nameEl = document.getElementById("userName");
    const initial = document.getElementById("userInitial");
    const welcome = document.getElementById("welcomeTitle");

    if (user) {
        if (nameEl) {
            nameEl.textContent = user.name;
        }

        if (initial) {
            initial.textContent = user.name.charAt(0).toUpperCase();
        }

        if (welcome) {
            welcome.textContent = `Welcome, ${user.name.split(" ")[0]}!`;
        }
    }

    const login = document.getElementById("loginForm");

    login?.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const users = getStore("ss_users", []);
        const found = users.find(
            (u) => u.email === email && u.password === password
        );

        if (!found) {
            showMessage(
                "loginMessage",
                "Demo account not found. Create an account first."
            );
            return;
        }

        setStore("ss_user", { name: found.name, email: found.email });
        location.href = "dashboard.html";
    });

    document
        .getElementById("showLoginPassword")
        ?.addEventListener("change", (e) => {
            document.getElementById("loginPassword").type = e.target.checked
                ? "text"
                : "password";
        });

    document.getElementById("forgotLink")?.addEventListener("click", (e) => {
        e.preventDefault();
        showMessage(
            "loginMessage",
            "Password reset will be available after Firebase Authentication is connected."
        );
    });

    document
        .getElementById("signupForm")
        ?.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("fullName").value.trim();
            const email = document.getElementById("signupEmail").value.trim();
            const password =
                document.getElementById("signupPassword").value;
            const users = getStore("ss_users", []);

            if (users.some((u) => u.email === email)) {
                showMessage(
                    "signupMessage",
                    "An account with this email already exists."
                );
                return;
            }

            users.push({
                name,
                email,
                password,
                branch: document.getElementById("branch").value
            });
            setStore("ss_users", users);
            setStore("ss_user", { name, email });
            location.href = "dashboard.html";
        });

    document
        .getElementById("adminLoginForm")
        ?.addEventListener("submit", (e) => {
            e.preventDefault();
            showMessage(
                "adminMessage",
                "Admin sign-in is not active in this frontend preview. Configure Firebase Authentication and secure admin claims first."
            );
        });

    document
        .getElementById("materialFile")
        ?.addEventListener("change", (e) => {
            const f = e.target.files[0];
            document.getElementById("fileSelected").textContent =
                f ? f.name : "No file selected";
        });

    document
        .getElementById("uploadForm")
        ?.addEventListener("submit", (e) => {
            e.preventDefault();

            const file = document.getElementById("materialFile").files[0];

            if (!file) {
                return;
            }

            if (
                file.type !== "application/pdf" &&
                !file.name.toLowerCase().endsWith(".pdf")
            ) {
                showMessage("uploadMessage", "Please choose a PDF file.");
                return;
            }

            if (file.size > 10 * 1024 * 1024) {
                showMessage(
                    "uploadMessage",
                    "File is larger than the 10 MB demo limit."
                );
                return;
            }

            showMessage(
                "uploadMessage",
                "The PDF was validated. Actual upload will work after Firebase Storage is connected.",
                true
            );
        });

    renderNotes();
    renderMyUploads();
    renderBookmarks();
});

function allNotes() {
    return [...getStore("ss_uploads", []), ...sampleNotes];
}

function renderNotes() {
    const grid = document.getElementById("notesGrid");

    if (!grid) {
        return;
    }

    const q = (
        document.getElementById("searchNotes")?.value || ""
    ).toLowerCase();
    const type = document.getElementById("filterType")?.value || "";
    const branch = document.getElementById("filterBranch")?.value || "";
    const year = document.getElementById("filterYear")?.value || "";

    const notes = allNotes().filter(
        (n) =>
            (!q ||
                [n.title, n.subject, n.description]
                    .join(" ")
                    .toLowerCase()
                    .includes(q)) &&
            (!type || n.type === type) &&
            (!branch || n.branch === branch) &&
            (!year || n.year === year)
    );
    const saved = getStore("ss_bookmarks", []);

    grid.innerHTML =
        notes
            .map((n) => noteCard(n, saved.includes(n.id)))
            .join("") ||
        '<div class="panel">No matching materials found. Try changing your search or filters.</div>';

    const count = document.getElementById("resultCount");

    if (count) {
        count.textContent = `${notes.length} material${
            notes.length === 1 ? "" : "s"
        } shown`;
    }
}

function noteCard(n, saved) {
    return `<article class="note-card">
        <div class="note-card-top">
            <span class="note-file">PDF</span>
            <button class="bookmark-btn ${saved ? "saved" : ""}" title="Bookmark" onclick="toggleBookmark('${n.id}')">${saved ? "♥" : "♡"}</button>
        </div>
        <h3>${escapeHTML(n.title)}</h3>
        <p>${escapeHTML(
            n.description ||
                "Academic learning material shared with the community."
        )}</p>
        <div class="note-tags">
            <span>${escapeHTML(n.branch)}</span>
            <span>${escapeHTML(n.year)}</span>
            <span>${escapeHTML(n.type)}</span>
        </div>
        <div class="note-meta">
            <span>${escapeHTML(n.subject)}</span>
            <span class="note-action">${
                n.fileURL
                    ? `<a href="${n.fileURL}" target="_blank" rel="noopener">Open PDF ↗</a>`
                    : "Preview item"
            }</span>
        </div>
    </article>`;
}

function toggleBookmark(id) {
    let saved = getStore("ss_bookmarks", []);
    saved = saved.includes(id)
        ? saved.filter((x) => x !== id)
        : [...saved, id];
    setStore("ss_bookmarks", saved);
    renderNotes();
    renderBookmarks();
}

function renderBookmarks() {
    const el = document.getElementById("bookmarkList");

    if (!el) {
        return;
    }

    const saved = getStore("ss_bookmarks", []);
    const notes = allNotes().filter((n) => saved.includes(n.id));

    el.innerHTML =
        notes.map((n) => noteCard(n, true)).join("") ||
        '<div class="panel">You have not bookmarked any materials yet. Explore notes and tap the heart icon to save one.</div>';
}

function renderMyUploads() {
    const el = document.getElementById("myUploadsList");

    if (!el) {
        return;
    }

    const notes = getStore("ss_uploads", []);

    el.innerHTML =
        notes.map((n) => noteCard(n, false)).join("") ||
        '<div class="panel">You have not added any materials in this preview yet. Use Upload material to try the form.</div>';
}

function escapeHTML(s) {
    return String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[c]
    );
}
