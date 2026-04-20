/**
 * LIGHTEN - REGISTRY SYNC SCRIPT
 * Tugas: Mengambil kode asli dari file .tsx dan memasukkannya ke registry.json secara otomatis.
 * Cara menjalankan: node engine/sync-registry.js
 */

const fs = require('fs');
const path = require('path');

// 1. DAFTAR KOMPONEN YANG INGIN DISYNC
// Kamu cukup tambah daftar di sini setiap kali buat komponen baru.
const componentsToSync = [
  {
    id: "nav-minimal",
    name: "Navigation Minimal",
    dependencies: ["lucide-react"],
    sourceFile: "components/previews/preview-navigation.tsx", // Kita ambil dari preview atau file UI asli
    targetPath: "components/ui/nav-minimal.tsx" // Lokasi saat user melakukan 'add'
  },
  {
    id: "stat-card",
    name: "Stat Card Analytics",
    dependencies: ["lucide-react"],
    sourceFile: "components/previews/preview-cards.tsx",
    targetPath: "components/ui/stat-card.tsx"
  }
];

const REGISTRY_PATH = path.join(__dirname, 'registry/components.json');

function sync() {
  console.log("🔄 Memulai sinkronisasi registry...");

  // Baca registry yang sudah ada atau buat objek baru
  let registry = {};
  if (fs.existsSync(REGISTRY_PATH)) {
    registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  }

  componentsToSync.forEach(comp => {
    const fullSourcePath = path.join(process.cwd(), comp.sourceFile);

    if (fs.existsSync(fullSourcePath)) {
      const content = fs.readFileSync(fullSourcePath, 'utf8');
      
      // Masukkan ke objek registry
      registry[comp.id] = {
        name: comp.name,
        dependencies: comp.dependencies,
        files: [
          {
            name: path.basename(comp.targetPath),
            path: comp.targetPath,
            content: content
          }
        ]
      };
      console.log(`✅ [${comp.id}] Berhasil di-sync dari ${comp.sourceFile}`);
    } else {
      console.log(`⚠️ [${comp.id}] Gagal: File ${comp.sourceFile} tidak ditemukan.`);
    }
  });

  // Simpan kembali ke registry.json
  fs.writeFileSync(REGISTRY_PATH, JSON.stringify(registry, null, 2));
  console.log("\n✨ Registry berhasil diperbarui! CLI sekarang menggunakan kode terbaru.");
}

sync();
