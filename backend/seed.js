@@ .. @@
         port: 80,
         group: 'frontend',
         restartOrder: 1,
-        description: 'Frontend server'
+        description: 'Frontend server',
+        scriptPath: '/opt/scripts/restart-frontend.sh'
       },
       {
         name: 'droolslot2',
@@ -32,7 +33,8 @@
         port: 80,
         group: 'frontend',
         restartOrder: 2,
-        description: 'Drools server'
+        description: 'Drools server',
+        scriptPath: '/opt/scripts/restart-drools.sh'
       },
       {
         name: 'siegeawf',
@@ -41,7 +43,8 @@
         port: 80,
         group: 'middleware',
         restartOrder: 3,
-        description: 'AWF server'
+        description: 'AWF server',
+        scriptPath: '/opt/scripts/restart-awf.sh'
       },
       {
         name: 'siegeasdrools',
@@ -50,7 +53,8 @@
         port: 8080,
         group: 'middleware',
         restartOrder: 4,
-        description: 'AS Drools server'
+        description: 'AS Drools server',
+        scriptPath: '/opt/scripts/restart-asdrools.sh'
       },
       {
         name: 'siegeaskeycloak',
@@ -59,7 +63,8 @@
         port: 8080,
         group: 'auth',
         restartOrder: 5,
-        description: 'Keycloak authentication server'
+        description: 'Keycloak authentication server',
+        scriptPath: '/opt/scripts/restart-keycloak.sh'
       },
       {
         name: 'siegeasbackend',
@@ -69,7 +74,8 @@
         group: 'backend',
         restartOrder: 6,
         restartDelay: 650,
-        description: 'Backend application server'
+        description: 'Backend application server',
+        scriptPath: '/opt/scripts/restart-backend.sh'
       },
       {
         name: 'assurnetprod',
@@ -78,7 +84,8 @@
         port: 80,
         group: 'production',
         restartOrder: 7,
-        description: 'Production server'
+        description: 'Production server',
+        scriptPath: '/opt/scripts/restart-prod.sh'
       },
       {
         name: 'SiegeAssurnetDigitale',
@@ -87,7 +94,8 @@
         port: 7002,
         group: 'backend',
         restartOrder: 6,
-        description: 'Digital platform server'
+        description: 'Digital platform server',
+        scriptPath: '/opt/scripts/restart-digital.sh'
       },
       {
         name: 'siegedbc',
@@ -96,7 +104,8 @@
         port: 1521,
         group: 'database',
         restartOrder: 0,
-        description: 'Database server (not restarted automatically)'
+        description: 'Database server (not restarted automatically)',
+        scriptPath: null
       }
     ];