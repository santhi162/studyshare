
export function showPopup({
    title,
    message,
    type = "success",
    primaryText = "Continue",
    secondaryText = null
}) {
    return new Promise((resolve) => {

        const dialog = document.getElementById("appDialog");
        const icon = document.getElementById("dialogIcon");
        const heading = document.getElementById("dialogTitle");
        const description = document.getElementById("dialogMessage");
        const primaryBtn = document.getElementById("dialogPrimary");
        const secondaryBtn = document.getElementById("dialogSecondary");

        if (!dialog) {
            console.error("Popup dialog is missing from this page.");
            resolve("closed");
            return;
        }

        icon.className = `dialog-icon ${type}`;
        icon.textContent = type === "success" ? "✓" :
                          type === "error" ? "!" : "i";

        heading.textContent = title;
        description.textContent = message;
        primaryBtn.textContent = primaryText;

        secondaryBtn.hidden = !secondaryText;

        if (secondaryText) {
            secondaryBtn.textContent = secondaryText;
        }

        function cleanup(result) {
            dialog.close();
            primaryBtn.removeEventListener("click", handlePrimary);
            secondaryBtn.removeEventListener("click", handleSecondary);
            dialog.removeEventListener("cancel", handleCancel);
            resolve(result);
        }

        function handlePrimary() {
            cleanup("primary");
        }

        function handleSecondary() {
            cleanup("secondary");
        }

        function handleCancel() {
            cleanup("closed");
        }

        primaryBtn.addEventListener("click", handlePrimary);
        secondaryBtn.addEventListener("click", handleSecondary);
        dialog.addEventListener("cancel", handleCancel);

        dialog.showModal();
    });
}
