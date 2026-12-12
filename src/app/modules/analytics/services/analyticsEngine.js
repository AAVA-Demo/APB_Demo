(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsEngine',[function(){
var factory={};
factory.computeCategorySpending=function(transactions){
var categoryMap=new Map();
var total=0;
transactions.forEach(function(txn){
var cat=txn.category;
var amt=txn.amount;
if(!categoryMap.has(cat)){
categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0});
}
var entry=categoryMap.get(cat);
entry.totalAmount+=amt;
entry.transactionCount++;
total+=amt;
});
var result=[];
categoryMap.forEach(function(value,key){
value.percentage=total>0?(value.totalAmount/total)*100:0;
result.push(value);
});
return result;
};
factory.computeMonthlyTrends=function(transactions){
var monthMap=new Map();
transactions.forEach(function(txn){
var d=new Date(txn.transactionDate);
var monthKey=d.getFullYear()+'-'+(d.getMonth()+1<10?'0':'')+(d.getMonth()+1);
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,totalSpend:0,transactions:[]});
}
var entry=monthMap.get(monthKey);
entry.totalSpend+=txn.amount;
entry.transactions.push(txn);
});
var result=[];
monthMap.forEach(function(value,key){
value.categoryBreakdown=factory.computeCategorySpending(value.transactions);
result.push(value);
});
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
};
return factory;
}]);
})();