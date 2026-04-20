/**
 * LIGHTEN - CLI ENGINE (Experimental)
 * Cara menjalankan simulasi: node engine/cli.js navigation
 */

const fs = require('fs');
const path = require('path');

// Simulasi registry (Nantinya ini akan diambil dari API lewat fetch)
const registry = require('./registry/components.json');

async function main() {
  const componentKey = process.argv[2]; // Ambil nama komponen dari command line

  if (!componentKey) {
    console.log("❌ Silakan masukkan nama komponen. Contoh: node engine/cli.js navigation");
    return;
  }

  const componentData = registry[componentKey];

  if (!componentData) {
    console.log(`❌ Komponen "${componentKey}" tidak ditemukan di registry.`);
    return;
  }

  console.log(`🚀 Menambahkan ${componentData.name} ke proyekmu...`);

  // 1. Cek Dependencies
  if (componentData.dependencies.length > 0) {
    console.log(`📦 Kamu butuh dependency ini: ${componentData.dependencies.join(', ')}`);
    console.log(`   Jalankan: npm install ${componentData.dependencies.join(' ')}`);
  }

  // 2. Tanam File
  componentData.files.forEach(file => {
    const targetPath = path.join(process.cwd(), file.path);
    const targetDir = path.dirname(targetPath);

    // Buat folder jika belum ada
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Tulis file
    fs.writeFileSync(targetPath, file.content);
    console.log(`✅ File dibuat: ${file.path}`);
  });

  console.log("\n✨ Selesai! Komponen siap digunakan.");
}

main();
