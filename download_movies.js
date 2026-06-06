import fs from 'fs';
import https from 'https';

const url = 'https://raw.githubusercontent.com/prust/wikipedia-movie-data/master/movies.json';
const outputPath = 'public/movies.json';

// Ensure public/ directory exists
if (!fs.existsSync('public')) {
    fs.mkdirSync('public', { recursive: true });
}

const unsplashIds = [
    1489599169, 1485846234, 1536440479, 1542204690, 1524985529,
    1478720565, 1509347110, 1507003803, 1500922389, 1551963225
];

console.log('Downloading movies from Wikipedia dataset...');

https.get(url, (res) => {
    if (res.statusCode !== 200) {
        console.error(`Failed to download: HTTP ${res.statusCode}`);
        process.exit(1);
    }

    let rawData = '';
    res.on('data', (chunk) => rawData += chunk);

    res.on('end', () => {
        try {
            const raw = JSON.parse(rawData);

            // Transform to app format
            const movies = raw.map((m, i) => ({
                title: m.title,
                year: m.year,
                genres: m.genres && m.genres.length > 0 ? m.genres : ['Drama'],
                extract: m.extract || `${m.title} is a ${m.year} film.`,
                thumbnail: m.thumbnail ||
                    `https://images.unsplash.com/photo-${unsplashIds[i % unsplashIds.length]}-a62644f84728?auto=format&fit=crop&q=80&w=800`
            }));

            fs.writeFileSync(outputPath, JSON.stringify(movies, null, 2));
            console.log(`✓ Saved ${movies.length} movies to ${outputPath}`);
        } catch (err) {
            console.error('Error parsing JSON:', err.message);
            process.exit(1);
        }
    });
}).on('error', (err) => {
    console.error('Error downloading:', err.message);
    process.exit(1);
});
