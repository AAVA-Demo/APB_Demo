(function(){
'use strict';
angular.module('spendingAnalytics').service('CategorizationService',[function(){
var vm=this;
var categoryMap={
'starbucks':'Food & Dining','mcdonalds':'Food & Dining','restaurant':'Food & Dining',
'shell':'Fuel','chevron':'Fuel','gas':'Fuel',
'amazon':'Shopping','walmart':'Shopping','target':'Shopping',
'airline':'Travel','hotel':'Travel','uber':'Travel',
'netflix':'Entertainment','spotify':'Entertainment','cinema':'Entertainment',
'electric':'Utilities','water':'Utilities','internet':'Utilities',
'hospital':'Healthcare','pharmacy':'Healthcare','doctor':'Healthcare',
'university':'Education','school':'Education','bookstore':'Education'
};
vm.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
var merchant=(txn.merchant||'').toLowerCase();
var category='Miscellaneous';
for(var key in categoryMap){
if(merchant.indexOf(key)!==-1){
category=categoryMap[key];
break;
}
}
txn.category=category;
return txn;
});
};
}]);
})();