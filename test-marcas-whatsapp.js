#!/usr/bin/env node

/**
 * Prueba de marcas de origen para enlaces de WhatsApp.
 * Busca enlaces wa.me o api.whatsapp.com que NO terminen con una marca (web: ...).
 */

const fs = require('fs');
const path = require('path');

// Configuración
const DIRECTORY = 'pagina';
const PATTERN_EXT = '.html';
const ORIGIN_MARK_REGEX = /\(web: [^)]+\)/;

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      if (file.endsWith(PATTERN_EXT)) {
        arrayOfFiles.push(path.join(dirPath, "/", file));
      }
    }
  });

  return arrayOfFiles;
}

// Ajuste para que funcione con la estructura de la carpeta
// Como estamos en la raíz de Mara, y los archivos están en pagina/
function getFilesRecursively(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFilesRecursively(file));
    } else {
      if (file.endsWith('.html')) {
        results.push(file);
      }
    }
  });
  return results;
}

function run() {
  console.log('Iniciando comprobación de marcas de origen...\n');

  let files = [];
  try {
    files = getFilesRecursively(DIRECTORY);
  } catch (e) {
    console.error(`Error al leer el directorio ${DIRECTORY}:`, e.message);
    process.exit(1);
  }

  let totalLinks = 0;
  let invalidLinks = [];

  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    
    // Regex para encontrar href con enlaces de WhatsApp
    // Busca href="...wa.me..." o href="...api.whatsapp.com..."
    const regex = /href=["'](https?:\/\/(?:wa\.me|api\.whatsapp\.com)\/[^"']+)["']/g;
    let match;

    while ((match = regex.exec(content)) !== null) {
      const url = match[1];
      
      if (url.includes('text=')) {
        totalLinks++;
        
        try {
          const urlObj = new URL(url);
          const text = decodeURIComponent(urlObj.searchParams.get('text') || '');

          if (!ORIGIN_MARK_REGEX.test(text)) {
            invalidLinks.push({
              file: path.relative(process.cwd(), file),
              url,
              text
            });
          }
        } catch (e) {
          invalidLinks.push({
            file: path.relative(process.cwd(), file),
            url,
            text: '[Error al decodificar]'
          });
        }
      }
    }
  });

  console.log(`Resumen:`);
  console.log(`- Archivos analizados: ${files.length}`);
  console.log(`- Enlaces de WhatsApp encontrados: ${totalLinks}`);
  console.log(`- Enlaces SIN marca de origen: ${invalidLinks.length}`);
  console.log('-------------------------------------------\n');

  if (invalidLinks.length > 0) {
    console.error('❌ FALLO: Se encontraron enlaces sin la marca "(web: ...)"');
    invalidLinks.forEach(item => {
      console.error(`\nArchivo: ${item.file}`);
      console.error(`URL:     ${item.url}`);
      console.error(`Texto:   ${item.text}`);
    });
    process.exit(1);
  } else {
    console.log('✅ ÉXITO: Todos los enlaces de WhatsApp tienen una marca de origen.');
    process.exit(0);
  }
}

run();
