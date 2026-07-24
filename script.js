// Initial results data - can be updated in editor
let results = {
    groupA: {
        matches: [
            { p1: "Akash", p2: "Saksham", result: null }, // null = not played, "1-0", "0-1", "0.5-0.5"
            { p1: "Saksham", p2: "Niroj", result: null },
            { p1: "Akash", p2: "Niroj", result: null }
        ],
        players: ["Akash", "Saksham", "Niroj"]
    },
    groupB: {
        matches: [
            { p1: "Mijash", p2: "Abhash", result: null },
            { p1: "Abhash", p2: "Utsav", result: null },
            { p1: "Mijash", p2: "Utsav", result: null }
        ],
        players: ["Mijash", "Abhash", "Utsav"]
    },
    knockout: {
        sf1: null, // winner
        sf2: null,
        final: null
    }
};

// Load from localStorage if available
const savedResults = localStorage.getItem('tournamentResults');
if (savedResults) {
    results = JSON.parse(savedResults);
}

function calculateStandings(group) {
    const standings = {};
    group.players.forEach(p => {
        standings[p] = { P: 0, W: 0, D: 0, L: 0, Points: 0 };
    });

    group.matches.forEach(match => {
        if (!match.result) return;
        
        const [s1, s2] = match.result.split('-').map(s => parseFloat(s));
        
        standings[match.p1].P++;
        standings[match.p2].P++;
        
        if (s1 > s2) {
            standings[match.p1].W++;
            standings[match.p1].Points += 1;
            standings[match.p2].L++;
        } else if (s2 > s1) {
            standings[match.p2].W++;
            standings[match.p2].Points += 1;
            standings[match.p1].L++;
        } else {
            standings[match.p1].D++;
            standings[match.p2].D++;
            standings[match.p1].Points += 0.5;
            standings[match.p2].Points += 0.5;
        }
    });

    return Object.entries(standings)
        .map(([player, stats]) => ({ player, ...stats }))
        .sort((a, b) => b.Points - a.Points || b.W - a.W);
}

function renderStandings() {
    // Group A
    const aStandings = calculateStandings(results.groupA);
    let htmlA = '';
    aStandings.forEach(s => {
        htmlA += `
            <tr class="border-t hover:bg-blue-50">
                <td class="py-4 px-6 font-medium">${s.player}</td>
                <td class="py-4 px-4 text-center">${s.P}</td>
                <td class="py-4 px-4 text-center">${s.W}</td>
                <td class="py-4 px-4 text-center">${s.D}</td>
                <td class="py-4 px-4 text-center">${s.L}</td>
                <td class="py-4 px-6 font-semibold text-blue-600">${s.Points}</td>
            </tr>
        `;
    });
    document.getElementById('groupA-standings').innerHTML = htmlA;

    // Group B
    const bStandings = calculateStandings(results.groupB);
    let htmlB = '';
    bStandings.forEach(s => {
        htmlB += `
            <tr class="border-t hover:bg-emerald-50">
                <td class="py-4 px-6 font-medium">${s.player}</td>
                <td class="py-4 px-4 text-center">${s.P}</td>
                <td class="py-4 px-4 text-center">${s.W}</td>
                <td class="py-4 px-4 text-center">${s.D}</td>
                <td class="py-4 px-4 text-center">${s.L}</td>
                <td class="py-4 px-6 font-semibold text-emerald-600">${s.Points}</td>
            </tr>
        `;
    });
    document.getElementById('groupB-standings').innerHTML = htmlB;

    // Determine knockout winners for display (demo)
    updateChampions();
}

function updateChampions() {
    // Simple demo logic
    const ga = calculateStandings(results.groupA);
    const gb = calculateStandings(results.groupB);
    
    const champEl = document.getElementById('champion');
    const ruEl = document.getElementById('runnerup');
    
    if (ga.length > 0 && gb.length > 0) {
        champEl.textContent = ga[0].player;
        ruEl.textContent = gb[0].player; // simplistic
    }
}

// Load initial standings
renderStandings();

// Make results accessible globally for editor
window.tournamentResults = results;