const STORAGE_KEY = 'cvforge_state';
const VERSIONS_KEY = 'cvforge_versions';
const SETTINGS_KEY = 'cvforge_settings';

const SECTION_COMPLETENESS_TARGETS = ['header', 'experience', 'education', 'skills', 'projects'];

const DEFAULT_SETTINGS = {
    theme: 'light',
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 1.6,
    pageMargin: 32,
    accentColor: '#6366f1',
};

const SECTION_TEMPLATES = {
    header: () => `
        <div class="resume-section" data-section="header">
            <h1 contenteditable="true" data-placeholder="Your Name">Your Name</h1>
            <p contenteditable="true" data-placeholder="Professional Title">Professional Title</p>
            <p contenteditable="true" data-placeholder="email@example.com | Phone | City, Country">email@example.com | Phone | City, Country</p>
            <p contenteditable="true" data-placeholder="LinkedIn URL | Portfolio URL">LinkedIn URL | Portfolio URL</p>
        </div>
    `,
    summary: () => `
        <div class="resume-section" data-section="summary">
            <h2 contenteditable="true" data-placeholder="Professional Summary">Professional Summary</h2>
            <p contenteditable="true" data-placeholder="Write a concise 2-3 sentence overview of your professional background, key strengths, and career goals.">Write a concise 2-3 sentence overview of your professional background, key strengths, and career goals.</p>
        </div>
    `,
    experience: () => `
        <div class="resume-section" data-section="experience">
            <h2 contenteditable="true" data-placeholder="Work Experience">Work Experience</h2>
            <div class="experience-item">
                <h3 contenteditable="true" data-placeholder="Job Title">Job Title</h3>
                <p contenteditable="true" data-placeholder="Company Name | City | Start Date - End Date">Company Name | City | Start Date - End Date</p>
                <ul>
                    <li contenteditable="true" data-placeholder="Describe a key achievement or responsibility">Describe a key achievement or responsibility</li>
                    <li contenteditable="true" data-placeholder="Quantify the impact where possible">Quantify the impact where possible</li>
                    <li contenteditable="true" data-placeholder="Another bullet point">Another bullet point</li>
                </ul>
            </div>
        </div>
    `,
    education: () => `
        <div class="resume-section" data-section="education">
            <h2 contenteditable="true" data-placeholder="Education">Education</h2>
            <h3 contenteditable="true" data-placeholder="Degree - Major">Degree - Major</h3>
            <p contenteditable="true" data-placeholder="University Name | City | Graduation Year">University Name | City | Graduation Year</p>
            <p contenteditable="true" data-placeholder="GPA: 3.8/4.0 | Relevant Coursework: Course 1, Course 2">GPA: 3.8/4.0 | Relevant Coursework: Course 1, Course 2</p>
        </div>
    `,
    skills: () => `
        <div class="resume-section" data-section="skills">
            <h2 contenteditable="true" data-placeholder="Skills">Skills</h2>
            <p contenteditable="true" data-placeholder="Languages: JavaScript, Python, SQL">Languages: JavaScript, Python, SQL</p>
            <p contenteditable="true" data-placeholder="Frameworks: React, Node.js, Express">Frameworks: React, Node.js, Express</p>
            <p contenteditable="true" data-placeholder="Tools: Git, Docker, AWS, Figma">Tools: Git, Docker, AWS, Figma</p>
            <p contenteditable="true" data-placeholder="Soft Skills: Leadership, Communication, Problem Solving">Soft Skills: Leadership, Communication, Problem Solving</p>
        </div>
    `,
    projects: () => `
        <div class="resume-section" data-section="projects">
            <h2 contenteditable="true" data-placeholder="Projects">Projects</h2>
            <div class="project-item">
                <h3 contenteditable="true" data-placeholder="Project Name">Project Name</h3>
                <p contenteditable="true" data-placeholder="Technologies: React, Node.js, MongoDB | Live Link | GitHub">Technologies: React, Node.js, MongoDB | Live Link | GitHub</p>
                <ul>
                    <li contenteditable="true" data-placeholder="Describe the project and your contribution">Describe the project and your contribution</li>
                    <li contenteditable="true" data-placeholder="Impact or outcome of the project">Impact or outcome of the project</li>
                </ul>
            </div>
        </div>
    `,
    certifications: () => `
        <div class="resume-section" data-section="certifications">
            <h2 contenteditable="true" data-placeholder="Certifications">Certifications</h2>
            <div class="cert-item">
                <h3 contenteditable="true" data-placeholder="Certification Name">Certification Name</h3>
                <p contenteditable="true" data-placeholder="Issuing Organization | Date Issued | Credential ID">Issuing Organization | Date Issued | Credential ID</p>
            </div>
        </div>
    `,
    languages: () => `
        <div class="resume-section" data-section="languages">
            <h2 contenteditable="true" data-placeholder="Languages">Languages</h2>
            <p contenteditable="true" data-placeholder="English: Native | Spanish: Intermediate | French: Beginner">English: Native | Spanish: Intermediate | French: Beginner</p>
        </div>
    `,
    volunteering: () => `
        <div class="resume-section" data-section="volunteering">
            <h2 contenteditable="true" data-placeholder="Volunteering">Volunteering</h2>
            <h3 contenteditable="true" data-placeholder="Role Title">Role Title</h3>
            <p contenteditable="true" data-placeholder="Organization | Location | Date Range">Organization | Location | Date Range</p>
            <p contenteditable="true" data-placeholder="Describe your contribution and impact">Describe your contribution and impact</p>
        </div>
    `,
    publications: () => `
        <div class="resume-section" data-section="publications">
            <h2 contenteditable="true" data-placeholder="Publications">Publications</h2>
            <div class="pub-item">
                <h3 contenteditable="true" data-placeholder="Publication Title">Publication Title</h3>
                <p contenteditable="true" data-placeholder="Journal or Conference | Year | Co-authors">Journal or Conference | Year | Co-authors</p>
            </div>
        </div>
    `,
};

const RESUME_TEMPLATES = [
    {
        id: 'minimal',
        label: 'Minimal',
        sections: ['header', 'summary', 'experience', 'education', 'skills'],
    },
    {
        id: 'technical',
        label: 'Technical',
        sections: ['header', 'skills', 'experience', 'projects', 'education', 'certifications'],
    },
    {
        id: 'academic',
        label: 'Academic',
        sections: ['header', 'summary', 'education', 'publications', 'experience', 'skills'],
    },
    {
        id: 'comprehensive',
        label: 'Comprehensive',
        sections: ['header', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'volunteering'],
    },
    {
        id: 'creative',
        label: 'Creative',
        sections: ['header', 'summary', 'projects', 'experience', 'skills', 'education'],
    },
    {
        id: 'entry-level',
        label: 'Entry Level',
        sections: ['header', 'summary', 'education', 'skills', 'projects', 'volunteering'],
    },
];

const COMMANDS = [
    { label: 'Export PDF', shortcut: 'Ctrl+P', action: 'exportPDF', group: 'Export' },
    { label: 'Export JSON', shortcut: '', action: 'exportJSON', group: 'Export' },
    { label: 'Export Plain Text', shortcut: '', action: 'exportPlainText', group: 'Export' },
    { label: 'Copy Plain Text', shortcut: '', action: 'copyPlainText', group: 'Export' },
    { label: 'Import JSON', shortcut: '', action: 'importJSON', group: 'Export' },
    { label: 'Print', shortcut: 'Ctrl+Shift+P', action: 'print', group: 'Export' },
    { label: 'Toggle Theme', shortcut: 'Ctrl+D', action: 'toggleTheme', group: 'View' },
    { label: 'Save Version', shortcut: 'Ctrl+S', action: 'saveVersion', group: 'Edit' },
    { label: 'Undo', shortcut: 'Ctrl+Z', action: 'undo', group: 'Edit' },
    { label: 'Redo', shortcut: 'Ctrl+Y', action: 'redo', group: 'Edit' },
    { label: 'Clear All', shortcut: '', action: 'clearAll', group: 'Edit' },
    { label: 'Version History', shortcut: '', action: 'toggleVersionHistory', group: 'View' },
    { label: 'Suggestions', shortcut: '', action: 'toggleSuggestions', group: 'View' },
    { label: 'Templates', shortcut: '', action: 'toggleTemplates', group: 'View' },
    { label: 'Add Header', shortcut: '', action: 'addSection:header', group: 'Sections' },
    { label: 'Add Summary', shortcut: '', action: 'addSection:summary', group: 'Sections' },
    { label: 'Add Experience', shortcut: '', action: 'addSection:experience', group: 'Sections' },
    { label: 'Add Education', shortcut: '', action: 'addSection:education', group: 'Sections' },
    { label: 'Add Skills', shortcut: '', action: 'addSection:skills', group: 'Sections' },
    { label: 'Add Projects', shortcut: '', action: 'addSection:projects', group: 'Sections' },
    { label: 'Add Certifications', shortcut: '', action: 'addSection:certifications', group: 'Sections' },
    { label: 'Add Languages', shortcut: '', action: 'addSection:languages', group: 'Sections' },
    { label: 'Add Volunteering', shortcut: '', action: 'addSection:volunteering', group: 'Sections' },
    { label: 'Add Publications', shortcut: '', action: 'addSection:publications', group: 'Sections' },
];

