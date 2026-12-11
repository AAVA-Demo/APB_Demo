(function(){
'use strict';
angular.module('creditCardApp').factory('CategorizationService',[function(){
var service={aggregateByCategory:aggregateByCategory,aggregateByMonth:aggregateByMonth,filterByCategory:filterByCategory};
return service;
function aggregateByCategory(transactions){
var categoryMap={};
var total=0;
angular.forEach(transactions,function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
var result=[];
angular.forEach(categoryMap,function(val){
val.percentage=(val.totalAmount/total)*100;
result.push(val);
});
return result;
}
function aggregateByMonth(transactions){
var monthMap={};
angular.forEach(transactions,function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+("0"+(date.getMonth()+1)).slice(-2);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,transactions:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
monthMap[monthKey].transactions.push(txn);
});
var result=[];
angular.forEach(monthMap,function(val,key){
val.categoryBreakdown=aggregateByCategory(val.transactions);
delete val.transactions;
result.push(val);
});
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
}
function filterByCategory(transactions,category){
return transactions.filter(function(txn){return txn.category===category;});
}
}]);
})();