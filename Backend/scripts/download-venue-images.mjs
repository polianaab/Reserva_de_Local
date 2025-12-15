import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Pasta de destino
const uploadsDir = path.join(__dirname, '../uploads/venues');

// Criar pasta se não existir
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Imagens de placeholder usando picsum.photos (imagens reais de alta qualidade)
const images = [
  // Auditório Principal
  { name: 'auditorium-main.jpg', url: 'https://picsum.photos/seed/auditorium-main/800/600', width: 800, height: 600 },
  { name: 'auditorium-1.jpg', url: 'https://picsum.photos/seed/auditorium-1/800/600', width: 800, height: 600 },
  { name: 'auditorium-2.jpg', url: 'https://picsum.photos/seed/auditorium-2/800/600', width: 800, height: 600 },
  { name: 'auditorium-3.jpg', url: 'https://picsum.photos/seed/auditorium-3/800/600', width: 800, height: 600 },

  // Sala de Conferências
  { name: 'conference-main.jpg', url: 'https://picsum.photos/seed/conference-main/800/600', width: 800, height: 600 },
  { name: 'conference-1.jpg', url: 'https://picsum.photos/seed/conference-1/800/600', width: 800, height: 600 },
  { name: 'conference-2.jpg', url: 'https://picsum.photos/seed/conference-2/800/600', width: 800, height: 600 },

  // Espaço Cultural
  { name: 'cultural-main.jpg', url: 'https://picsum.photos/seed/cultural-main/800/600', width: 800, height: 600 },
  { name: 'cultural-1.jpg', url: 'https://picsum.photos/seed/cultural-1/800/600', width: 800, height: 600 },
  { name: 'cultural-2.jpg', url: 'https://picsum.photos/seed/cultural-2/800/600', width: 800, height: 600 },
  { name: 'cultural-3.jpg', url: 'https://picsum.photos/seed/cultural-3/800/600', width: 800, height: 600 },

  // Salão Golden
  { name: 'golden-main.jpg', url: 'https://picsum.photos/seed/golden-main/800/600', width: 800, height: 600 },
  { name: 'golden-1.jpg', url: 'https://picsum.photos/seed/golden-1/800/600', width: 800, height: 600 },
  { name: 'golden-2.jpg', url: 'https://picsum.photos/seed/golden-2/800/600', width: 800, height: 600 },

  // Teatro
  { name: 'theater-main.jpg', url: 'https://picsum.photos/seed/theater-main/800/600', width: 800, height: 600 },
  { name: 'theater-1.jpg', url: 'https://picsum.photos/seed/theater-1/800/600', width: 800, height: 600 },
  { name: 'theater-2.jpg', url: 'https://picsum.photos/seed/theater-2/800/600', width: 800, height: 600 },
  { name: 'theater-3.jpg', url: 'https://picsum.photos/seed/theater-3/800/600', width: 800, height: 600 },
  { name: 'theater-4.jpg', url: 'https://picsum.photos/seed/theater-4/800/600', width: 800, height: 600 },

  // Tech Hub
  { name: 'techhub-main.jpg', url: 'https://picsum.photos/seed/techhub-main/800/600', width: 800, height: 600 },
  { name: 'techhub-1.jpg', url: 'https://picsum.photos/seed/techhub-1/800/600', width: 800, height: 600 },
  { name: 'techhub-2.jpg', url: 'https://picsum.photos/seed/techhub-2/800/600', width: 800, height: 600 },
];

// Função para baixar uma imagem
function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);

    https.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    }, (response) => {
      // Seguir redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadImage(response.headers.location, dest).then(resolve).catch(reject);
      }

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => { }); // Deletar arquivo parcial
      reject(err);
    });
  });
}

// Download de todas as imagens
async function downloadAllImages() {
  console.log('🖼️  Baixando imagens de placeholder para os venues...\n');

  let downloaded = 0;
  let skipped = 0;

  for (const image of images) {
    const destPath = path.join(uploadsDir, image.name);

    // Verificar se já existe
    if (fs.existsSync(destPath)) {
      console.log(`⏭️  Pulando ${image.name} (já existe)`);
      skipped++;
      continue;
    }

    try {
      await downloadImage(image.url, destPath);
      console.log(`✅ ${image.name} baixada com sucesso`);
      downloaded++;

      // Pequeno delay para não sobrecarregar o servidor
      await new Promise(resolve => setTimeout(resolve, 200));
    } catch (error) {
      console.error(`❌ Erro ao baixar ${image.name}:`, error.message);
    }
  }

  console.log(`\n📊 Resumo:`);
  console.log(`   ✅ Baixadas: ${downloaded}`);
  console.log(`   ⏭️  Puladas: ${skipped}`);
  console.log(`   📁 Destino: ${uploadsDir}`);
}

downloadAllImages().catch(console.error);