const SUGGESTION_RULES = [
    {
        id: 'quantify',
        type: 'warning',
        test: (text) => !/%|\d+ (percent|users|projects|team|members|hours|days|weeks|months|years)/.test(text.toLowerCase()),
        message: 'Add quantified achievements (numbers, percentages, scale) to make your experience stand out.',
    },
    {
        id: 'action-verbs',
        type: 'warning',
        test: (text) => {
            const verbs = ['led', 'built', 'developed', 'managed', 'created', 'improved', 'achieved', 'designed', 'implemented', 'launched', 'reduced', 'increased', 'delivered', 'collaborated'];
            return !verbs.some(v => text.toLowerCase().includes(v));
        },
        message: 'Use strong action verbs like "Led", "Built", "Developed", "Implemented" to begin your bullet points.',
    },
    {
        id: 'length-short',
        type: 'info',
        test: (text) => text.trim().length < 300,
        message: 'Your resume content is quite brief. Aim for at least 300 characters of substantive content.',
    },
    {
        id: 'contact-info',
        type: 'warning',
        test: (text) => !/([\w.-]+@[\w.-]+\.\w+)/.test(text),
        message: 'No email address detected. Add your contact information to the Header section.',
    },
    {
        id: 'skills-missing',
        type: 'info',
        test: (_, sectionTypes) => !sectionTypes.includes('skills'),
        message: 'A Skills section significantly improves ATS (Applicant Tracking System) pass rates. Consider adding one.',
    },
    {
        id: 'experience-missing',
        type: 'info',
        test: (_, sectionTypes) => !sectionTypes.includes('experience'),
        message: 'No Work Experience section found. This is typically the most important section of a resume.',
    },
    {
        id: 'summary-missing',
        type: 'info',
        test: (_, sectionTypes) => !sectionTypes.includes('summary'),
        message: 'A Professional Summary helps recruiters quickly understand your profile. Consider adding one.',
    },
    {
        id: 'keyword-density',
        type: 'info',
        test: (text) => {
            const techTerms = ['javascript', 'python', 'java', 'react', 'node', 'sql', 'css', 'html', 'api', 'agile', 'scrum', 'leadership', 'management', 'design', 'research'];
            return techTerms.filter(t => text.toLowerCase().includes(t)).length < 2;
        },
        message: 'Include relevant industry keywords and technologies to improve visibility with recruiters and ATS systems.',
    },
];

let state = {
    sections: [],
    settings: { ...DEFAULT_SETTINGS },
    versions: [],
    undoStack: [],
    redoStack: [],
    draggedSectionIndex: null,
    commandSelectedIndex: 0,
    filteredCommands: [],
};

function loadPersistedState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed.sections) state.sections = parsed.sections;
        }
    } catch (_) {}

    try {
        const rawSettings = localStorage.getItem(SETTINGS_KEY);
        if (rawSettings) {
            const parsed = JSON.parse(rawSettings);
            state.settings = { ...DEFAULT_SETTINGS, ...parsed };
        }
    } catch (_) {}

    try {
        const rawVersions = localStorage.getItem(VERSIONS_KEY);
        if (rawVersions) {
            const parsed = JSON.parse(rawVersions);
            if (Array.isArray(parsed)) state.versions = parsed;
        }
    } catch (_) {}
}

function getSectionsForPersistence() {
    const paper = getResumePaper();
    if (!paper) return state.sections;
    return Array.from(paper.querySelectorAll('.resume-section[data-section]')).map(section => ({
        type: section.dataset.section,
        html: section.innerHTML,
    }));
}

function writeStorageEntries(storage, entries) {
    const failedKeys = [];
    for (const [key, value] of entries) {
        try {
            storage.setItem(key, JSON.stringify(value));
        } catch (_) {
            failedKeys.push(key);
        }
    }
    return failedKeys;
}

function updateSaveStatus(status, message) {
    const element = document.getElementById('saveStatus');
    if (!element || (element.dataset.state === status && element.textContent === message)) return;
    element.dataset.state = status;
    element.textContent = message;
}

function persistState() {
    const sections = getSectionsForPersistence();
    state.sections = sections;

    let storage = null;
    try {
        storage = localStorage;
    } catch (_) {}

    const failedKeys = writeStorageEntries(storage, [
        [STORAGE_KEY, { sections }],
        [SETTINGS_KEY, state.settings],
        [VERSIONS_KEY, state.versions],
    ]);

    if (failedKeys.length === 0) {
        updateSaveStatus('saved', 'Saved');
        return true;
    }

    updateSaveStatus('error', 'Not saved — keep this tab open');
    return false;
}

function getResumePaper() {
    return document.getElementById('resumePaper');
}

function getDropHint() {
    return document.getElementById('dropHint');
}

let textEditGroupTarget = null;
let textEditGroupTimer = null;

function finishTextEditGroup() {
    if (textEditGroupTimer !== null) clearTimeout(textEditGroupTimer);
    textEditGroupTimer = null;
    textEditGroupTarget = null;
}

function getSelectionPoint(root, node, offset) {
    if (!node || !root.contains(node)) return null;
    const path = [];
    let current = node;
    while (current !== root) {
        const parent = current.parentNode;
        if (!parent) return null;
        path.unshift(Array.prototype.indexOf.call(parent.childNodes, current));
        current = parent;
    }
    return { path, offset };
}

function captureEditorSelection(root) {
    if (typeof window === 'undefined' || typeof window.getSelection !== 'function') return null;
    const selection = window.getSelection();
    if (!selection || !selection.anchorNode || !selection.focusNode) return null;
    const anchor = getSelectionPoint(root, selection.anchorNode, selection.anchorOffset);
    const focus = getSelectionPoint(root, selection.focusNode, selection.focusOffset);
    return anchor && focus ? { anchor, focus } : null;
}

function resolveSelectionPoint(root, point) {
    if (!point || !Array.isArray(point.path)) return null;
    let node = root;
    for (const index of point.path) {
        node = node.childNodes[index];
        if (!node) return null;
    }
    const limit = node.nodeType === 3 ? node.textContent.length : node.childNodes.length;
    return { node, offset: Math.max(0, Math.min(point.offset, limit)) };
}

function restoreEditorSelection(root, savedSelection) {
    if (!savedSelection || typeof window === 'undefined' || typeof window.getSelection !== 'function') return;
    const anchor = resolveSelectionPoint(root, savedSelection.anchor);
    const focus = resolveSelectionPoint(root, savedSelection.focus);
    const selection = window.getSelection();
    if (!anchor || !focus || !selection) return;
    try {
        if (typeof selection.setBaseAndExtent === 'function') {
            selection.setBaseAndExtent(anchor.node, anchor.offset, focus.node, focus.offset);
            return;
        }
        const range = document.createRange();
        range.setStart(anchor.node, anchor.offset);
        range.setEnd(focus.node, focus.offset);
        selection.removeAllRanges();
        selection.addRange(range);
    } catch (_) {}
}

function createEditorSnapshot(paper) {
    return {
        html: paper.innerHTML,
        selection: captureEditorSelection(paper),
    };
}

function restoreEditorSnapshot(paper, snapshot) {
    paper.innerHTML = snapshot.html;
    restoreToolbars();
    restoreEditorSelection(paper, snapshot.selection);
    updateAll();
}

function snapshotForUndo() {
    finishTextEditGroup();
    const paper = getResumePaper();
    state.undoStack.push(createEditorSnapshot(paper));
    if (state.undoStack.length > 50) state.undoStack.shift();
    state.redoStack = [];
    updateUndoRedoButtons();
}

function undo() {
    finishTextEditGroup();
    if (state.undoStack.length === 0) {
        showToast('Nothing to undo');
        return;
    }
    const paper = getResumePaper();
    state.redoStack.push(createEditorSnapshot(paper));
    restoreEditorSnapshot(paper, state.undoStack.pop());
    showToast('Undone');
}

function redo() {
    finishTextEditGroup();
    if (state.redoStack.length === 0) {
        showToast('Nothing to redo');
        return;
    }
    const paper = getResumePaper();
    state.undoStack.push(createEditorSnapshot(paper));
    restoreEditorSnapshot(paper, state.redoStack.pop());
    showToast('Redone');
}

function updateUndoRedoButtons() {
    const undoBtn = document.getElementById('undoBtn');
    const redoBtn = document.getElementById('redoBtn');
    if (undoBtn) undoBtn.disabled = state.undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = state.redoStack.length === 0;
}

function restoreToolbars() {
    const paper = getResumePaper();
    paper.querySelectorAll('.resume-section-wrapper').forEach(wrapper => {
        if (!wrapper.querySelector('.section-toolbar')) {
            attachSectionToolbar(wrapper);
        }
    });
    updateDropHint();
}

