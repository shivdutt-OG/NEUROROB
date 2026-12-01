const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

async function cleanupImages() {
  console.log('Fetching active product images...');
  const { data: products, error: pErr } = await supabase
    .from('products')
    .select('image_url')
    .not('image_url', 'is', null);

  if (pErr) {
    console.error('Error fetching products:', pErr);
    return;
  }

  const activeFilenames = new Set(
    products.map(p => p.image_url.split('/').pop())
  );
  console.log('Active filenames:', activeFilenames);

  // Storage list only returns 100 files by default. We need to handle pagination or large limits.
  let allFiles = [];
  let offset = 0;
  const limit = 100;
  
  while (true) {
    const { data: files, error: fErr } = await supabase.storage
      .from('product-images')
      .list('', { limit, offset });

    if (fErr) {
      console.error('Error fetching files from storage:', fErr);
      return;
    }
    if (!files || files.length === 0) break;
    allFiles.push(...files);
    offset += files.length;
    if (files.length < limit) break;
  }

  const orphanedFiles = allFiles
    .filter(file => file.name !== '.emptyFolderPlaceholder' && !activeFilenames.has(file.name))
    .map(file => file.name);

  console.log(`Found ${orphanedFiles.length} orphaned files out of ${allFiles.length} total files.`);

  if (orphanedFiles.length > 0) {
    console.log('Deleting orphaned files...');
    // Delete in batches of 100
    for (let i = 0; i < orphanedFiles.length; i += 100) {
        const batch = orphanedFiles.slice(i, i + 100);
        const { data, error: dErr } = await supabase.storage
          .from('product-images')
          .remove(batch);

        if (dErr) {
          console.error('Error deleting batch:', dErr);
        } else {
          console.log(`Successfully deleted ${batch.length} files.`);
        }
    }
  } else {
    console.log('No orphaned files to delete.');
  }
}

cleanupImages();
