const { spawn } = require('child_process');
const { RestartLog } = require('../models');
const logger = require('../utils/logger');
const { sendEmail } = require('./emailService');

const executeScript = async (servers, restartLog, io) => {
  try {
    const details = { servers: [], errors: [] };
    
    // Sort servers by execution order
    servers.sort((a, b) => a.restartOrder - b.restartOrder);
    
    io.emit('script-status', {
      logId: restartLog.id,
      status: 'started',
      message: 'Script execution process initiated'
    });
    
    for (const server of servers) {
      try {
        logger.info(`Executing script on server: ${server.name} (${server.hostname})`);
        
        // Ping test first
        const pingResult = await pingServer(server.hostname);
        if (!pingResult) {
          throw new Error('Server is not reachable');
        }
        
        // Execute SSH script command
        const sshResult = await executeSSHScript(server);
        
        details.servers.push({
          id: server.id,
          name: server.name,
          hostname: server.hostname,
          status: 'success',
          timestamp: new Date()
        });
        
        io.emit('script-status', {
          logId: restartLog.id,
          serverId: server.id,
          status: 'executed',
          message: `Script executed successfully on ${server.name}`
        });
        
        // Wait for execution delay if specified
        if (server.restartDelay > 0) {
          await new Promise(resolve => setTimeout(resolve, server.restartDelay * 1000));
        }
        
      } catch (error) {
        logger.error(`Failed to execute script on ${server.name}:`, error);
        details.errors.push({
          serverId: server.id,
          serverName: server.name,
          error: error.message
        });
        
        io.emit('script-status', {
          logId: restartLog.id,
          serverId: server.id,
          status: 'error',
          message: `Failed to execute script on ${server.name}: ${error.message}`
        });
      }
    }
    
    const status = details.errors.length === 0 ? 'completed' : 'completed_with_errors';
    
    await restartLog.update({
      status,
      details,
      endTime: new Date()
    });
    
    io.emit('script-status', {
      logId: restartLog.id,
      status: status,
      message: `Script execution process ${status}`,
      details
    });
    
  } catch (error) {
    logger.error('Script execution process failed:', error);
    await restartLog.update({
      status: 'failed',
      details: { error: error.message },
      endTime: new Date()
    });
    
    io.emit('script-status', {
      logId: restartLog.id,
      status: 'failed',
      message: `Script execution process failed: ${error.message}`
    });
  }
};

const pingServer = (hostname) => {
  return new Promise((resolve) => {
    const ping = spawn('ping', ['-c', '1', '-W', '3', hostname]);
    
    ping.on('close', (code) => {
      resolve(code === 0);
    });
  });
};

const executeSSHScript = (server) => {
  return new Promise((resolve, reject) => {
    if (!server.scriptPath) {
      reject(new Error('No script path specified for this server'));
      return;
    }

    const ssh = spawn('ssh', [
      '-o', 'StrictHostKeyChecking=no',
      '-o', 'ConnectTimeout=10',
      '-o', 'HostKeyAlgorithms=+ssh-rsa',
      `root@${server.hostname}`,
      server.scriptPath
    ]);
    
    let error = '';
    let output = '';
    
    ssh.stderr.on('data', (data) => {
      error += data.toString();
    });
    
    ssh.stdout.on('data', (data) => {
      output += data.toString();
    });
    
    ssh.on('close', (code) => {
      if (code === 0) {
        resolve({ success: true, output });
      } else {
        reject(new Error(error || `SSH script execution failed with code ${code}`));
      }
    });
  });
};

module.exports = { executeScript };