function updateDropHint() {
    const paper = getResumePaper();
    const hint = getDropHint();
    const hasContent = paper.querySelectorAll('.resume-section-wrapper').length > 0;
    if (hint) {
        hint.classList.toggle('hidden', hasContent);
    }
}

function getSectionTypes() {
    const paper = getResumePaper();
    return Array.from(paper.querySelectorAll('.resume-section[data-section]'))
        .map(el => el.dataset.section);
}

function addSection(sectionType, skipSnapshot) {
    if (!SECTION_TEMPLATES[sectionType]) return;
    if (!skipSnapshot) snapshotForUndo();

    const paper = getResumePaper();
    const hint = getDropHint();
    if (hint) hint.classList.add('hidden');

    const wrapper = document.createElement('div');
    wrapper.className = 'resume-section-wrapper';
    wrapper.innerHTML = SECTION_TEMPLATES[sectionType]();
    attachSectionToolbar(wrapper);
    makeSectionReorderable(wrapper);
    paper.appendChild(wrapper);
    applyResumeStyles();
    updateAll();
    wrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function attachSectionToolbar(wrapper) {
    let existing = wrapper.querySelector('.section-toolbar');
    if (existing) existing.remove();

    const toolbar = document.createElement('div');
    toolbar.className = 'section-toolbar';
    toolbar.setAttribute('aria-label', 'Section controls');
    toolbar.innerHTML = `
        <button class="toolbar-btn" data-action="moveup" title="Move section up" aria-label="Move section up">Up</button>
        <button class="toolbar-btn" data-action="movedown" title="Move section down" aria-label="Move section down">Down</button>
        <button class="toolbar-btn" data-action="duplicate" title="Duplicate section" aria-label="Duplicate section">Copy</button>
        <button class="toolbar-btn danger" data-action="delete" title="Delete section" aria-label="Delete section">Del</button>
    `;

    toolbar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        e.stopPropagation();
        if (action === 'moveup') moveSectionUp(wrapper);
        if (action === 'movedown') moveSectionDown(wrapper);
        if (action === 'duplicate') duplicateSection(wrapper);
        if (action === 'delete') deleteSection(wrapper);
    });

    wrapper.appendChild(toolbar);
}

function moveSectionUp(wrapper) {
    const paper = getResumePaper();
    const hint = getDropHint();
    const siblings = Array.from(paper.querySelectorAll('.resume-section-wrapper'));
    const idx = siblings.indexOf(wrapper);
    if (idx <= 0) return;
    snapshotForUndo();
    const prev = siblings[idx - 1];
    if (prev === hint) return;
    paper.insertBefore(wrapper, prev);
    updateAll();
    showToast('Section moved up');
}

function moveSectionDown(wrapper) {
    const paper = getResumePaper();
    const siblings = Array.from(paper.querySelectorAll('.resume-section-wrapper'));
    const idx = siblings.indexOf(wrapper);
    if (idx >= siblings.length - 1) return;
    snapshotForUndo();
    const next = siblings[idx + 1];
    paper.insertBefore(next, wrapper);
    updateAll();
    showToast('Section moved down');
}

function duplicateSection(wrapper) {
    snapshotForUndo();
    const clone = wrapper.cloneNode(true);
    attachSectionToolbar(clone);
    makeSectionReorderable(clone);
    wrapper.after(clone);
    applyResumeStyles();
    updateAll();
    showToast('Section duplicated');
}

function deleteSection(wrapper) {
    snapshotForUndo();
    wrapper.style.animation = 'sectionEnter 0.2s reverse both';
    setTimeout(() => {
        wrapper.remove();
        updateDropHint();
        updateAll();
    }, 200);
    showToast('Section removed');
}

function clearAllSections() {
    snapshotForUndo();
    const paper = getResumePaper();
    paper.querySelectorAll('.resume-section-wrapper').forEach(w => w.remove());
    updateDropHint();
    updateAll();
    showToast('Resume cleared');
}

function makeSectionReorderable(wrapper) {
    wrapper.setAttribute('draggable', 'true');

    wrapper.addEventListener('dragstart', (e) => {
        const paper = getResumePaper();
        const siblings = Array.from(paper.querySelectorAll('.resume-section-wrapper'));
        state.draggedSectionIndex = siblings.indexOf(wrapper);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', 'section-reorder');
        setTimeout(() => wrapper.style.opacity = '0.4', 0);
    });

    wrapper.addEventListener('dragend', () => {
        wrapper.style.opacity = '';
        state.draggedSectionIndex = null;
        document.querySelectorAll('.resume-section-wrapper.reorder-highlight').forEach(el => {
            el.classList.remove('reorder-highlight');
        });
    });

    wrapper.addEventListener('dragover', (e) => {
        if (e.dataTransfer.getData('text/plain') === 'section-reorder' || state.draggedSectionIndex !== null) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            wrapper.classList.add('reorder-highlight');
        }
    });

    wrapper.addEventListener('dragleave', () => {
        wrapper.classList.remove('reorder-highlight');
    });

    wrapper.addEventListener('drop', (e) => {
        const rawData = e.dataTransfer.getData('text/plain');
        if (rawData === 'section-reorder' && state.draggedSectionIndex !== null) {
            e.preventDefault();
            e.stopPropagation();
            const paper = getResumePaper();
            const siblings = Array.from(paper.querySelectorAll('.resume-section-wrapper'));
            const targetIndex = siblings.indexOf(wrapper);
            const draggedWrapper = siblings[state.draggedSectionIndex];
            if (draggedWrapper && targetIndex !== state.draggedSectionIndex) {
                snapshotForUndo();
                if (targetIndex > state.draggedSectionIndex) {
                    wrapper.after(draggedWrapper);
                } else {
                    wrapper.before(draggedWrapper);
                }
                updateAll();
            }
        }
        wrapper.classList.remove('reorder-highlight');
    });
}

function setupDragDropFromToolbox() {
    const chips = document.querySelectorAll('.section-chip');
    chips.forEach(chip => {
        chip.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', chip.dataset.section);
            e.dataTransfer.effectAllowed = 'copy';
            chip.classList.add('dragging');
        });

        chip.addEventListener('dragend', () => {
            chip.classList.remove('dragging');
        });

        chip.addEventListener('click', () => {
            addSection(chip.dataset.section);
            showToast(`${capitalizeFirst(chip.dataset.section)} section added`);
        });

        chip.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                addSection(chip.dataset.section);
                showToast(`${capitalizeFirst(chip.dataset.section)} section added`);
            }
        });
    });

    const paper = getResumePaper();

    paper.addEventListener('dragover', (e) => {
        if (state.draggedSectionIndex === null) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            paper.classList.add('drag-target-active');
        }
    });

    paper.addEventListener('dragleave', (e) => {
        if (!paper.contains(e.relatedTarget)) {
            paper.classList.remove('drag-target-active');
        }
    });

    paper.addEventListener('drop', (e) => {
        paper.classList.remove('drag-target-active');
        const sectionType = e.dataTransfer.getData('text/plain');
        if (sectionType && SECTION_TEMPLATES[sectionType] && sectionType !== 'section-reorder') {
            e.preventDefault();
            addSection(sectionType);
            showToast(`${capitalizeFirst(sectionType)} section added`);
        }
    });
}

function setupCommandPalette() {
    const overlay = document.getElementById('commandPaletteOverlay');
    const input = document.getElementById('commandInput');
    const list = document.getElementById('commandList');
    const openBtn = document.getElementById('commandPaletteBtn');

    function open() {
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
        input.value = '';
        state.commandSelectedIndex = 0;
        renderCommandList('');
        requestAnimationFrame(() => input.focus());
    }

    function close() {
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
    }

    function renderCommandList(query) {
        const q = query.toLowerCase().trim();
        state.filteredCommands = q
            ? COMMANDS.filter(c => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q))
            : COMMANDS;

        if (state.commandSelectedIndex >= state.filteredCommands.length) {
            state.commandSelectedIndex = 0;
        }

        if (state.filteredCommands.length === 0) {
            list.innerHTML = `<li class="command-item" style="color:var(--text-muted);cursor:default;">No commands found</li>`;
            return;
        }

        list.innerHTML = state.filteredCommands.map((cmd, i) => `
            <li class="command-item${i === state.commandSelectedIndex ? ' selected' : ''}"
                role="option"
                aria-selected="${i === state.commandSelectedIndex}"
                data-index="${i}"
                tabindex="-1">
                <span>${cmd.label}</span>
                <span class="command-item-badge">${cmd.shortcut || cmd.group}</span>
            </li>
        `).join('');

        list.querySelectorAll('.command-item').forEach(item => {
            item.addEventListener('click', () => {
                executeCommandByAction(state.filteredCommands[parseInt(item.dataset.index)].action);
                close();
            });
        });
    }

    input.addEventListener('input', (e) => {
        state.commandSelectedIndex = 0;
        renderCommandList(e.target.value);
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            state.commandSelectedIndex = Math.min(state.commandSelectedIndex + 1, state.filteredCommands.length - 1);
            renderCommandList(input.value);
            scrollCommandIntoView(list);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            state.commandSelectedIndex = Math.max(state.commandSelectedIndex - 1, 0);
            renderCommandList(input.value);
            scrollCommandIntoView(list);
        } else if (e.key === 'Enter') {
            const cmd = state.filteredCommands[state.commandSelectedIndex];
            if (cmd) {
                executeCommandByAction(cmd.action);
                close();
            }
        } else if (e.key === 'Escape') {
            close();
        }
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });

    if (openBtn) openBtn.addEventListener('click', open);

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            overlay.classList.contains('active') ? close() : open();
        }
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            toggleTheme();
        }
        if (e.ctrlKey && e.shiftKey && e.key === 'P') {
            e.preventDefault();
            window.print();
        }
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            saveVersion();
        }
        if (e.ctrlKey && e.key === 'z') {
            e.preventDefault();
            undo();
        }
        if ((e.ctrlKey && e.key === 'y') || (e.ctrlKey && e.shiftKey && e.key === 'Z')) {
            e.preventDefault();
            redo();
        }
    });
}

