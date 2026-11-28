// =====================
// Local Storage
// =====================

function setupCheckboxes() {
    const checkboxes =
        document.querySelectorAll(
            ".berry-checkbox-input"
        );

    checkboxes.forEach(checkbox => {

        loadCheckboxState(checkbox);

        checkbox.addEventListener(
            "change",
            () => {
                saveCheckboxState(
                    checkbox
                );
            }
        );
    });
}

function loadCheckboxState(
    checkbox
) {
    const savedValue =
        localStorage.getItem(
            checkbox.id
        );

    if (
        savedValue === "true"
    ) {
        checkbox.checked = true;
    }
}

function saveCheckboxState(
    checkbox
) {
    localStorage.setItem(
        checkbox.id,
        checkbox.checked
    );
}

// =====================
// Flavor Filtering
// =====================

function filterBerries(flavor) {
    const cards =
        document.querySelectorAll(
            ".berry-card"
        );

    cards.forEach(card => {
        const flavors =
            card.dataset.flavors;

        if (
            flavor === "all" ||
            flavors.includes(
                flavor
            )
        ) {
            card.style.display = "";
        }
        else {
            card.style.display = "none";
        }
    });
}

// =====================
// Flavor Renderer
// =====================

function renderFlavors(
    flavors
) {
    let html = "";

    flavors.forEach(
        flavor => {
            html += `
                <span class="${flavor.name}">
                    ${capitalize(
                flavor.name
            )}
                </span>

                <span>
                    ${flavor.value}
                </span>
            `;
        }
    );

    return html;
}

function capitalize(text) {
    return (
        text.charAt(0)
            .toUpperCase()
        + text.slice(1)
    );
}

// =====================
// Bait Renderer
// =====================

function renderBait(bait) {
    switch (bait.category.toLowerCase()) {
        case "ev":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Attract

                <span class="stat">
                    ${bait.target}
                </span>

                EV
            `;

        case "nature":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Attract

                <span class="stat">
                    ${bait.target}
                </span>

                Nature
            `;

        case "size":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        - Modify

        <span class="stat">
            Size
        </span>

        by

        <span class="multiplier">
            ${bait.amount}
        </span>
    `;

        case "gender":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        - Attract

        <span class="stat">
            ${bait.target}
        </span>

        Gender
    `;

        case "reroll":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        - 

        <span class="multiplier">
            ${bait.multiplier}x
        </span>

        Drops Reroll
    `;

        case "type":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                -

                <span class="multiplier">
                    ${bait.multiplier}x
                </span>

                Chance for

                <span class="type">
                    ${bait.target}
                </span>

                Types
            `;

        case "shiny":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                -

                <span class="multiplier">
                    ${bait.multiplier}x
                </span>

                <span class="shiny">
                    Shiny
                </span>

                Chance
            `;

        case "level":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Boost Level

                <span class="stat">
                    +${bait.amount}
                </span>
            `;

        case "iv":

            return `
        <span class="percent">
            ${bait.chance}%
        </span>

        -

        <span class="stat">
            ${bait.target}
        </span>

        IV

        <span class="multiplier">
            +${bait.amount}
        </span>
    `;

        case "alpha":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Attract

                <span class="alpha">
                    Alpha
                </span>

                Pokemon
            `;

        case "egggroup":

            return bait.entries
                .map(entry => `
            <span class="percent">
                ${entry.chance}%
            </span>

            -

            <span class="multiplier">
                ${entry.multiplier}x
            </span>

            Chance for

            <span class="egg-group">
                ${entry.target}
            </span>

            Egg Group
        `)
                .join("<br>");

        case "misc":

            return `
                <span class="percent">
                    ${bait.chance}%
                </span>

                - Reduce

                <span class="stat">
                    ${bait.effect}
                </span>

                <span class="multiplier">
                    ${bait.amount}%
                </span>
            `;

        default:

            return "Unknown Bait Effect";
    }
}

// =====================
// Card Renderer
// =====================

function renderBerries() {
    const container =
        document.getElementById(
            "berry-container"
        );

    container.innerHTML = "";

    berries.forEach(
        berry => {
            container.innerHTML += `
                <div
                    class="berry-card"
                    data-flavors="${berry.flavors
                    .map(
                        flavor =>
                            flavor.name
                    )
                    .join(" ")}"
                    data-category="${berry.bait.category.toLowerCase()}">

                    <h3>
                        ${berry.name}
                    </h3>

                    <div class="image-container">

                        <img
                            class="berry-image"
                            src="${berry.image}"
                            alt="${berry.name}">

                        <div class="tooltip">

                            <h4>
                                Flavor Info
                            </h4>

                            <div class="flavor-list">

                                ${renderFlavors(
                        berry.flavors
                    )}

                            </div>

                            <h4>
                                Bait Info
                            </h4>

                            <p>
                                ${renderBait(
                        berry.bait
                    )}
                            </p>

                        </div>

                    </div>

                    <p>
                        ${berry.description}
                    </p>

                    <label
                        class="berry-checkbox">

                        <input
                            type="checkbox"
                            class="berry-checkbox-input"
                            id="${berry.id}-cb">

                        Obtained

                    </label>

                </div>
            `;
        }
    );
}

// =====================
// Startup
// =====================

renderBerries();

setupCheckboxes();