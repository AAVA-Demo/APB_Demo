(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsEngineFactory',[function(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{aggregateByCategory:function(transactions){
const categoryMap=new Map();
categories.forEach(function(cat){categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0});});
transactions.forEach(function(txn){
if(categoryMap.has(txn.category)){
const entry=categoryMap.get(txn.category);
entry.totalAmount+=txn.amount;
entry.transactionCount++;
}
});
const total=Array.from(categoryMap.values()).reduce(function(sum,c){return sum+c.totalAmount;},0);
return Array.from(categoryMap.values()).map(function(c){
c.percentage=total>0?(c.totalAmount/total)*100:0;
return c;
});
},aggregateByMonth:function(transactions){
const monthMap=new Map();
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,totalSpend:0,categoryBreakdown:[]});
}
const entry=monthMap.get(monthKey);
entry.totalSpend+=txn.amount;
let catEntry=entry.categoryBreakdown.find(function(c){return c.category===txn.category;});
if(!catEntry){
catEntry={category:txn.category,amount:0};
entry.categoryBreakdown.push(catEntry);
}
catEntry.amount+=txn.amount;
});
return Array.from(monthMap.values()).sort(function(a,b){return a.month.localeCompare(b.month);});
}};
}]);
})();