function scrollCommandIntoView(list) {
    const selected = list.querySelector('.selected');
    if (selected) selected.scrollIntoView({ block: 'nearest' });
}

function executeCommandByAction(action) {
    if (action.startsWith('addSection:')) {
        const type = action.split(':')[1];
        addSection(type);
        showToast(`${capitalizeFirst(type)} section added`);
        return;
    }
    const actionMap = {
        exportPDF: exportToPDF,
        exportJSON: exportToJSON,
        exportPlainText: exportPlainText,
        copyPlainText: copyPlainText,
        importJSON: triggerJSONImport,
        print: () => window.print(),
        toggleTheme: toggleTheme,
        saveVersion: saveVersion,
        undo: undo,
        redo: redo,
        clearAll: () => openClearConfirm(),
        toggleVersionHistory: () => toggleOverlay('versionHistoryOverlay'),
        toggleSuggestions: () => { buildSuggestions(); toggleOverlay('suggestionsOverlay'); },
        toggleTemplates: () => { buildTemplateGrid(); toggleOverlay('templateOverlay'); },
    };
    if (actionMap[action]) actionMap[action]();
}

function setupVersionHistory() {
    const versionBtn = document.getElementById('versionHistoryBtn');
    const saveBtn = document.getElementById('saveVersionBtn');
    const closeBtn = document.getElementById('closeVersionHistory');

    if (versionBtn) versionBtn.addEventListener('click', () => toggleOverlay('versionHistoryOverlay'));
    if (saveBtn) saveBtn.addEventListener('click', saveVersion);
    if (closeBtn) closeBtn.addEventListener('click', () => closeOverlay('versionHistoryOverlay'));
}

function saveVersion(labelOverride) {
    const paper = getResumePaper();
    const content = paper.innerHTML;
    const textContent = paper.innerText || '';
    const wordCount = textContent.split(/\s+/).filter(Boolean).length;
    const sectionTypes = getSectionTypes();

    const version = {
        timestamp: new Date().toISOString(),
        label: labelOverride || `Version ${state.versions.length + 1}`,
        content,
        wordCount,
        sectionCount: sectionTypes.length,
    };

    state.versions.unshift(version);
    if (state.versions.length > 30) state.versions.pop();
    persistState();
    renderVersionList();
    showToast('Version saved', 'success');
}

function renderVersionList() {
    const list = document.getElementById('versionList');
    if (!list) return;

    if (state.versions.length === 0) {
        list.innerHTML = `<div class="check-item" style="padding:1rem;">No saved versions yet. Use Save Version to create snapshots.</div>`;
        return;
    }

    list.innerHTML = state.versions.map((v, i) => `
        <div class="version-item" role="listitem">
            <div class="version-item-info">
                <span class="version-item-label">${escapeHTML(v.label)}</span>
                <span class="version-item-time">${formatDateTime(v.timestamp)} — ${v.wordCount} words, ${v.sectionCount} sections</span>
            </div>
            <div class="version-item-actions">
                <button class="btn btn-secondary" style="font-size:0.73rem;padding:0.3rem 0.7rem;" data-restore="${i}" aria-label="Restore version ${i + 1}">Restore</button>
                <button class="btn btn-ghost" style="font-size:0.73rem;padding:0.3rem 0.7rem;" data-delete-version="${i}" aria-label="Delete version ${i + 1}">Delete</button>
            </div>
        </div>
    `).join('');

    list.querySelectorAll('[data-restore]').forEach(btn => {
        btn.addEventListener('click', () => {
            restoreVersion(parseInt(btn.dataset.restore));
        });
    });

    list.querySelectorAll('[data-delete-version]').forEach(btn => {
        btn.addEventListener('click', () => {
            deleteVersion(parseInt(btn.dataset.deleteVersion));
        });
    });
}

function restoreVersion(index) {
    const version = state.versions[index];
    if (!version) return;
    snapshotForUndo();
    const paper = getResumePaper();
    paper.innerHTML = version.content;
    restoreToolbars();
    updateAll();
    closeOverlay('versionHistoryOverlay');
    showToast(`Restored: ${version.label}`, 'success');
}

function deleteVersion(index) {
    state.versions.splice(index, 1);
    persistState();
    renderVersionList();
    showToast('Version deleted');
}

function buildSuggestions() {
    const paper = getResumePaper();
    const text = paper.innerText || '';
    const sectionTypes = getSectionTypes();
    const list = document.getElementById('suggestionsList');
    if (!list) return;

    const results = SUGGESTION_RULES.filter(rule => rule.test(text, sectionTypes));

    if (results.length === 0) {
        list.innerHTML = `<div class="suggestion-item positive">Your resume looks strong. No major issues found.</div>`;
        return;
    }

    list.innerHTML = results.map(r => `
        <div class="suggestion-item ${r.type}">${escapeHTML(r.message)}</div>
    `).join('');
}

function buildTemplateGrid() {
    const grid = document.getElementById('templateGrid');
    if (!grid) return;

    grid.innerHTML = RESUME_TEMPLATES.map(tpl => `
        <div class="template-card" role="listitem" data-template="${tpl.id}" tabindex="0" aria-label="Apply ${tpl.label} template">
            <div class="template-card-preview">
                <div class="template-preview-name"></div>
                <div class="template-preview-line" style="width:55%"></div>
                <div class="template-preview-line" style="width:40%"></div>
                <div style="height:6px"></div>
                <div class="template-preview-line"></div>
                <div class="template-preview-line" style="width:80%"></div>
                <div class="template-preview-line template-preview-short"></div>
                <div style="height:6px"></div>
                <div class="template-preview-line"></div>
                <div class="template-preview-line" style="width:70%"></div>
                <div class="template-preview-line template-preview-short"></div>
            </div>
            <div class="template-card-label">${tpl.label}</div>
        </div>
    `).join('');

    grid.querySelectorAll('.template-card').forEach(card => {
        const apply = () => {
            const id = card.dataset.template;
            applyTemplate(id);
            closeOverlay('templateOverlay');
        };
        card.addEventListener('click', apply);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                apply();
            }
        });
    });
}

function applyTemplate(templateId) {
    const tpl = RESUME_TEMPLATES.find(t => t.id === templateId);
    if (!tpl) return;
    snapshotForUndo();
    const paper = getResumePaper();
    paper.querySelectorAll('.resume-section-wrapper').forEach(w => w.remove());
    updateDropHint();
    tpl.sections.forEach(sectionType => addSection(sectionType, true));
    updateAll();
    showToast(`Template "${tpl.label}" applied`, 'success');
}

function setupStyleControls() {
    const fontFamily = document.getElementById('fontFamilySelect');
    const fontSize = document.getElementById('fontSizeRange');
    const fontSizeValue = document.getElementById('fontSizeValue');
    const accentColor = document.getElementById('accentColorPicker');
    const lineHeight = document.getElementById('lineHeightRange');
    const lineHeightValue = document.getElementById('lineHeightValue');
    const pageMargin = document.getElementById('pageMarginRange');
    const pageMarginValue = document.getElementById('pageMarginValue');

    if (fontFamily) {
        fontFamily.value = state.settings.fontFamily;
        fontFamily.addEventListener('change', () => {
            state.settings.fontFamily = fontFamily.value;
            applyResumeStyles();
            persistState();
        });
    }

    if (fontSize) {
        fontSize.value = state.settings.fontSize;
        if (fontSizeValue) fontSizeValue.textContent = state.settings.fontSize;
        fontSize.addEventListener('input', () => {
            state.settings.fontSize = parseInt(fontSize.value);
            if (fontSizeValue) fontSizeValue.textContent = fontSize.value;
            applyResumeStyles();
            persistState();
        });
    }

    if (accentColor) {
        accentColor.value = state.settings.accentColor;
        accentColor.addEventListener('input', () => {
            state.settings.accentColor = accentColor.value;
            applyAccentColor(accentColor.value);
            persistState();
        });
    }

    if (lineHeight) {
        lineHeight.value = Math.round(state.settings.lineHeight * 10);
        if (lineHeightValue) lineHeightValue.textContent = state.settings.lineHeight.toFixed(1);
        lineHeight.addEventListener('input', () => {
            const val = parseInt(lineHeight.value) / 10;
            state.settings.lineHeight = val;
            if (lineHeightValue) lineHeightValue.textContent = val.toFixed(1);
            applyResumeStyles();
            persistState();
        });
    }

    if (pageMargin) {
        pageMargin.value = state.settings.pageMargin;
        if (pageMarginValue) pageMarginValue.textContent = state.settings.pageMargin;
        pageMargin.addEventListener('input', () => {
            state.settings.pageMargin = parseInt(pageMargin.value);
            if (pageMarginValue) pageMarginValue.textContent = pageMargin.value;
            applyResumeStyles();
            persistState();
        });
    }
}

