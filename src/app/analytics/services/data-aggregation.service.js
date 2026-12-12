(function(){
'use strict';
angular.module('creditCard.analytics').service('DataAggregationService',[function(){
this.aggregateByCategory=function(transactions){
var categoryMap=new Map();
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap.has(cat)){
categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0});
}
var entry=categoryMap.get(cat);
entry.totalAmount+=txn.amount;
entry.transactionCount++;
});
var total=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var result=[];
categoryMap.forEach(function(val){
val.percentage=total>0?(val.totalAmount/total)*100:0;
result.push(val);
});
return result;
};
this.aggregateByMonth=function(transactions){
var monthMap=new Map();
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,totalSpend:0,categoryBreakdown:{}});
}
var entry=monthMap.get(monthKey);
entry.totalSpend+=txn.amount;
var cat=txn.category||'Miscellaneous';
if(!entry.categoryBreakdown[cat]){
entry.categoryBreakdown[cat]=0;
}
entry.categoryBreakdown[cat]+=txn.amount;
});
var result=[];
monthMap.forEach(function(val){
var breakdown=[];
for(var cat in val.categoryBreakdown){
breakdown.push({category:cat,amount:val.categoryBreakdown[cat]});
}
val.categoryBreakdown=breakdown;
result.push(val);
});
return result.sort(function(a,b){return a.month.localeCompare(b.month);});
};
}]);
})();