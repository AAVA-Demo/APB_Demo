(function(){
'use strict';
angular.module('app.analytics')
.service('AnalyticsEngineService',['CategoryService',function(CategoryService){
var vm=this;
vm.analyzeTransactions=function(transactions){
if(!transactions||transactions.length===0){
return[];
}
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var categoryBreakdown=Object.values(categoryMap);
var totalSpend=categoryBreakdown.reduce(function(sum,cat){return sum+cat.totalAmount;},0);
categoryBreakdown.forEach(function(cat){
cat.percentage=totalSpend>0?(cat.totalAmount/totalSpend*100).toFixed(2):0;
});
return categoryBreakdown;
};
}]);
})();