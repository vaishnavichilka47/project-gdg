// Smart Parser Logic
document.addEventListener('DOMContentLoaded', () => {
    const parseBtn = document.getElementById('parseBtn');
    const clearBtn = document.getElementById('clearBtn');
    const rawInput = document.getElementById('rawInput');
    const resultsList = document.getElementById('resultsList');
    const extractionPanel = document.getElementById('extractionPanel');
    const saveAction = document.getElementById('saveAction');

    if (parseBtn) {
        parseBtn.addEventListener('click', () => {
            const text = rawInput.value.trim();
            if (!text) return alert("Please enter some data to parse.");

            // Visual feedback
            parseBtn.textContent = "Analyzing...";
            parseBtn.disabled = true;
            extractionPanel.classList.add('pulse');
            extractionPanel.style.opacity = "1";

            // Simulate parsing delay
            setTimeout(() => {
                const extraction = smartParse(text);
                renderResults(extraction);
                parseBtn.textContent = "Extract Insights";
                parseBtn.disabled = false;
                extractionPanel.classList.remove('pulse');
                extractionPanel.style.pointerEvents = "all";
                saveAction.style.display = "block";
            }, 1000);
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            rawInput.value = "";
            resultsList.innerHTML = `<p style="color: var(--text-dim); text-align: center; padding: 2rem;">Awaiting input analysis...</p>`;
            extractionPanel.style.opacity = "0.5";
            saveAction.style.display = "none";
        });
    }
});

function smartParse(text) {
    // Regex and keyword based extraction (Simulating AI)
    const normalized = text.toLowerCase();
    
    const extraction = {
        category: "General Support",
        location: "Detected Location",
        urgency: "Medium",
        entities: [],
        contacts: []
    };

    // Category Detection
    if (normalized.includes("food") || normalized.includes("meals")) extraction.category = "Food Distribution";
    if (normalized.includes("medical") || normalized.includes("hospital") || normalized.includes("doctor")) extraction.category = "Medical Assistance";
    if (normalized.includes("water") || normalized.includes("supply")) extraction.category = "Essential Supplies";

    // Urgency Detection
    if (normalized.includes("urgent") || normalized.includes("emergency") || normalized.includes("asap") || normalized.includes("high priority")) {
        extraction.urgency = "High";
    }

    // Contact Detection (Phone numbers)
    const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
    extraction.contacts = text.match(phoneRegex) || [];

    // Location Detection (Naive)
    const locationKeywords = ["at", "near", "sector", "park", "street", "block"];
    const words = text.split(" ");
    locationKeywords.forEach(keyword => {
        const index = normalized.indexOf(keyword);
        if (index !== -1) {
            const nearby = text.substring(index, index + 30);
            extraction.location = nearby.trim();
        }
    });

    return extraction;
}

function renderResults(data) {
    const resultsList = document.getElementById('resultsList');
    resultsList.innerHTML = `
        <div class="extraction-item">
            <span style="color: var(--text-dim);">Category</span>
            <span style="font-weight: 700;">${data.category}</span>
        </div>
        <div class="extraction-item">
            <span style="color: var(--text-dim);">Location</span>
            <span style="font-weight: 700;">${data.location}</span>
        </div>
        <div class="extraction-item">
            <span style="color: var(--text-dim);">Urgency</span>
            <span class="badge ${data.urgency === 'High' ? 'badge-urgent' : 'badge-active'}">${data.urgency}</span>
        </div>
        <div class="extraction-item">
            <span style="color: var(--text-dim);">Contact Info</span>
            <span style="font-weight: 600;">${data.contacts[0] || 'None Detected'}</span>
        </div>
    `;
}

window.saveNeed = () => {
    alert("Resource Need successfully synchronized to live matcher!");
    window.location.href = "matching.html";
};
