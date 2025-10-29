//Service Worker
if ('serviceWorker' in navigator) 
    {
        console.log("Service Worker is supported");
        navigator.serviceWorker.register('/sw.js')
        .then(function(registration) {
            console.log("Service Worker registered with scope:", registration.scope);
        })
        .catch(function(error) {
            console.log("Service Worker registration failed:", error);
        });
        
    }
    else {
        console.log("Service Worker is not supported");
    }