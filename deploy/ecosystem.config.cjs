module.exports = {
  apps: [
    {
      name: 'lpf-cms',
      cwd: '/home/hklpf/backend',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      max_memory_restart: '600M',
      autorestart: true,
      time: true,
    },
  ],
}
