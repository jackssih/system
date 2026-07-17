(function() {
        document.addEventListener("DOMContentLoaded", () => {
                    const pill = document.getElementById("termPill");
                    const menu = document.getElementById("termMenu");
                    const yearLabel = document.getElementById("termYearLabel");
                    const optionsWrap = document.getElementById("termMenuOptions");
                    const prevBtn = document.getElementById("termYearPrev");
                    const nextBtn = document.getElementById("termYearNext");

                    if (!pill || !menu) return;

                    const terms = window.ALL_TERMS || [];
                    const currentTermId = window.CURRENT_TERM_ID;

                    let viewYear = new Date().getFullYear();
                    const activeTerm = terms.find((t) => t.id === currentTermId);
                    if (activeTerm) viewYear = activeTerm.year;

                    function termFor(year, number) {
                        return terms.find((t) => t.year === year && t.term_number === number);
                    }

                    function render() {
                        yearLabel.textContent = viewYear;
                        optionsWrap.innerHTML = "";

                        [1, 2, 3].forEach((number) => {
                                    const term = termFor(viewYear, number);
                                    const isActive = term && term.id === currentTermId;

                                    const option = document.createElement("button");
                                    option.type = "button";
                                    option.className = "term-option" + (isActive ? " term-option-active" : "");
                                    option.innerHTML = `
                    <span class="term-option-name">Term ${number}${isActive ? " · Current" : ""}</span>
                    <span class="term-option-dates">${term ? `${term.start} – ${term.end}` : "Not set — click to add dates"}</span>
                `;
                option.addEventListener("click", (e) => {
                    e.stopPropagation();
                    openTermDatesModal(viewYear, number, term);
                });
                optionsWrap.appendChild(option);
            });
        }

        function openTermDatesModal(year, number, existingTerm) {
            document.getElementById("termDatesTitle").textContent = `Term ${number}, ${year}`;
            document.getElementById("termDatesYear").value = year;
            document.getElementById("termDatesNumber").value = number;
            document.getElementById("termDatesStart").value = existingTerm ? existingTerm.start : "";
            document.getElementById("termDatesEnd").value = existingTerm ? existingTerm.end : "";
            menu.classList.remove("open");
            openModal("termDatesModal");
        }

        prevBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            viewYear -= 1;
            render();
        });

        nextBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            viewYear += 1;
            render();
        });

        pill.addEventListener("click", (e) => {
            e.stopPropagation();
            menu.classList.toggle("open");
        });

        document.addEventListener("click", () => {
            menu.classList.remove("open");
        });

        render();
    });
})();