function applyResumeStyles() {
    const paper = getResumePaper();
    if (!paper) return;
    paper.style.fontFamily = `${state.settings.fontFamily}, system-ui, sans-serif`;
    paper.style.fontSize = `${state.settings.fontSize}px`;
    paper.style.lineHeight = state.settings.lineHeight;
    paper.style.padding = `${state.settings.pageMargin}px`;
    applyAccentColor(state.settings.accentColor);
}

function applyAccentColor(hex) {
    const root = document.documentElement;
    root.style.setProperty('--accent', hex);
    const light = lightenColor(hex, 0.2);
    const dark = darkenColor(hex, 0.1);
    const ghost = hexToRgba(hex, 0.1);
    const ghostHover = hexToRgba(hex, 0.18);
    root.style.setProperty('--accent-light', light);
    root.style.setProperty('--accent-dark', dark);
    root.style.setProperty('--accent-ghost', ghost);
    root.style.setProperty('--accent-ghost-hover', ghostHover);
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

function lightenColor(hex, amount) {
    const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + Math.round(255 * amount));
    const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + Math.round(255 * amount));
    const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + Math.round(255 * amount));
    return `rgb(${r},${g},${b})`;
}

function darkenColor(hex, amount) {
    const r = Math.max(0, parseInt(hex.slice(1, 3), 16) - Math.round(255 * amount));
    const g = Math.max(0, parseInt(hex.slice(3, 5), 16) - Math.round(255 * amount));
    const b = Math.max(0, parseInt(hex.slice(5, 7), 16) - Math.round(255 * amount));
    return `rgb(${r},${g},${b})`;
}

function setupThemeToggle() {
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
        btn.addEventListener('click', toggleTheme);
    }
    applyTheme(state.settings.theme);
}

function toggleTheme() {
    state.settings.theme = state.settings.theme === 'light' ? 'dark' : 'light';
    applyTheme(state.settings.theme);
    persistState();
    showToast(`${capitalizeFirst(state.settings.theme)} theme activated`);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}

function setupExport() {
    const exportBtn = document.getElementById('exportPdfBtn');
    const exportJsonBtn = document.getElementById('exportJsonBtn');
    const exportTextBtn = document.getElementById('exportTextBtn');
    const copyTextBtn = document.getElementById('copyTextBtn');
    const importJsonBtn = document.getElementById('importJsonBtn');
    const jsonInput = document.getElementById('jsonFileInput');
    const printBtn = document.getElementById('printBtn');

    if (exportBtn) exportBtn.addEventListener('click', exportToPDF);
    if (exportJsonBtn) exportJsonBtn.addEventListener('click', exportToJSON);
    if (exportTextBtn) exportTextBtn.addEventListener('click', exportPlainText);
    if (copyTextBtn) copyTextBtn.addEventListener('click', copyPlainText);
    if (importJsonBtn) importJsonBtn.addEventListener('click', triggerJSONImport);
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    if (jsonInput) {
        jsonInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) importFromJSON(file);
            jsonInput.value = '';
        });
    }
}

// html2pdf.js comes from a CDN, so PDF export falls back to browser print when it is missing.
function resolvePdfExport(library) {
    return typeof library === 'function' ? 'html2pdf' : 'print';
}

function exportToPDF() {
    if (resolvePdfExport(typeof html2pdf === 'undefined' ? undefined : html2pdf) === 'print') {
        showToast('PDF library unavailable. Opening the browser print dialog instead.', 'info');
        window.print();
        return;
    }

    const paper = getResumePaper();
    const toolbars = paper.querySelectorAll('.section-toolbar');
    toolbars.forEach(t => { t.style.display = 'none'; });

    const options = {
        margin: 0.5,
        filename: 'resume.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    };

    html2pdf().set(options).from(paper).save().then(() => {
        toolbars.forEach(t => { t.style.display = ''; });
        showToast('PDF exported successfully', 'success');
    }).catch(() => {
        toolbars.forEach(t => { t.style.display = ''; });
        showToast('PDF export failed. Please try again.', 'error');
    });
}

function exportToJSON() {
    const paper = getResumePaper();
    const sections = Array.from(paper.querySelectorAll('.resume-section[data-section]')).map(el => ({
        type: el.dataset.section,
        html: el.innerHTML,
    }));

    const payload = {
        exportedAt: new Date().toISOString(),
        settings: state.settings,
        sections,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('JSON exported successfully', 'success');
}

const PLAIN_TEXT_SECTION_TITLES = {
    header: '',
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    languages: 'Languages',
    volunteering: 'Volunteering',
    publications: 'Publications',
};

const HTML_VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const HTML_BLOCK_TAGS = new Set([
    'address', 'article', 'aside', 'blockquote', 'dd', 'div', 'dl', 'dt', 'fieldset', 'figcaption', 'figure',
    'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li', 'main', 'nav', 'ol', 'p', 'pre',
    'section', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'ul',
]);
const HTML_SKIP_TAGS = new Set([
    'button', 'canvas', 'head', 'iframe', 'input', 'noscript', 'object', 'option', 'script', 'select', 'style',
    'svg', 'template', 'textarea', 'title',
]);
const HTML_NAMED_ENTITIES = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: ' ', thinsp: ' ',
    ndash: '\u2013', mdash: '\u2014', lsquo: '\u2018', rsquo: '\u2019', ldquo: '\u201c', rdquo: '\u201d',
    hellip: '\u2026', bull: '\u2022', middot: '\u00b7', copy: '\u00a9', reg: '\u00ae', trade: '\u2122',
    deg: '\u00b0', euro: '\u20ac', pound: '\u00a3', yen: '\u00a5', cent: '\u00a2', sect: '\u00a7', para: '\u00b6',
    times: '\u00d7', divide: '\u00f7', shy: '',
    aacute: '\u00e1', agrave: '\u00e0', acirc: '\u00e2', auml: '\u00e4', aring: '\u00e5', aelig: '\u00e6', ccedil: '\u00e7',
    eacute: '\u00e9', egrave: '\u00e8', ecirc: '\u00ea', euml: '\u00eb', iacute: '\u00ed', igrave: '\u00ec', icirc: '\u00ee',
    iuml: '\u00ef', ntilde: '\u00f1', oacute: '\u00f3', ograve: '\u00f2', ocirc: '\u00f4', ouml: '\u00f6', otilde: '\u00f5',
    oslash: '\u00f8', uacute: '\u00fa', ugrave: '\u00f9', ucirc: '\u00fb', uuml: '\u00fc', yacute: '\u00fd', yuml: '\u00ff',
    szlig: '\u00df',
};

function decodeHtmlEntities(text) {
    return String(text).replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g, (match, entity) => {
        if (entity[0] === '#') {
            const hex = entity[1] === 'x' || entity[1] === 'X';
            const code = parseInt(hex ? entity.slice(2) : entity.slice(1), hex ? 16 : 10);
            if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return match;
            try {
                return String.fromCodePoint(code);
            } catch (_) {
                return match;
            }
        }
        const named = HTML_NAMED_ENTITIES[entity.toLowerCase()];
        return named !== undefined ? named : match;
    });
}

