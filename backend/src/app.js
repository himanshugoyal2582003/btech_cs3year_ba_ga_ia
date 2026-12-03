const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const authRoutes = require('./routes/auth.routes');
const contactRoutes = require('./routes/contact.routes');
const projectsRoutes = require('./routes/projects.routes');
const enquiriesRoutes = require('./routes/enquiries.routes');
const newsletterRoutes = require('./routes/newsletter.routes');
const aiRoutes = require('./routes/ai.routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/v1/health', (_req, res) => {
  res.json({
    success: true,
    data: { status: 'ok', service: 'angaar-labs-api', timestamp: new Date().toISOString() },
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/contact', contactRoutes);
app.use('/api/v1/projects', projectsRoutes);
app.use('/api/v1/enquiries', enquiriesRoutes);
app.use('/api/v1/newsletter', newsletterRoutes);
app.use('/api/v1/ai', aiRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'API endpoint not found',
    },
  });
});

app.use(errorHandler);

module.exports = app;
