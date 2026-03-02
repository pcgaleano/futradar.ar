module.exports = {
  apps: [
    {
      name: 'futradar-web',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/futradar',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
    {
      name: 'futradar-worker',
      script: 'node_modules/.bin/tsx',
      args: 'src/worker/index.ts',
      cwd: '/var/www/futradar',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '256M',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
