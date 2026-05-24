import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import multer from 'multer';

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

const PORT = process.env.PORT || 3001;
const rootDir = process.cwd();
const contentDir = path.join(rootDir, 'src', 'content');
const uploadDir = path.join(rootDir, 'public', 'uploads');
const allowedCollections = new Set(['blog', 'tools', 'categories']);

await fs.mkdir(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename(req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    const baseName = path.basename(file.originalname, ext);
    const safeName = `${slugify(baseName) || 'image'}-${Date.now()}${ext}`;
    cb(null, safeName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

function getCollectionPath(collection) {
  return path.join(contentDir, collection);
}

function filePathFor(collection, slug) {
  return path.join(getCollectionPath(collection), `${slug}.md`);
}

function slugify(value) {
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

async function listEntries(collection) {
  const collectionPath = getCollectionPath(collection);
  const files = await fs.readdir(collectionPath);
  const entries = [];

  for (const file of files) {
    if (!file.endsWith('.md')) continue;
    const slug = file.replace(/\.md$/, '');
    const content = await fs.readFile(path.join(collectionPath, file), 'utf8');
    const parsed = matter(content);
    entries.push({
      slug,
      data: parsed.data,
      excerpt: parsed.content.slice(0, 180).trim(),
    });
  }

  return entries.sort((a, b) => {
    if (collection === 'blog') {
      const dateA = new Date(a.data.pubDate || 0).getTime();
      const dateB = new Date(b.data.pubDate || 0).getTime();
      return dateB - dateA;
    }
    return a.slug.localeCompare(b.slug);
  });
}

async function readEntry(collection, slug) {
  const filePath = filePathFor(collection, slug);
  const raw = await fs.readFile(filePath, 'utf8');
  const parsed = matter(raw);
  return {
    slug,
    raw,
    data: parsed.data,
    content: parsed.content,
  };
}

async function saveEntry(collection, slug, rawContent) {
  const filePath = filePathFor(collection, slug);
  await fs.writeFile(filePath, rawContent, 'utf8');
}

function validateCollection(req, res, next) {
  const { collection } = req.params;
  if (!allowedCollections.has(collection)) {
    return res.status(400).json({ error: 'Invalid collection' });
  }
  next();
}

app.get('/api/entries/:collection', validateCollection, async (req, res) => {
  try {
    const entries = await listEntries(req.params.collection);
    res.json(entries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/entries/:collection/:slug', validateCollection, async (req, res) => {
  try {
    const entry = await readEntry(req.params.collection, req.params.slug);
    res.json(entry);
  } catch (error) {
    res.status(404).json({ error: 'Entry not found' });
  }
});

app.post('/api/entries/:collection', validateCollection, async (req, res) => {
  try {
    const collection = req.params.collection;
    const { slug, rawContent } = req.body;

    if (!slug || !rawContent) {
      return res.status(400).json({ error: 'slug and rawContent are required' });
    }

    const normalizedSlug = slugify(slug);
    const targetPath = filePathFor(collection, normalizedSlug);

    try {
      await fs.access(targetPath);
      return res.status(409).json({ error: 'Entry already exists' });
    } catch {
      // continue if file does not exist
    }

    await saveEntry(collection, normalizedSlug, rawContent);
    res.status(201).json({ slug: normalizedSlug });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/entries/:collection/:slug', validateCollection, async (req, res) => {
  try {
    const collection = req.params.collection;
    const slug = req.params.slug;
    const { rawContent, newSlug } = req.body;

    if (!rawContent) {
      return res.status(400).json({ error: 'rawContent is required' });
    }

    const normalizedNewSlug = newSlug ? slugify(newSlug) : slug;
    const currentPath = filePathFor(collection, slug);
    const targetPath = filePathFor(collection, normalizedNewSlug);

    if (normalizedNewSlug !== slug) {
      try {
        await fs.access(currentPath);
      } catch {
        return res.status(404).json({ error: 'Entry not found' });
      }

      try {
        await fs.access(targetPath);
        return res.status(409).json({ error: 'Target slug already exists' });
      } catch {
        await fs.rename(currentPath, targetPath);
      }
    }

    await fs.writeFile(targetPath, rawContent, 'utf8');
    res.json({ slug: normalizedNewSlug });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const urlPath = `/uploads/${req.file.filename}`;
  res.status(201).json({ url: urlPath, filename: req.file.filename });
});

app.listen(PORT, () => {
  console.log(`Admin API server running at http://localhost:${PORT}`);
});
