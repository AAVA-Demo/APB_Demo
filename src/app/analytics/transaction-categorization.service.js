(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('TransactionCategorizationService',[function(){
const self=this;
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const patterns={'food':'Food & Dining','dining':'Food & Dining','restaurant':'Food & Dining','fuel':'Fuel','gas':'Fuel','petrol':'Fuel','shop':'Shopping','mall':'Shopping','store':'Shopping','travel':'Travel','flight':'Travel','hotel':'Travel','entertain':'Entertainment','movie':'Entertainment','music':'Entertainment','utility':'Utilities','electric':'Utilities','water':'Utilities','health':'Healthcare','hospital':'Healthcare','clinic':'Healthcare','education':'Education','school':'Education','college':'Education'};
self.categorize=function(transaction){
const merchant=(transaction.merchantName||'').toLowerCase();
for(const key in patterns){
if(merchant.includes(key)){
return patterns[key];
}
}
return'Miscellaneous';
};
}]);
})();