import { resolve as resolveTs } from 'path';
import { pathToFileURL, fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export async function resolve(specifier, context, defaultResolve) {
  const { parentURL = null } = context;

  // Nếu specifier là relative path và không có extension
  if (specifier.startsWith('./') || specifier.startsWith('../')) {
    if (!specifier.endsWith('.js') && !specifier.endsWith('.mjs') && !specifier.endsWith('.json')) {
      // Thử thêm .js extension
      try {
        const jsSpecifier = specifier + '.js';
        return defaultResolve(jsSpecifier, context, defaultResolve);
      } catch (error) {
        // Nếu không tìm thấy .js, thử .mjs
        try {
          const mjsSpecifier = specifier + '.mjs';
          return defaultResolve(mjsSpecifier, context, defaultResolve);
        } catch (error) {
          // Nếu vẫn không tìm thấy, fallback về default
        }
      }
    }
  }

  // Fallback về default resolver
  return defaultResolve(specifier, context, defaultResolve);
}