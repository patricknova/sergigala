import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

export default defineConfig({
  name: 'default',
  title: 'LumiGala Studio',

  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'yfcpjyjt',
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',

  plugins: [structureTool()],

  schema: {
    types: [
      /* types here */
      {
        name: 'reservation',
        title: 'Réservation',
        type: 'document',
        fields: [
          { name: 'clientName', title: 'Nom du Client', type: 'string' },
          { name: 'date', title: 'Date de l\'événement', type: 'date' },
          { name: 'formule', title: 'Formule', type: 'string' },
          { name: 'status', title: 'Statut', type: 'string', options: { list: ['pending', 'confirmed', 'cancelled'] } },
        ]
      },
      {
        name: 'city',
        title: 'Ville (SEO)',
        type: 'document',
        fields: [
          { name: 'name', title: 'Nom de la ville', type: 'string' },
          { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } },
          { name: 'content', title: 'Contenu spécifique', type: 'text' },
        ]
      }
    ],
  },
});
