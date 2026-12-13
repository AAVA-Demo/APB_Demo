(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var vm=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.groupByCategory=function(transactions){
var categoryMap={};
categories.forEach(function(cat){categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};});
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
}
});
var total=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
Object.keys(categoryMap).forEach(function(cat){
categoryMap[cat].percentage=total>0?((categoryMap[cat].totalAmount/total)*100).toFixed(2):0;
});
return Object.values(categoryMap);
};
}]);
})();