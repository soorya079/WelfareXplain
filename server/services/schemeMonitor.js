const fs = require('fs');
const path = require('path');
const https = require('https');

const SCHEMES_FILE = path.join(__dirname, '../data/schemes.json');

// Agent to ignore SSL errors if needed (though user wants secure, sometimes valid gov sites have chain issues)
// However, user insistence on security implies we should be strict. 
// But for "availability" check, we might want to be slightly lenient on protocol but strict on reachability.
// Let's stick to standard fetch.

async function checkUrl(url) {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

        const response = await fetch(url, { 
            method: 'HEAD', 
            signal: controller.signal,
            // User-Agent is often required for gov sites to not block bots
            headers: { 'User-Agent': 'WelfareXplain-Monitor/1.0' }
        });
        clearTimeout(timeoutId);
        return response.ok;
    } catch (error) {
        // Retry with GET if HEAD fails (some servers block HEAD)
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000);
            const response = await fetch(url, { 
                method: 'GET', 
                signal: controller.signal,
                headers: { 'User-Agent': 'WelfareXplain-Monitor/1.0' }
            });
            clearTimeout(timeoutId);
            return response.ok;
        } catch (e) {
            console.error(`Error checking ${url}:`, e.message);
            return false;
        }
    }
}

async function updateSchemesStatus() {
    console.log('[SchemeMonitor] Starting background health check...');
    
    try {
        if (!fs.existsSync(SCHEMES_FILE)) {
            console.error('[SchemeMonitor] Schemes file not found!');
            return;
        }

        const data = fs.readFileSync(SCHEMES_FILE, 'utf8');
        let schemes = JSON.parse(data);
        let updatedCount = 0;

        for (let scheme of schemes) {
            // Only check if it looks like a url
            if (scheme.link && scheme.link.startsWith('http')) {
                const isAlive = await checkUrl(scheme.link);
                const originalStatus = scheme.status;
                
                // Update status based on availability
                // If it was Active but now down -> Inactive (Temporary)
                // If it was Inactive but now up -> Active
                
                if (isAlive) {
                    if (scheme.status !== 'Active') {
                        scheme.status = 'Active';
                        updatedCount++;
                    }
                } else {
                    if (scheme.status === 'Active') {
                        scheme.status = 'Unreachable'; // New status for down sites
                        updatedCount++;
                    }
                }
                
                // Add verification timestamp
                scheme.last_verified = new Date().toISOString();
            }
        }

        if (updatedCount > 0 || true) { // Always save to update timestamps
            fs.writeFileSync(SCHEMES_FILE, JSON.stringify(schemes, null, 2));
            console.log(`[SchemeMonitor] Health check complete. Updated ${updatedCount} schemes.`);
        }

    } catch (error) {
        console.error('[SchemeMonitor] Error during health check:', error);
    }
}

function startMonitoring(intervalMs = 3600000) { // Default 1 hour
    // Run immediately on start
    updateSchemesStatus();
    // Then periodically
    return setInterval(updateSchemesStatus, intervalMs);
}

module.exports = { startMonitoring };
