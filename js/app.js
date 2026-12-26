// Event handling rationale:
// addEventListener separates HTML structure from JS behavior.
// Direct listeners are suitable for fixed buttons and navigation links.
// Event delegation is useful for many dynamically created elements.
// UI events update STATE and synchronize the corresponding DOM.

// ZETA NEITO R03
// Central UI state: theme and mobile navigation.
const STATE = {
    theme: "dark",
    menuOpen: false,
    githubStatus: "idle",
    repositories: []
};

// ===== ZETA STEP 09-2 MENU START =====

(() => {
    "use strict";

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (!menuToggle || !navMenu) {
        console.error("[ZETA] Mobile menu elements not found.");
        return;
    }

    const mobileMedia = window.matchMedia("(max-width: 600px)");

    function setMenuState(isOpen) {
    STATE.menuOpen = Boolean(isOpen);

        navMenu.classList.toggle("is-open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "메뉴 닫기" : "메뉴 열기"
        );

        menuToggle.textContent = isOpen ? "×" : "☰";

    }

    menuToggle.addEventListener("click", () => {

        if (!mobileMedia.matches) {
            return;
        }

        const isOpen = STATE.menuOpen;

        setMenuState(!isOpen);

    });

    navMenu.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            if (mobileMedia.matches) {
                setMenuState(false);
            }

        });

    });

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            mobileMedia.matches &&
            navMenu.classList.contains("is-open")
        ) {

            setMenuState(false);
            menuToggle.focus();

        }

    });

    mobileMedia.addEventListener("change", () => {

        setMenuState(false);

    });

    setMenuState(false);

    document.documentElement.classList.add("js-enabled");

    console.info("[ZETA] Mobile menu initialized.");

})();

// ===== ZETA STEP 09-2 MENU END =====


// ===== ZETA STEP 09-3 THEME START =====

(() => {

    "use strict";

    const themeToggle =
        document.getElementById("theme-toggle");

    const root = document.documentElement;

    const storageKey = "zeta-portfolio-theme";

    if (!themeToggle) {

        console.error(
            "[ZETA] Theme button not found."
        );

        return;

    }

    function getSavedTheme() {

        try {

            const saved =
                localStorage.getItem(storageKey);

            if (
                saved === "dark" ||
                saved === "light"
            ) {

                return saved;

            }

        } catch (error) {

            console.warn(
                "[ZETA] Theme storage unavailable."
            );

        }

        return "dark";

    }

    function applyTheme(theme, save = true) {

        const selected =
            theme === "light" ? "light" : "dark";

        STATE.theme = selected;
        root.dataset.theme = selected;
        root.classList.toggle("light-theme", selected === "light");
        root.classList.toggle("dark-theme", selected === "dark");

        const isDark = selected === "dark";

        const actionLabel = isDark
            ? "라이트 모드로 전환"
            : "다크 모드로 전환";

        themeToggle.textContent = actionLabel;
        themeToggle.setAttribute("aria-label", actionLabel);
        themeToggle.title = actionLabel;
        themeToggle.removeAttribute("aria-pressed");

        if (save) {

            try {

                localStorage.setItem(
                    storageKey,
                    selected
                );

            } catch (error) {

                console.warn(
                    "[ZETA] Theme could not be saved."
                );

            }

        }

        console.info(
            "[ZETA] Theme applied:",
            selected
        );

    }

    themeToggle.addEventListener("click", () => {

        const current =
            STATE.theme;

        const next =
            current === "dark"
                ? "light"
                : "dark";

        applyTheme(next);

    });

    applyTheme(getSavedTheme(), false);

    console.info(
        "[ZETA] Theme system initialized."
    );

})();

// ===== ZETA STEP 09-3 THEME END =====


// ===== ZETA STEP 09-4 TYPING START =====

