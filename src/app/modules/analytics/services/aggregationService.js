(function(){
'use strict';
angular.module('analyticsModule')
.service('AggregationService',[function(){
const self=this;
self.aggregateByCategory=function(transactions){
if(!transactions||transactions.length===0){
return[];
}
const categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
const total=Object.values(categoryMap).reduce((sum,cat)=>sum+cat.totalAmount,0);
const result=Object.values(categoryMap).map(function(cat){
return{category:cat.category,totalAmount:cat.totalAmount,transactionCount:cat.transactionCount,percentage:total>0?(cat.totalAmount/total)*100:0};
});
return result;
};
self.aggregateByMonth=function(transactions){
if(!transactions||transactions.length===0){
return[];
}
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[txn.category]){
monthMap[monthKey].categoryBreakdown[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
monthMap[monthKey].categoryBreakdown[txn.category].totalAmount+=txn.amount;
monthMap[monthKey].categoryBreakdown[txn.category].transactionCount++;
});
const result=Object.values(monthMap).map(function(m){
return{month:m.month,totalSpend:m.totalSpend,categoryBreakdown:Object.values(m.categoryBreakdown)};
}).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return result;
};
}]);
})();