import { copyFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const distDir = join(__dirname, '..', 'dist');
const resourcesDir = join(__dirname, '..', 'Resources');

const files = ['frontend.js', 'frontend.css'];

for (const file of files) {
    const source = join(distDir, file);
    const target = join(resourcesDir, file);
    
    if (!existsSync(source)) {
        console.error(`Build output not found: ${source}. Run \`pnpm build\` first.`);
        process.exit(1);
    }
    
    copyFileSync(source, target);
    console.log(`Copied ${file} -> Resources/`);
}

console.log('Done!');