function parseHtmlAttributes(source) {
    const attrs = {};
    const pattern = /([^\s=/"'>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let match;
    while ((match = pattern.exec(source))) {
        const name = match[1].toLowerCase();
        const raw = match[2] !== undefined ? match[2]
            : match[3] !== undefined ? match[3]
                : match[4] !== undefined ? match[4] : '';
        attrs[name] = raw;
    }
    return attrs;
}

function plainLinkText(label, href) {
    const cleanLabel = label.replace(/\s+/g, ' ').trim();
    if (!href) return cleanLabel;
    const isContact = /^(mailto|tel):/i.test(href);
    const destination = isContact ? href.replace(/^(mailto|tel):/i, '').trim() : href;
    if (!cleanLabel) return destination;
    if (/^mailto:/i.test(href) && cleanLabel.toLowerCase() === destination.toLowerCase()) return cleanLabel;
    if (/^tel:/i.test(href)) {
        const digits = value => value.replace(/[^\d+]/g, '');
        if (digits(cleanLabel) === digits(destination)) return cleanLabel;
    }
    const comparable = value => value
        .replace(/^https?:\/\//i, '')
        .replace(/^www\./i, '')
        .replace(/\/+$/, '')
        .toLowerCase();
    if (cleanLabel === href || comparable(cleanLabel) === comparable(destination)) return cleanLabel;
    return `${cleanLabel} (${destination})`;
}

// Convert the editor HTML of one section into plain lines. Blocks keep their
// document order; bullets become "- " items, headings become plain lines, and
// contenteditable placeholders, toolbars and other editor controls are dropped.
function plainTextBlocksFromHtml(html) {
    const source = String(html == null ? '' : html);
    const tokens = [];
    const tagPattern = /<!--[\s\S]*?-->|<\/?([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
    let cursor = 0;
    let match;
    while ((match = tagPattern.exec(source))) {
        if (match.index > cursor) tokens.push({ kind: 'text', value: source.slice(cursor, match.index) });
        cursor = tagPattern.lastIndex;
        if (match[0].startsWith('<!--')) continue;
        const name = match[1].toLowerCase();
        const closing = match[0].startsWith('</');
        const selfClosing = !closing && (match[0].endsWith('/>') || HTML_VOID_TAGS.has(name));
        tokens.push({
            kind: closing ? 'close' : 'open',
            name,
            attrs: closing ? {} : parseHtmlAttributes(match[2] || ''),
            selfClosing,
        });
    }
    if (cursor < source.length) tokens.push({ kind: 'text', value: source.slice(cursor) });

    const lines = [];
    let buffers = [{ text: '' }];
    const blockStack = [];
    const skipStack = [];
    let preDepth = 0;

    const appendText = (value) => {
        buffers[buffers.length - 1].text += value;
    };
    const collapse = (value) => value
        .split('\n')
        .map(line => line.replace(/[ \t\u00a0]+/g, ' ').trim())
        .filter(line => line.length > 0)
        .join('\n');
    const flushLines = (tag, placeholder) => {
        const text = collapse(buffers[0].text);
        buffers = [{ text: '' }];
        if (!text) return;
        if (placeholder !== null && placeholder !== undefined) {
            const expected = collapse(decodeHtmlEntities(placeholder));
            if (text === expected) return;
        }
        const kind = tag === 'h1' ? 'h1'
            : tag === 'h2' ? 'h2'
                : (tag === 'h3' || tag === 'h4' || tag === 'h5' || tag === 'h6') ? 'h3'
                    : tag === 'li' ? 'li' : 'p';
        text.split('\n').forEach((line, index) => {
            if (kind === 'li') lines.push({ kind: index === 0 ? 'li' : 'li-cont', text: line });
            else lines.push({ kind, text: line });
        });
    };
    const flushPending = () => {
        const frame = blockStack.length ? blockStack[blockStack.length - 1] : null;
        flushLines(frame ? frame.tag : 'p', frame ? frame.placeholder : null);
    };

    tokens.forEach(token => {
        if (token.kind === 'text') {
            if (skipStack.length > 0) return;
            const decoded = decodeHtmlEntities(token.value);
            appendText(preDepth > 0 ? decoded.replace(/\r\n?/g, '\n') : decoded.replace(/\s*\r?\n\s*/g, ' '));
            return;
        }
        const { name, attrs } = token;
        if (token.kind === 'open') {
            if (!token.selfClosing) {
                const className = (attrs.class || '');
                const hidden = HTML_SKIP_TAGS.has(name)
                    || attrs.contenteditable === 'false'
                    || (attrs['aria-hidden'] === 'true' && !HTML_BLOCK_TAGS.has(name))
                    || /\b(section-toolbar|no-export)\b/.test(className);
                if (hidden || skipStack.length > 0) {
                    skipStack.push(name);
                    return;
                }
            }
            if (skipStack.length > 0) return;
            if (name === 'br') {
                appendText('\n');
                return;
            }
            if (name === 'a') {
                if (!token.selfClosing) buffers.push({ text: '', href: decodeHtmlEntities(attrs.href || '').trim() });
                return;
            }
            if (name === 'pre') preDepth += 1;
            if (HTML_BLOCK_TAGS.has(name)) {
                flushPending();
                if (!token.selfClosing) {
                    blockStack.push({
                        tag: name,
                        placeholder: Object.prototype.hasOwnProperty.call(attrs, 'data-placeholder') ? attrs['data-placeholder'] : null,
                    });
                }
            }
            return;
        }
        // Closing tag
        if (skipStack.length > 0) {
            skipStack.pop();
            return;
        }
        if (name === 'a') {
            if (buffers.length > 1) {
                const frame = buffers.pop();
                appendText(plainLinkText(frame.text, frame.href));
            }
            return;
        }
        if (name === 'pre' && preDepth > 0) preDepth -= 1;
        if (HTML_BLOCK_TAGS.has(name)) {
            for (let index = blockStack.length - 1; index >= 0; index--) {
                if (blockStack[index].tag === name) {
                    const frame = blockStack[index];
                    const insideListItem = blockStack.slice(0, index + 1).some((item) => item.tag === 'li');
                    flushLines(insideListItem ? 'li' : name, frame.placeholder);
                    blockStack.length = index;
                    break;
                }
            }
        }
    });
    flushPending();
    return lines;
}

function formatPlainLines(lines) {
    return lines.map(line => {
        if (line.kind === 'li') return `- ${line.text}`;
        if (line.kind === 'li-cont') return `  ${line.text}`;
        return line.text;
    });
}

// Build an ATS-friendly plain-text resume from the editor's sections. Section
// order is preserved, headings and bullets stay readable, empty sections are
// omitted, and layout styling is ignored.
function plainTextFromSections(sections) {
    const blocks = [];
    (Array.isArray(sections) ? sections : []).forEach(section => {
        if (!section || typeof section !== 'object') return;
        const type = typeof section.type === 'string' ? section.type.trim().toLowerCase() : '';
        const lines = plainTextBlocksFromHtml(section.html);
        if (!lines.length) return;
        if (type === 'header') {
            blocks.push(formatPlainLines(lines).join('\n'));
            return;
        }
        let heading = null;
        const body = [];
        lines.forEach((line, index) => {
            if (index === 0 && (line.kind === 'h2' || line.kind === 'h1')) heading = line.text;
            else body.push(line);
        });
        // A heading without any body content is an empty section.
        if (!body.length) return;
        const title = heading || PLAIN_TEXT_SECTION_TITLES[type] || '';
        const rendered = title ? [title, ...formatPlainLines(body)] : formatPlainLines(body);
        blocks.push(rendered.join('\n'));
    });
    return blocks.join('\n\n');
}

function buildPlainTextResume() {
    const paper = getResumePaper();
    if (!paper) return '';
    const sections = Array.from(paper.querySelectorAll('.resume-section[data-section]')).map(el => ({
        type: el.dataset.section,
        html: el.innerHTML,
    }));
    return plainTextFromSections(sections);
}

function exportPlainText() {
    const text = buildPlainTextResume();
    if (!text) {
        showToast('Nothing to export yet. Add resume content first.', 'error');
        return;
    }
    try {
        const blob = new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `resume-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('Plain text exported successfully', 'success');
    } catch (_) {
        showToast('Plain text export failed. Please try again.', 'error');
    }
}

function fallbackCopyPlainText(text) {
    try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const copied = typeof document.execCommand === 'function' && document.execCommand('copy');
        area.remove();
        return Boolean(copied);
    } catch (_) {
        return false;
    }
}

async function copyPlainText() {
    const text = buildPlainTextResume();
    if (!text) {
        showToast('Nothing to copy yet. Add resume content first.', 'error');
        return;
    }
    let copied = false;
    try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(text);
            copied = true;
        }
    } catch (_) {
        copied = false;
    }
    if (!copied) copied = fallbackCopyPlainText(text);
    if (copied) showToast('Plain text copied to clipboard', 'success');
    else showToast('Could not copy automatically. Use Export Plain Text instead.', 'error');
}

function triggerJSONImport() {
    const input = document.getElementById('jsonFileInput');
    if (input) input.click();
}

const MAX_IMPORT_FILE_SIZE = 2 * 1024 * 1024;
const MAX_IMPORTED_SECTION_COUNT = 50;
const MAX_IMPORTED_SECTION_HTML_LENGTH = 250_000;
const IMPORTED_ALLOWED_TAGS = new Set([
    'div', 'p', 'h1', 'h2', 'h3', 'h4', 'span', 'strong', 'b', 'em', 'i', 'u',
    'ul', 'ol', 'li', 'a', 'br', 'hr', 'blockquote', 'code', 'pre', 'small', 'sup', 'sub',
]);
const IMPORTED_DANGEROUS_TAGS = new Set([
    'script', 'style', 'iframe', 'object', 'embed', 'applet', 'form', 'input', 'button',
    'select', 'option', 'textarea', 'link', 'meta', 'base', 'svg', 'math', 'video',
    'audio', 'source', 'img', 'picture', 'canvas', 'template', 'noscript',
]);
const IMPORTED_ALLOWED_CLASSES = new Set([
    'experience-item', 'project-item', 'cert-item', 'pub-item',
]);

function validateImportedSections(sections) {
    if (!Array.isArray(sections) || sections.length > MAX_IMPORTED_SECTION_COUNT) return false;
    const supportedTypes = new Set(Object.keys(SECTION_TEMPLATES));
    return sections.every(sec =>
        sec && typeof sec === 'object' && !Array.isArray(sec)
        && typeof sec.type === 'string' && supportedTypes.has(sec.type)
        && typeof sec.html === 'string' && sec.html.length <= MAX_IMPORTED_SECTION_HTML_LENGTH
    );
}

function validateImportedSettings(settings) {
    if (settings === undefined) return true;
    if (!settings || typeof settings !== 'object' || Array.isArray(settings)) return false;
    const allowedKeys = new Set(Object.keys(DEFAULT_SETTINGS));
    if (Object.keys(settings).some(key => !allowedKeys.has(key))) return false;
    if (settings.theme !== undefined && !['light', 'dark'].includes(settings.theme)) return false;
    if (settings.fontFamily !== undefined && (
        typeof settings.fontFamily !== 'string' ||
        !/^[a-zA-Z0-9 ,'-]{1,80}$/.test(settings.fontFamily)
    )) return false;
    if (settings.fontSize !== undefined && (
        typeof settings.fontSize !== 'number' || !Number.isFinite(settings.fontSize) ||
        settings.fontSize < 10 || settings.fontSize > 32
    )) return false;
    if (settings.lineHeight !== undefined && (
        typeof settings.lineHeight !== 'number' || !Number.isFinite(settings.lineHeight) ||
        settings.lineHeight < 1 || settings.lineHeight > 2.5
    )) return false;
    if (settings.pageMargin !== undefined && (
        typeof settings.pageMargin !== 'number' || !Number.isFinite(settings.pageMargin) ||
        settings.pageMargin < 0 || settings.pageMargin > 100
    )) return false;
    if (settings.accentColor !== undefined && (
        typeof settings.accentColor !== 'string' || !/^(?:#[0-9a-fA-F]{3}|#[0-9a-fA-F]{4}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8})$/.test(settings.accentColor)
    )) return false;
    return true;
}

function isSafeImportedHref(value) {
    if (typeof value !== 'string' || !value.trim()) return false;
    if (value.trim().startsWith('#')) return true;
    try {
        const base = typeof window !== 'undefined' && window.location?.origin
            ? window.location.origin
            : 'https://cvforge.invalid';
        const url = new URL(value.trim(), base);
        return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol);
    } catch (_) {
        return false;
    }
}

function sanitizeImportedNode(node) {
    if (node.nodeType === 3) return document.createTextNode(node.textContent || '');
    if (node.nodeType !== 1) return null;

    const tag = String(node.tagName || '').toLowerCase();
    if (IMPORTED_DANGEROUS_TAGS.has(tag)) return null;

    if (!IMPORTED_ALLOWED_TAGS.has(tag)) {
        const unwrapped = document.createDocumentFragment();
        Array.from(node.childNodes || []).forEach(child => {
            const cleanChild = sanitizeImportedNode(child);
            if (cleanChild) unwrapped.appendChild(cleanChild);
        });
        return unwrapped;
    }

    const clean = document.createElement(tag);
    if (tag === 'a') {
        const href = node.getAttribute('href');
        if (isSafeImportedHref(href)) {
            clean.setAttribute('href', href.trim());
            clean.setAttribute('rel', 'noopener noreferrer');
        }
    }

    if (node.getAttribute('contenteditable') === 'true') {
        clean.setAttribute('contenteditable', 'true');
    }
    const placeholder = node.getAttribute('data-placeholder');
    if (typeof placeholder === 'string' && placeholder.length <= 200) {
        clean.setAttribute('data-placeholder', placeholder);
    }
    const classes = String(node.getAttribute('class') || '')
        .split(/\s+/)
        .filter(className => IMPORTED_ALLOWED_CLASSES.has(className));
    if (classes.length) clean.setAttribute('class', classes.join(' '));

    Array.from(node.childNodes || []).forEach(child => {
        const cleanChild = sanitizeImportedNode(child);
        if (cleanChild) clean.appendChild(cleanChild);
    });
    return clean;
}

function sanitizeImportedHtml(html) {
    if (typeof html !== 'string') throw new TypeError('Imported section HTML must be a string.');
    const template = document.createElement('template');
    template.innerHTML = html;
    const fragment = document.createDocumentFragment();
    Array.from(template.content.childNodes).forEach(node => {
        const cleanNode = sanitizeImportedNode(node);
        if (cleanNode) fragment.appendChild(cleanNode);
    });
    return fragment;
}

function importFromJSON(file) {
    if (!file || (Number.isFinite(file.size) && file.size > MAX_IMPORT_FILE_SIZE)) {
        showToast('Import file is too large. Maximum size is 2 MB.', 'error');
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const raw = String(e.target.result ?? '');
            if (raw.length > MAX_IMPORT_FILE_SIZE) {
                showToast('Import file is too large. Maximum size is 2 MB.', 'error');
                return;
            }
            const data = JSON.parse(raw);
            if (!data || typeof data !== 'object' || Array.isArray(data) ||
                !validateImportedSections(data.sections) || !validateImportedSettings(data.settings)) {
                showToast('Invalid JSON format. Expected a supported CV Forge export file.', 'error');
                return;
            }

            // Sanitize every section before changing the editor, so a bad import cannot
            // leave the current résumé partially replaced.
            const sanitizedSections = data.sections.map(sec => ({
                type: sec.type,
                content: sanitizeImportedHtml(sec.html),
            }));

            snapshotForUndo();
            const paper = getResumePaper();
            paper.querySelectorAll('.resume-section-wrapper').forEach(w => w.remove());

            sanitizedSections.forEach(sec => {
                const wrapper = document.createElement('div');
                wrapper.className = 'resume-section-wrapper';
                const section = document.createElement('div');
                section.className = 'resume-section';
                section.setAttribute('data-section', sec.type);
                section.appendChild(sec.content);
                wrapper.appendChild(section);
                attachSectionToolbar(wrapper);
                makeSectionReorderable(wrapper);
                paper.appendChild(wrapper);
            });

            if (data.settings) {
                state.settings = { ...DEFAULT_SETTINGS, ...data.settings };
                syncStyleControls();
            }

            updateDropHint();
            applyResumeStyles();
            updateAll();
            showToast('Resume imported successfully', 'success');
        } catch (_) {
            showToast('Failed to import JSON. Check the file and try again.', 'error');
        }
    };
    reader.readAsText(file);
}

function syncStyleControls() {
    const s = state.settings;
    const fontFamily = document.getElementById('fontFamilySelect');
    const fontSize = document.getElementById('fontSizeRange');
    const fontSizeValue = document.getElementById('fontSizeValue');
    const accentColor = document.getElementById('accentColorPicker');
    const lineHeight = document.getElementById('lineHeightRange');
    const lineHeightValue = document.getElementById('lineHeightValue');
    const pageMargin = document.getElementById('pageMarginRange');
    const pageMarginValue = document.getElementById('pageMarginValue');

    if (fontFamily) fontFamily.value = s.fontFamily;
    if (fontSize) { fontSize.value = s.fontSize; if (fontSizeValue) fontSizeValue.textContent = s.fontSize; }
    if (accentColor) accentColor.value = s.accentColor;
    if (lineHeight) { lineHeight.value = Math.round(s.lineHeight * 10); if (lineHeightValue) lineHeightValue.textContent = s.lineHeight.toFixed(1); }
    if (pageMargin) { pageMargin.value = s.pageMargin; if (pageMarginValue) pageMarginValue.textContent = s.pageMargin; }

    applyTheme(s.theme);
}

function setupClearConfirm() {
    const clearBtn = document.getElementById('clearBtn');
    const cancelBtn = document.getElementById('cancelClearBtn');
    const confirmBtn = document.getElementById('confirmClearBtn');

    if (clearBtn) clearBtn.addEventListener('click', openClearConfirm);
    if (cancelBtn) cancelBtn.addEventListener('click', () => closeOverlay('clearConfirmOverlay'));
    if (confirmBtn) confirmBtn.addEventListener('click', () => {
        clearAllSections();
        closeOverlay('clearConfirmOverlay');
    });
}

function openClearConfirm() {
    renderVersionList();
    toggleOverlay('clearConfirmOverlay');
}

const panelOverlayOpeners = new Map();
const panelOverlayTemporaryTabStops = new Map();
const PANEL_OVERLAY_FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

function getPanelOverlayFocusableElements(overlay) {
    return Array.from(overlay.querySelectorAll(PANEL_OVERLAY_FOCUSABLE_SELECTOR))
        .filter(element => !element.disabled && element.getAttribute('aria-hidden') !== 'true' && element.getClientRects().length > 0);
}

function focusPanelOverlay(overlay) {
    const focusable = getPanelOverlayFocusableElements(overlay);
    if (focusable.length) {
        focusable[0].focus();
        return;
    }

    const target = overlay.querySelector('.overlay-panel') || overlay;
    if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
        panelOverlayTemporaryTabStops.set(overlay.id, target);
    }
    target.focus();
}

function setupOverlayCloseButtons() {
    const closeTemplates = document.getElementById('closeTemplates');
    const closeSuggestions = document.getElementById('closeSuggestions');

    if (closeTemplates) closeTemplates.addEventListener('click', () => closeOverlay('templateOverlay'));
    if (closeSuggestions) closeSuggestions.addEventListener('click', () => closeOverlay('suggestionsOverlay'));

    document.querySelectorAll('.panel-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeOverlay(overlay.id);
        });
    });

    document.addEventListener('keydown', (e) => {
        const activeOverlays = Array.from(document.querySelectorAll('.panel-overlay.active'));
        const overlay = activeOverlays[activeOverlays.length - 1];
        if (!overlay) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            closeOverlay(overlay.id);
            return;
        }

        if (e.key !== 'Tab') return;
        const focusable = getPanelOverlayFocusableElements(overlay);
        if (!focusable.length) {
            e.preventDefault();
            focusPanelOverlay(overlay);
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || !overlay.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !overlay.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
        }
    });
}

function toggleOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const isActive = el.classList.contains('active');
    if (isActive) {
        closeOverlay(id);
    } else {
        const activeElement = document.activeElement;
        const opener = activeElement?.closest?.('#commandPaletteOverlay')
            ? document.getElementById('commandPaletteBtn') || activeElement
            : activeElement;
        panelOverlayOpeners.set(id, opener);
        el.classList.add('active');
        el.setAttribute('aria-hidden', 'false');
        requestAnimationFrame(() => {
            if (el.classList.contains('active')) focusPanelOverlay(el);
        });
    }
}

function closeOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('active');
    el.setAttribute('aria-hidden', 'true');

    const temporaryTabStop = panelOverlayTemporaryTabStops.get(id);
    if (temporaryTabStop) {
        temporaryTabStop.removeAttribute('tabindex');
        panelOverlayTemporaryTabStops.delete(id);
    }

    const opener = panelOverlayOpeners.get(id);
    panelOverlayOpeners.delete(id);
    if (opener?.isConnected && opener.getClientRects().length > 0) opener.focus();
}

function setupSuggestionsBtn() {
    const btn = document.getElementById('suggestionsBtn');
    if (btn) {
        btn.addEventListener('click', () => {
            buildSuggestions();
            toggleOverlay('suggestionsOverlay');
        });
    }
}

function setupTemplateBtn() {
    const btn = document.getElementById('templateBtn');
    if (btn) {
        btn.addEventListener('click', () => {
            buildTemplateGrid();
            toggleOverlay('templateOverlay');
        });
    }
}

function setupUndoRedo() {
    const undoBtn = document.getElementById('undoBtn');
    const redoBtn = document.getElementById('redoBtn');
    if (undoBtn) undoBtn.addEventListener('click', undo);
    if (redoBtn) redoBtn.addEventListener('click', redo);
    updateUndoRedoButtons();
}

function setupTextEditHistory() {
    const paper = getResumePaper();

    paper.addEventListener('beforeinput', event => {
        const target = event.target instanceof Element
            ? event.target.closest('[contenteditable="true"]')
            : null;
        if (!target || !paper.contains(target)) return;
        if (event.inputType === 'historyUndo' || event.inputType === 'historyRedo') return;
        if (textEditGroupTarget === target) return;

        finishTextEditGroup();
        snapshotForUndo();
        textEditGroupTarget = target;
    });

    paper.addEventListener('input', event => {
        const target = event.target instanceof Element
            ? event.target.closest('[contenteditable="true"]')
            : null;
        if (!target || target !== textEditGroupTarget) return;
        if (textEditGroupTimer !== null) clearTimeout(textEditGroupTimer);
        textEditGroupTimer = setTimeout(finishTextEditGroup, 750);
    });
}

function setupMutationObserver() {
    const paper = getResumePaper();
    const observer = new MutationObserver(() => {
        updateAll();
        scheduleAutoSave();
    });
    observer.observe(paper, { childList: true, subtree: true, characterData: true });
}

let autoSaveTimer = null;
function scheduleAutoSave() {
    clearTimeout(autoSaveTimer);
    updateSaveStatus('pending', 'Unsaved changes');
    autoSaveTimer = setTimeout(() => {
        persistState();
    }, 1500);
}

function updateAll() {
    updateProgress();
    updateWordCount();
    updateCompletenessChecklist();
    updateUndoRedoButtons();
}

function updateProgress() {
    const paper = getResumePaper();
    const wrappers = paper.querySelectorAll('.resume-section-wrapper');
    const total = wrappers.length;
    let filled = 0;

    wrappers.forEach(w => {
        const text = w.innerText || '';
        if (text.trim().length > 60) filled++;
    });

    const pct = total > 0 ? Math.round((filled / total) * 100) : 0;
    const fill = document.getElementById('progressFill');
    const track = document.getElementById('progressTrack');
    if (fill) fill.style.width = `${pct}%`;
    if (track) track.setAttribute('aria-valuenow', pct);
}

function updateWordCount() {
    const paper = getResumePaper();
    const text = paper.innerText || '';
    const words = text.split(/\s+/).filter(Boolean).length;
    const chars = text.replace(/\s/g, '').length;
    const sections = paper.querySelectorAll('.resume-section-wrapper').length;

    const wc = document.getElementById('wordCount');
    const cc = document.getElementById('charCount');
    const sc = document.getElementById('sectionCount');

    if (wc) wc.textContent = `${words} word${words !== 1 ? 's' : ''}`;
    if (cc) cc.textContent = `${chars} character${chars !== 1 ? 's' : ''}`;
    if (sc) sc.textContent = `${sections} section${sections !== 1 ? 's' : ''}`;
}

function updateCompletenessChecklist() {
    const list = document.getElementById('completenessChecklist');
    const pctEl = document.getElementById('completenessPct');
    const ring = document.getElementById('ringFill');

    const sectionTypes = getSectionTypes();
    let done = 0;

    if (!list) return;

    const items = SECTION_COMPLETENESS_TARGETS.map(type => {
        const present = sectionTypes.includes(type);
        if (present) done++;
        return { type, present };
    });

    const pct = Math.round((done / SECTION_COMPLETENESS_TARGETS.length) * 100);

    if (pctEl) pctEl.textContent = `${pct}%`;

    const circumference = 213.6;
    if (ring) ring.style.strokeDashoffset = circumference - (circumference * pct / 100);

    list.innerHTML = items.map(item => `
        <li class="check-item ${item.present ? 'done' : ''}" role="listitem">
            <span class="check-dot"></span>
            <span>${capitalizeFirst(item.type)}</span>
        </li>
    `).join('');
}

function showToast(message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast${type ? ' ' + type : ''}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('exit');
        setTimeout(() => toast.remove(), 250);
    }, 2800);
}

function restoreFromLocalStorage() {
    if (state.sections && state.sections.length > 0) return;
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed.sections || parsed.sections.length === 0) return;
    } catch (_) {}
}

function renderPersistedSections() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        if (!parsed.sections || parsed.sections.length === 0) return false;
        return false;
    } catch (_) {
        return false;
    }
}

function tryRestoreLastSession() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.sections || !Array.isArray(parsed.sections) || parsed.sections.length === 0) return;

        const paper = getResumePaper();

        parsed.sections.forEach(sec => {
            if (!sec || !sec.type) return;
            const wrapper = document.createElement('div');
            wrapper.className = 'resume-section-wrapper';
            const section = document.createElement('div');
            section.className = 'resume-section';
            section.setAttribute('data-section', sec.type);

            if (sec.html) {
                section.innerHTML = sec.html;
            } else if (SECTION_TEMPLATES[sec.type]) {
                const tmp = document.createElement('div');
                tmp.innerHTML = SECTION_TEMPLATES[sec.type]();
                const inner = tmp.querySelector('.resume-section');
                if (inner) section.innerHTML = inner.innerHTML;
            }

            wrapper.appendChild(section);
            attachSectionToolbar(wrapper);
            makeSectionReorderable(wrapper);
            paper.appendChild(wrapper);
        });

        updateDropHint();
        applyResumeStyles();
        updateAll();
    } catch (_) {}
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDateTime(iso) {
    try {
        const d = new Date(iso);
        return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    } catch (_) {
        return iso;
    }
}

function init() {
    loadPersistedState();
    setupThemeToggle();
    applyResumeStyles();
    setupStyleControls();
    setupDragDropFromToolbox();
    setupCommandPalette();
    setupVersionHistory();
    setupExport();
    setupClearConfirm();
    setupOverlayCloseButtons();
    setupSuggestionsBtn();
    setupTemplateBtn();
    setupUndoRedo();
    setupTextEditHistory();

    tryRestoreLastSession();
    updateDropHint();
    updateAll();
    renderVersionList();

    setupMutationObserver();

    document.getElementById('undoBtn').disabled = true;
    document.getElementById('redoBtn').disabled = true;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        decodeHtmlEntities,
        plainTextBlocksFromHtml,
        plainTextFromSections,
        writeStorageEntries,
        validateImportedSections,
        validateImportedSettings,
        sanitizeImportedHtml,
        resolvePdfExport,
    };
}

if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', init);
