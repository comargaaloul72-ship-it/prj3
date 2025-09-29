@@ .. @@
 const cron = require('node-cron');
 const { ScheduledTask, Server } = require('../models');
-const { executeRestart } = require('./restartService');
-const { sendScheduledRestartNotification } = require('./emailService');
+const { executeScript } = require('./restartService');
+const { sendScheduledRestartNotification } = require('./emailService');
+const { sendScheduledScriptNotification } = require('./smsService');
 const logger = require('../utils/logger');
@@ .. @@
 const executeScheduledTask = async (task) => {
   try {
-    logger.info(`Executing scheduled task: ${task.name}`);
+    logger.info(`Executing scheduled script task: ${task.name}`);
     
-    // Get servers to restart
+    // Get servers to execute scripts on
     const servers = await Server.findAll({
       where: { id: task.serverIds, isActive: true }
     });
@@ .. @@
       await sendScheduledRestartNotification(task, task.notificationEmails);
     }
     
-    // Create restart log for scheduled task
+    // Send SMS notification if enabled
+    if (task.smsNotification && task.smsMessage) {
+      const { User } = require('../models');
+      const users = await User.findAll({
+        where: { id: task.createdBy },
+        attributes: ['phoneNumber']
+      });
+      
+      const phoneNumbers = users
+        .map(user => user.phoneNumber)
+        .filter(phone => phone && phone.trim());
+      
+      if (phoneNumbers.length > 0) {
+        await sendScheduledScriptNotification(task, phoneNumbers);
+      }
+    }
+    
+    // Create execution log for scheduled task
     const { RestartLog } = require('../models');
     const restartLog = await RestartLog.create({
       userId: task.createdBy,
@@ -85,8 +104,8 @@
       isScheduled: true
     });
     
-    // Execute restart
-    await executeRestart(servers, restartLog, io);
+    // Execute scripts
+    await executeScript(servers, restartLog, io);
     
     // Update task status
     await task.update({ status: 'completed' });
@@ .. @@
     logger.info(`Scheduled task ${task.name} completed successfully`);
     
   } catch (error) {