(function () {

    "use strict";

    function initTypingAnimation() {

        const typingElement =
            document.getElementById("typing-text");

        if (!typingElement) {
            return;
        }

        const fullText =
            typingElement.textContent.trim() ||
            "Engineering Meets AI";

        const typingSpeed = 80;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion) {

            typingElement.textContent = fullText;
            return;

        }

        const characters = Array.from(fullText);

        let index = 0;

        typingElement.setAttribute(
            "aria-label",
            fullText
        );

        typingElement.textContent = "";

        function typeNextCharacter() {

            if (index >= characters.length) {
                return;
            }

            typingElement.textContent +=
                characters[index];

            index += 1;

            if (index < characters.length) {

                window.setTimeout(
                    typeNextCharacter,
                    typingSpeed
                );

            }

        }

        typeNextCharacter();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initTypingAnimation,
            { once: true }
        );

    } else {

        initTypingAnimation();

    }

})();

// ===== ZETA STEP 09-4 TYPING END =====


// ===== ZETA STEP 09-5 SCROLL START =====

(function () {

    "use strict";

    function initScrollTop() {

        const scrollButton =
            document.getElementById("scroll-top");

        if (!scrollButton) {

            return;

        }

        const scrollThreshold = 300;

        function updateScrollButton() {

            const isVisible =
                window.scrollY >= scrollThreshold;

            scrollButton.classList.toggle(
                "is-visible",
                isVisible
            );

        }

        window.addEventListener(
            "scroll",
            updateScrollButton,
            { passive: true }
        );

        scrollButton.addEventListener(
            "click",
            function () {

                const reduceMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                window.scrollTo({

                    top: 0,

                    behavior: reduceMotion
                        ? "instant"
                        : "smooth"

                });

            }
        );

        updateScrollButton();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initScrollTop,
            { once: true }
        );

    } else {

        initScrollTop();

    }

})();

// ===== ZETA STEP 09-5 SCROLL END =====


// ===== ZETA STEP 09-6 CONTACT START =====

(function () {

    "use strict";

    function initContactForm() {

        const form =
            document.getElementById("contact-form");

        const nameInput =
            document.getElementById("name");

        const emailInput =
            document.getElementById("email");

        const messageInput =
            document.getElementById("message");

        const status =
            document.getElementById("form-status");

        if (
            !form ||
            !nameInput ||
            !emailInput ||
            !messageInput ||
            !status
        ) {
            return;
        }

        const submitButton =
            form.querySelector('button[type="submit"]');

        if (!submitButton) {
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        function showStatus(message, isSuccess) {

            status.textContent = message;

            status.style.color = isSuccess
                ? "var(--accent-primary)"
                : "#EF4444";

        }

        function showError(input, message) {

            input.setAttribute("aria-invalid", "true");

            showStatus(message, false);

            input.focus();

        }

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();

            [nameInput, emailInput, messageInput]
                .forEach(function (input) {

                    input.removeAttribute("aria-invalid");

                });

            if (!name) {

                showError(
                    nameInput,
                    "이름을 입력해 주세요."
                );

                return;

            }

            if (!email) {

                showError(
                    emailInput,
                    "이메일을 입력해 주세요."
                );

                return;

            }

            if (
                !emailPattern.test(email) ||
                emailInput.validity.typeMismatch
            ) {

                showError(
                    emailInput,
                    "올바른 이메일 형식을 입력해 주세요."
                );

                return;

            }

            if (!message) {

                showError(
                    messageInput,
                    "문의 내용을 입력해 주세요."
                );

                return;

            }

            showStatus(
                "입력값 검증이 완료되었습니다. " +
                "현재 실제 이메일 전송 기능은 지원하지 않습니다.",
                true
            );

        });

        [nameInput, emailInput, messageInput]
            .forEach(function (input) {

                input.addEventListener("input", function () {

                    input.removeAttribute("aria-invalid");

                    status.textContent = "";

                });

            });

        form.noValidate = true;

        submitButton.disabled = false;

        submitButton.textContent = "문의하기 (입력 검증)";

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initContactForm,
            { once: true }
        );

    } else {

        initContactForm();

    }

})();

// ===== ZETA STEP 09-6 CONTACT END =====


// ===== ZETA STEP 10 API START =====

