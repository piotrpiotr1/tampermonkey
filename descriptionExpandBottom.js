// ==UserScript==
// @name         Allegro - Automatyczne rozwijanie opisu
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Automatycznie klika przycisk "POKAŻ PEŁNY OPIS" na stronach produktów i ofert Allegro
// @match        https://allegro.pl/produkt/*
// @match        https://allegro.pl/oferta/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SELECTOR = 'button[data-analytics-interaction-value="descriptionExpandBottom"], button[data-show-label="POKAŻ PEŁNY OPIS"]';

    function tryExpand() {
        const btn = document.querySelector(SELECTOR);
        if (!btn || btn.dataset.tmAutoExpanded) return;

        btn.dataset.tmAutoExpanded = 'pending';

        if (btn.getAttribute('aria-expanded') === 'false') {
            btn.click();

            let attempts = 0;
            const retryInterval = setInterval(() => {
                attempts++;
                if (btn.getAttribute('aria-expanded') === 'true' || attempts >= 10) {
                    btn.dataset.tmAutoExpanded = 'done';
                    clearInterval(retryInterval);
                } else {
                    btn.click();
                }
            }, 300);
        } else {
            btn.dataset.tmAutoExpanded = 'done';
        }
    }

    tryExpand();

    const observer = new MutationObserver(() => {
        tryExpand();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();