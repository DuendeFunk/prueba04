document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. INTRO CURTAIN ---
    const curtain = document.getElementById("curtain");
    // Start reveals immediately after curtain lifts slightly
    setTimeout(() => {
        if(curtain) curtain.classList.add("hidden");
        triggerInViewCheck(); // Fire one check manually at start
    }, 500);

    // --- 2. INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ---
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15 // Triggers when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                // Stop observing once animated
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply observer to element classes
    const animationClasses = [
        '.fade-up', 
        '.fade-up-elem', 
        '.reveal-text', 
        '.reveal-text-delay'
    ];

    function triggerInViewCheck() {
        animationClasses.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                observer.observe(el);
            });
        });
    }

    // --- 3. COPY ALIAS WITH ELEGANT FEEDBACK ---
    const tipJarBox = document.getElementById("tip-btn");
    const aliasTextNode = document.getElementById("tip-alias-text");
    const copyAlias = "repartobuenaonda";

    if (tipJarBox && aliasTextNode) {
        tipJarBox.addEventListener("click", () => {
            
            // Clipboard logic
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(copyAlias)
                    .then(() => showToastFeedback())
                    .catch(() => fallbackCopy(copyAlias));
            } else {
                fallbackCopy(copyAlias);
            }
        });
    }

    function fallbackCopy(text) {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.top = "0";
        tempInput.style.left = "0";

        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();

        try {
            document.execCommand("copy");
            showToastFeedback();
        } catch (err) {
            console.error("Fallback no soportado.", err);
        }
        document.body.removeChild(tempInput);
    }

    function showToastFeedback() {
        const originalText = aliasTextNode.innerText;
        
        // ELEGANT CHANGE ANIMATION
        aliasTextNode.style.opacity = 0;
        
        setTimeout(() => {
            aliasTextNode.innerText = "[ ALIAS CAPTURED ]";
            aliasTextNode.style.fontStyle = "normal";
            aliasTextNode.style.fontFamily = "'Outfit', sans-serif";
            aliasTextNode.style.opacity = 1;
            
            // Revert back after 3 seconds
            setTimeout(() => {
                aliasTextNode.style.opacity = 0;
                setTimeout(() => {
                    aliasTextNode.innerText = originalText;
                    aliasTextNode.style.fontStyle = "italic";
                    aliasTextNode.style.fontFamily = "'Cormorant Garamond', serif";
                    aliasTextNode.style.opacity = 1;
                }, 400); // fade duration
            }, 3000);
            
        }, 400); // fade duration
    }

});
