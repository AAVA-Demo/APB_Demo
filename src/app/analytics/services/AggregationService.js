(function(){
'use strict';
angular.module('spendingAnalytics').service('AggregationService',[function(){
var vm=this;
vm.aggregateByCategory=function(transactions){
var categoryTotals={};
var totalSpend=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryTotals[cat]){
categoryTotals[cat]={category:cat,totalAmount:0,transactionCount:0};
}
categoryTotals[cat].totalAmount+=txn.amount;
categoryTotals[cat].transactionCount++;
totalSpend+=txn.amount;
});
var result=[];
for(var cat in categoryTotals){
categoryTotals[cat].percentage=(categoryTotals[cat].totalAmount/totalSpend)*100;
result.push(categoryTotals[cat]);
}
return result;
};
vm.aggregateByMonth=function(transactions){
var monthlyTotals={};
transactions.forEach(function(txn){
var month=txn.transactionDate.slice(0,7);
if(!monthlyTotals[month]){
monthlyTotals[month]={month:month,totalSpend:0,categoryBreakdown:[]};
}
monthlyTotals[month].totalSpend+=txn.amount;
});
var result=[];
for(var month in monthlyTotals){
result.push(monthlyTotals[month]);
}
return result.sort(function(a,b){return a.month.localeCompare(b.month);});
};
}]);
})();