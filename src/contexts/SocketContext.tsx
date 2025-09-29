@@ .. @@
       newSocket.on('disconnect', () => {
         setConnected(false);
       });
+      
+      // Handle script execution status updates
+      newSocket.on('script-status', (data) => {
+        // This will be handled by individual components
+      });

       setSocket(newSocket);