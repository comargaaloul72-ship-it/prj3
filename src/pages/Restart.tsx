@@ .. @@
       <div className="flex justify-between items-center">
         <div>
-          <h1 className="text-3xl font-bold text-white">Redémarrage des serveurs</h1>
-          <p className="text-gray-400">Sélectionnez et redémarrez les serveurs individuellement ou par groupe</p>
+          <h1 className="text-3xl font-bold text-white">Exécution de scripts</h1>
+          <p className="text-gray-400">Sélectionnez et exécutez les scripts sur les serveurs individuellement ou par groupe</p>
         </div>
@@ .. @@
           <button
             onClick={handleRestart}
             disabled={restarting || selectedServers.length === 0}
             className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
           >
             {restarting ? (
               <>
                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
-                Redémarrage...
+                Exécution...
               </>
             ) : (
               <>
                 <RotateCcw size={20} className="mr-2" />
-                Redémarrer la sélection ({selectedServers.length})
+                Exécuter sur la sélection ({selectedServers.length})
               </>
             )}
           </button>
@@ .. @@
       {/* État du redémarrage */}
       {restartStatus && (
         <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
-          <h3 className="text-lg font-semibold text-white mb-2">État du redémarrage</h3>
+          <h3 className="text-lg font-semibold text-white mb-2">État de l'exécution</h3>
           <div className="flex items-center space-x-2">
@@ .. @@
                   <div className="space-y-1 text-sm text-gray-400">
                     <p>Hôte : {server.hostname}</p>
                     <p>IP : {server.ipAddress}:{server.port}</p>
+                    <p>Script : {server.scriptPath || 'Non défini'}</p>
                     <p>Ordre : #{server.restartOrder}</p>
@@ .. @@
         <div className="bg-gray-800 rounded-lg border border-gray-700 p-12 text-center">
           <RotateCcw size={48} className="mx-auto text-gray-600 mb-4" />
-          <h3 className="text-xl font-medium text-gray-400 mb-2">Aucun serveur actif</h3>
-          <p className="text-gray-500">Ajoutez des serveurs pour commencer à gérer les redémarrages</p>
+          <h3 className="text-xl font-medium text-gray-400 mb-2">Aucun serveur actif</h3>
+          <p className="text-gray-500">Ajoutez des serveurs pour commencer à exécuter des scripts</p>
         </div>
       )}
       )
       }