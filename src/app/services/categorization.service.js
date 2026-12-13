(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var self=this;
var rules={'restaurant':'Food & Dining','dining':'Food & Dining','food':'Food & Dining','gas':'Fuel','fuel':'Fuel','mall':'Shopping','store':'Shopping','shop':'Shopping','airline':'Travel','hotel':'Travel','travel':'Travel','cinema':'Entertainment','movie':'Entertainment','entertainment':'Entertainment','electric':'Utilities','water':'Utilities','utility':'Utilities','hospital':'Healthcare','clinic':'Healthcare','health':'Healthcare','university':'Education','school':'Education','education':'Education'};
self.categorize=function(transaction){
if(transaction.category){return transaction.category;}
var desc=(transaction.description||'').toLowerCase();
var merchant=(transaction.merchant||'').toLowerCase();
for(var key in rules){
if(desc.indexOf(key)!==-1||merchant.indexOf(key)!==-1){return rules[key];}
}
return'Miscellaneous';
};
}]);
})();