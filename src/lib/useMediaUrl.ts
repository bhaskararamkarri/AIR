import { useEffect, useState } from 'react';
import { supabase } from './supabase';

type Bucket = 'mindmaps' | 'question-images';

// Older rows store the Supabase public endpoint. Fetch those objects through
// the same authenticated Storage API as new references, including for guests.
export function useMediaUrl(
  reference: string | null,
  bucket: Bucket,
  kind: 'image' | 'pdf' = 'image',
) {
  let path: string | undefined;
  const prefix = 'storage://' + bucket + '/';
  const legacy =
    (import.meta.env.VITE_SUPABASE_URL ?? '').replace(/\/$/, '') +
    '/storage/v1/object/public/' +
    bucket +
    '/';
  if (reference?.startsWith(prefix)) path = reference.slice(prefix.length);
  else if (reference?.startsWith(legacy)) path = reference.slice(legacy.length);
  const [loaded, setLoaded] = useState<{ path: string; url: string }>();
  useEffect(() => {
    if (!path || !supabase) return;
    let active = true;
    let url = '';
    void supabase.storage
      .from(bucket)
      .download(path)
      .then(({ data }) => {
        const supported =
          data &&
          (kind === 'image' ? data.type.startsWith('image/') : data.type === 'application/pdf');
        if (active && supported) {
          url = URL.createObjectURL(data);
          setLoaded({ path, url });
        }
      });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [bucket, kind, path]);
  return path === undefined ? reference : loaded?.path === path ? loaded.url : null;
}
