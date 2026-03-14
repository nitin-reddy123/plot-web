const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "plots.json");

/**
 * Simple JSON-file-based storage for plots.
 * Reads/writes to plots.json in the server directory.
 * No native dependencies required.
 */

function loadPlots() {
    if (!fs.existsSync(DB_PATH)) {
        // Seed 183 plots on first run
        console.log("🌱 Seeding 183 plots...");
        const plots = Array.from({ length: 183 }, (_, i) => ({
            id: i + 1,
            label: `Plot ${i + 1}`,
            status: 'available',
        }));
        fs.writeFileSync(DB_PATH, JSON.stringify(plots, null, 2), "utf-8");
        console.log("✅ Seeded 183 plots successfully.");
        return plots;
    }

    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw);
}

function savePlots(plots) {
    fs.writeFileSync(DB_PATH, JSON.stringify(plots, null, 2), "utf-8");
}

function getPlots() {
    return loadPlots();
}

function getPlotById(id) {
    const plots = loadPlots();
    return plots.find((p) => p.id === id) || null;
}

function togglePlot(id) {
    const plots = loadPlots();
    const plot = plots.find((p) => p.id === id);
    if (!plot) return null;

    // Cycle: available -> sold -> hold -> available
    if (plot.status === 'available') {
        plot.status = 'sold';
    } else if (plot.status === 'sold') {
        plot.status = 'hold';
    } else {
        plot.status = 'available';
    }

    savePlots(plots);
    return plot;
}

module.exports = { getPlots, getPlotById, togglePlot };