(function () {

    "use strict";

    const GITHUB_USER = "cody26jade";

    const ALLOWED_REPOS = [
        "M_E1-1",
        "M_E1-2",
        "M_E1-3"
    ];

    const PROJECT_NAMES = {
        "M_E1-1": "Docker & NGINX",
        "M_E1-2": "Python Quiz Game",
        "M_E1-3": "Mini NPU Simulator"
    };

    const API_URL =
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`;

    function createRepositoryCard(repo) {

        const card = document.createElement("article");

        card.className = "project-card";

        const title = document.createElement("h3");

        title.textContent =
            PROJECT_NAMES[repo.name] || repo.name;

        const repository = document.createElement("p");

        repository.textContent =
            `Repository: ${repo.name}`;

        const language = document.createElement("p");

        language.textContent =
            `Language: ${repo.language || "Not specified"}`;

        const stars = document.createElement("p");

        stars.textContent =
            `Stars: ${Number(repo.stargazers_count) || 0}`;

        const link = document.createElement("a");

        link.href =
            `https://github.com/${GITHUB_USER}/${encodeURIComponent(repo.name)}`;

        link.textContent = "GitHub 저장소 보기";

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        card.append(
            title,
            repository,
            language,
            stars,
            link
        );

        return card;

    }

    async function loadGitHubProjects() {

        const status =
            document.getElementById("project-status");

        const container =
            document.getElementById("github-project-list");

        if (!status || !container) {
            return;
        }

        STATE.githubStatus = "loading";
        STATE.repositories = [];
        status.dataset.state = STATE.githubStatus;
        status.setAttribute("role", "status");

        status.setAttribute("aria-live", "polite");

        status.textContent =
            "GitHub 공개 프로젝트를 불러오는 중입니다.";

        container.replaceChildren();

        container.setAttribute("aria-busy", "true");

        const controller = new AbortController();

        const timeout = window.setTimeout(
            () => controller.abort(),
            10000
        );

        try {

            const response = await fetch(API_URL, {

                method: "GET",

                headers: {
                    "Accept": "application/vnd.github+json"
                },

                signal: controller.signal

            });

            if (!response.ok) {

                throw new Error(
                    `GitHub API HTTP ${response.status}`
                );

            }

            const data = await response.json();

            if (!Array.isArray(data)) {

                throw new Error(
                    "Invalid GitHub API response"
                );

            }

            const repositories = data.filter(repo =>

                repo &&
                repo.private === false &&
                repo.owner &&
                repo.owner.login.toLowerCase() ===
                    GITHUB_USER.toLowerCase() &&
                ALLOWED_REPOS.includes(repo.name)
            ).map(repo => ({
                name: repo.name,
                language: repo.language || "Not specified",
                stargazers_count: Number(repo.stargazers_count) || 0
            }));

            repositories.sort(

                (a, b) =>
                    ALLOWED_REPOS.indexOf(a.name) -
                    ALLOWED_REPOS.indexOf(b.name)

            );

            STATE.repositories = repositories;

            if (STATE.repositories.length === 0) {
                STATE.githubStatus = "empty";
                status.dataset.state = STATE.githubStatus;

                status.textContent =
                    "현재 표시할 공개 GitHub 프로젝트가 없습니다.";

                return;

            }

            const fragment =
                document.createDocumentFragment();

            STATE.repositories.forEach(repo => {

                fragment.appendChild(
                    createRepositoryCard(repo)
                );

            });

            container.appendChild(fragment);
            STATE.githubStatus = "success";
            status.dataset.state = STATE.githubStatus;

            status.textContent =
                `GitHub 공개 프로젝트 ${STATE.repositories.length}개 연동 완료`;

        } catch (error) {
            STATE.repositories = [];
            STATE.githubStatus =
                error.name === "AbortError" ? "timeout" : "error";
            status.dataset.state = STATE.githubStatus;

            container.replaceChildren();

            if (error.name === "AbortError") {

                status.textContent =
                    "GitHub API 응답 시간이 초과되었습니다.";

            } else {

                status.textContent =
                    "GitHub 프로젝트를 불러오지 못했습니다. 기존 프로젝트 목록은 정상적으로 이용할 수 있습니다.";

            }

            console.warn(
                "[ZETA] GitHub API:",
                error.message
            );

        } finally {

            window.clearTimeout(timeout);

            container.setAttribute(
                "aria-busy",
                "false"
            );

        }

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            loadGitHubProjects,
            { once: true }
        );

    } else {

        loadGitHubProjects();

    }

})();

// ===== ZETA STEP 10 API END =====
