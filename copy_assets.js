const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'assets');
if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

const images = [
    { src: "C:\\Users\\fanin\\.gemini\\antigravity-ide\\brain\\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\\hero_kids_1782289832869.png", dest: "hero_kids.png" },
    { src: "C:\\Users\\fanin\\.gemini\\antigravity-ide\\brain\\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\\smart_classroom_1782289852594.png", dest: "smart_classroom.png" },
    { src: "C:\\Users\\fanin\\.gemini\\antigravity-ide\\brain\\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\\play_area_1782289867219.png", dest: "play_area.png" },
    { src: "C:\\Users\\fanin\\.gemini\\antigravity-ide\\brain\\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\\school_activities_1782289880018.png", dest: "school_activities.png" },
    { src: "C:\\Users\\fanin\\.gemini\\antigravity-ide\\brain\\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\\computer_lab_1782291643338.png", dest: "computer_lab.png" },
    { src: "C:\\Users\\fanin\\.gemini\\antigravity-ide\\brain\\f8ad5bfd-da30-4a50-af17-3fc7ea77d777\\school_library_1782291661265.png", dest: "school_library.png" }
];

images.forEach(({ src, dest }) => {
    const destPath = path.join(targetDir, dest);
    // Correct potential slash issues
    const normalizedSrc = path.normalize(src);
    if (fs.existsSync(normalizedSrc)) {
        fs.copyFileSync(normalizedSrc, destPath);
        console.log(`Copied ${normalizedSrc} to ${destPath}`);
    } else {
        console.log(`Source not found: ${normalizedSrc}`);
    }
});
