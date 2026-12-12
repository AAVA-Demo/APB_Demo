(function(){
'use strict';
angular.module('analytics.module').factory('SpendingCalculator',function(){
return{aggregate:function(transactions){
const monthlyMap={};
const categoryMap={};
let totalSpend=0;
transactions.forEach(function(txn){
const monthKey=txn.date.getFullYear()+'-'+String(txn.date.getMonth()+1).padStart(2,'0');
if(!monthlyMap[monthKey]){monthlyMap[monthKey]={month:monthKey,totalAmount:0,transactionCount:0};}
monthlyMap[monthKey].totalAmount+=txn.amount;
monthlyMap[monthKey].transactionCount++;
if(!categoryMap[txn.category]){categoryMap[txn.category]={categoryName:txn.category,amount:0,transactionCount:0};}
categoryMap[txn.category].amount+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalSpend+=txn.amount;
});
const monthlyTrends=Object.values(monthlyMap).sort(function(a,b){return a.month.localeCompare(b.month);});
const categoryBreakdown=Object.values(categoryMap).map(function(cat){
cat.percentage=(cat.amount/totalSpend*100).toFixed(2);
return cat;
});
return{monthlyTrends:monthlyTrends,categoryBreakdown:categoryBreakdown,totalSpend:totalSpend,period:{startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()}};
}};
});
})();