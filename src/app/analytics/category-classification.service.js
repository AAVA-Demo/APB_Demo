(function(){
'use strict';
angular.module('analyticsModule').service('CategoryClassificationService',[function(){
const self=this;
const categoryMap={'restaurant':'Food & Dining','grocery':'Food & Dining','gas':'Fuel','petrol':'Fuel','mall':'Shopping','store':'Shopping','flight':'Travel','hotel':'Travel','movie':'Entertainment','concert':'Entertainment','electric':'Utilities','water':'Utilities','hospital':'Healthcare','clinic':'Healthcare','school':'Education','university':'Education'};
self.classify=function(transaction){
const merchant=(transaction.merchantName||'').toLowerCase();
for(const key in categoryMap){
if(merchant.includes(key)){
return categoryMap[key];
}
}
return'Miscellaneous';
};
}]);
})();