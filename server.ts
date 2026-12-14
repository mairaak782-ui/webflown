import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import {
  handleInquirySubmission,
  handleNewsletterSubscribe,
  handleNewsletterUnsubscribe,
} from './server/apiHandlers.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      integrations: {
        brevoConfigured: Boolean(process.env.BREVO_API_KEY && process.env.BREVO_LIST_ID),
        mailchimpConfigured: Boolean(
          process.env.MAILCHIMP_API_KEY &&
            process.env.MAILCHIMP_AUDIENCE_ID &&
            process.env.MAILCHIMP_SERVER_PREFIX,
        ),
        inquiryForwardingConfigured: Boolean(
          process.env.INQUIRY_WEBHOOK_URL || process.env.RESEND_API_KEY,
        ),
      },
    });
  });

  app.post('/api/inquiry', async (req, res) => {
    try {
      const clientKey = req.ip || 'unknown';
      const result = await handleInquirySubmission(req.body, clientKey);
      res.status(result.status).json(result.body);
    } catch {
      res.status(500).json({
        success: false,
        error: 'An unexpected server error occurred. Please try again or reach out via email.',
      });
    }
  });

  app.post('/api/newsletter', async (req, res) => {
    try {
      const clientKey = req.ip || 'unknown';
      const result = await handleNewsletterSubscribe(req.body, clientKey);
      res.status(result.status).json(result.body);
    } catch {
      res.status(500).json({
        success: false,
        error: 'Unable to process subscription right now. Please try again later.',
      });
    }
  });

  app.post('/api/newsletter/unsubscribe', async (req, res) => {
    try {
      const clientKey = req.ip || 'unknown';
      const result = await handleNewsletterUnsubscribe(req.body, clientKey);
      res.status(result.status).json(result.body);
    } catch {
      res.status(500).json({
        success: false,
        error: 'Unable to process unsubscribe request right now.',
      });
    }
  });

  if (!isProduction) {
    const vitePromise = createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(
        express.static(distDir, {
          maxAge: '30d',
          setHeaders(res, filePath) {
            if (filePath.endsWith('.html')) {
              res.setHeader('Cache-Control', 'no-cache');
            }
          },
        }),
      );
      app.get('*', (_req, res) => {
        res.sendFile(path.resolve(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Webflown server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
