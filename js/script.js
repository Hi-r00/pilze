const toggleModeButton = document.getElementById("dark-mode-toggle"); // Button nach ID suchen und speichern

// Dauerhaft auf clicken des Buttons warten. Dann Klasse "dark-mode" auf "body" anwenden/entfernen
toggleModeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
})