(function(){
'use strict';
angular.module('spendingAnalytics').service('DataAggregationService',function(){
this.aggregateByCategory=function(transactions){
const categoryMap=new Map();
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(!categoryMap.has(cat)){
categoryMap.set(cat,{category:cat,totalSpend:0,transactionCount:0});
}
const entry=categoryMap.get(cat);
entry.totalSpend+=txn.amount||0;
entry.transactionCount+=1;
});
const result=Array.from(categoryMap.values());
const total=result.reduce(function(sum,c){return sum+c.totalSpend;},0);
result.forEach(function(c){
c.percentage=total>0?(c.totalSpend/total)*100:0;
});
return result;
};
this.aggregateByMonth=function(transactions){
const monthMap=new Map();
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,totalSpend:0,categoryBreakdown:[]});
}
const entry=monthMap.get(monthKey);
entry.totalSpend+=txn.amount||0;
});
return Array.from(monthMap.values()).sort(function(a,b){
return a.month.localeCompare(b.month);
});
};
});
})();