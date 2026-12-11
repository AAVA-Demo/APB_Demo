(function(){
'use strict';
angular.module('creditCardApp').service('analyticsEngineService',['categoryClassificationFactory',function(categoryClassificationFactory){
var self=this;
self.aggregateByCategory=function(transactions){
var categoryMap={};
var categories=categoryClassificationFactory.getCategories();
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var total=0;
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
}
});
var result=[];
for(var cat in categoryMap){
if(categoryMap.hasOwnProperty(cat)){
categoryMap[cat].percentage=total>0?(categoryMap[cat].totalAmount/total)*100:0;
result.push(categoryMap[cat]);
}
}
return result;
};
self.computeMonthlyTrends=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var result=[];
for(var month in monthMap){
if(monthMap.hasOwnProperty(month)){
result.push(monthMap[month]);
}
}
result.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return result;
};
}]);})();