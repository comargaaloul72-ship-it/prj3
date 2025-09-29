@@ .. @@
   emailNotification: boolean;
   notificationEmails: string[];
+  smsNotification: boolean;
+  smsMessage: string;
   User: {
@@ .. @@
     serverIds: [] as number[],
     scheduledTime: '',
     emailNotification: false,
-    notificationEmails: ['']
+    notificationEmails: [''],
+    smsNotification: false,
+    smsMessage: ''
   });
@@ .. @@
     setFormData({
       name: '',
       serverIds: [],
       scheduledTime: '',
       emailNotification: false,
-      notificationEmails: ['']
+      notificationEmails: [''],
+      smsNotification: false,
+      smsMessage: ''
     });
   };
@@ .. @@
                         {task.emailNotification && (
                           <div className="flex items-center mt-1">
                             <Mail size={12} className="text-blue-400 mr-1" />
-                            <span className="text-xs text-blue-400">Notifications par email</span>
+                            <span className="text-xs text-blue-400">Email</span>
+                          </div>
+                        )}
+                        {task.smsNotification && (
+                          <div className="flex items-center mt-1">
+                            <span className="text-xs text-green-400">📱 SMS</span>
                           </div>
                         )}
                       </div>
@@ .. @@
                 <label className="flex items-center space-x-2">
                   <input
                     type="checkbox"
                     checked={formData.emailNotification}
                     onChange={(e) => setFormData({ ...formData, emailNotification: e.target.checked })}
                     className="text-blue-600"
                   />
                   <span className="text-gray-300">Envoyer des notifications par email</span>
                 </label>
               </div>
               
+              <div>
+                <label className="flex items-center space-x-2">
+                  <input
+                    type="checkbox"
+                    checked={formData.smsNotification}
+                    onChange={(e) => setFormData({ ...formData, smsNotification: e.target.checked })}
+                    className="text-blue-600"
+                  />
+                  <span className="text-gray-300">Envoyer des notifications SMS</span>
+                </label>
+              </div>
+              
+              {formData.smsNotification && (
+                <div>
+                  <label className="block text-gray-300 text-sm font-medium mb-2">
+                    Message SMS
+                  </label>
+                  <textarea
+                    value={formData.smsMessage}
+                    onChange={(e) => {
+                      const cleanText = e.target.value.replace(/[^a-zA-Z0-9\s]/g, '').substring(0, 150);
+                      setFormData({ ...formData, smsMessage: cleanText });
+                    }}
+                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
+                    placeholder="Message SMS (max 150 caractères, lettres et chiffres uniquement)"
+                    rows={3}
+                    maxLength={150}
+                  />
+                  <p className="text-gray-400 text-xs mt-1">
+                    {formData.smsMessage.length}/150 caractères
+                  </p>
+                </div>
+              )}
+              
               {formData.emailNotification && (