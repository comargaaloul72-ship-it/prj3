const express = require('express');
const { Server, RestartLog, User } = require('../models');
const { authenticateToken, requirePermission } = require('../middleware/auth');
const { executeScript } = require('../services/restartService');

const router = express.Router();

// Execute scripts on servers
router.post('/', [
  authenticateToken,
  requirePermission('canRestart')
], async (req, res) => {
  try {
    const { serverIds } = req.body;
    
    if (!serverIds || !Array.isArray(serverIds) || serverIds.length === 0) {
      return res.status(400).json({ error: 'Server IDs are required' });
    }
    
    // Get active servers
    const servers = await Server.findAll({
      where: {
        id: serverIds,
        status: 'active'
      }
    });
    
    if (servers.length === 0) {
      return res.status(404).json({ error: 'No active servers found' });
    }
    
    // Create execution log
    const restartLog = await RestartLog.create({
      userId: req.user.userId,
      serverIds: serverIds,
      status: 'started'
    });
    
    // Execute scripts asynchronously
    executeScript(servers, restartLog, req.app.get('io'));
    
    res.json({ 
      message: 'Script execution initiated successfully',
      logId: restartLog.id
    });
  } catch (error) {
    console.error('Error executing script:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;