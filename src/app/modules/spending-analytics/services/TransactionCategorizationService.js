(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('TransactionCategorizationService',[function(){
const categories={'restaurant':'Food & Dining','grocery':'Food & Dining','gas':'Fuel','fuel':'Fuel','shopping':'Shopping','mall':'Shopping','flight':'Travel','hotel':'Travel','movie':'Entertainment','concert':'Entertainment','electric':'Utilities','water':'Utilities','hospital':'Healthcare','clinic':'Healthcare','school':'Education','university':'Education'};
this.categorize=function(transaction){
const merchant=(transaction.merchantName||'').toLowerCase();
for(const key in categories){
if(merchant.includes(key)){
return categories[key];
}
}
return'Miscellaneous';
};
}]);
})();