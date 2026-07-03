module.exports = {
  apps: [
    {
      name: 'wiki',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3001',
      cwd: '/root/squadworld',
      interpreter: '/usr/bin/node',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
    },
  ],
};
