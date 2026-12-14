module.exports = {
  apps: [
    {
      name: 'lpf-cms',
      cwd: '/srv/lpf/backend',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      max_memory_restart: '600M',
      autorestart: true,
      out_file: '/var/log/lpf-cms.log',
      error_file: '/var/log/lpf-cms.err.log',
      time: true,
    },
  ],
}
