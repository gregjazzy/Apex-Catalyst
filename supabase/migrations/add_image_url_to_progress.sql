-- Ajouter la colonne image_url à explorer_progress pour stocker les images de défis
ALTER TABLE explorer_progress ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Index pour accélérer les requêtes sur les défis avec images
CREATE INDEX IF NOT EXISTS idx_explorer_progress_image_url ON explorer_progress(image_url) WHERE image_url IS NOT NULL;

