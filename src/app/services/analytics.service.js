(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionService','$q'];
function AnalyticsService(TransactionService,$q){
var vm=this;
vm.aggregateByCategory=function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalSpend:0,transactionCount:0,percentage:0};
}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
var breakdown=Object.keys(categoryMap).map(function(key){
var item=categoryMap[key];
item.percentage=total>0?(item.totalSpend/total*100).toFixed(2):0;
return item;
});
return{categoryBreakdown:breakdown,totalMonthlySpend:total};
};
vm.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
monthMap[monthKey].transactionCount++;
});
return Object.keys(monthMap).sort().map(function(key){return monthMap[key];});
};
}
})();