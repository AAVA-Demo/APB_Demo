(function(){
'use strict';
angular.module('app.analytics')
.service('CategoryClassificationService',[function(){
var self=this;
var categoryMap={
'restaurant':'Food & Dining','cafe':'Food & Dining','food':'Food & Dining',
'gas':'Fuel','fuel':'Fuel','petrol':'Fuel',
'mall':'Shopping','store':'Shopping','shop':'Shopping',
'airline':'Travel','hotel':'Travel','travel':'Travel',
'cinema':'Entertainment','movie':'Entertainment','entertainment':'Entertainment',
'electricity':'Utilities','water':'Utilities','utility':'Utilities',
'hospital':'Healthcare','clinic':'Healthcare','pharmacy':'Healthcare',
'university':'Education','school':'Education','education':'Education'
};
self.classifyTransaction=function(transaction){
if(transaction.category){
return transaction.category;
}
var merchant=(transaction.merchant||'').toLowerCase();
for(var key in categoryMap){
if(merchant.indexOf(key)!==-1){
return categoryMap[key];
}
}
return 'Miscellaneous';
};
}]);
})();