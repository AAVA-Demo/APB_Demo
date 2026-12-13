(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsEngine',[function(){
return{
calculateTrends:function(transactions){
const categoryBreakdown={};
const monthlyTrends={};
let totalTransactions=transactions.length;
transactions.forEach(function(txn){
if(!categoryBreakdown[txn.category]){
categoryBreakdown[txn.category]={category:txn.category,totalSpend:0,transactionCount:0,percentage:0};
}
categoryBreakdown[txn.category].totalSpend+=txn.amount;
categoryBreakdown[txn.category].transactionCount++;
const monthKey=txn.date.getFullYear()+'-'+(txn.date.getMonth()+1);
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0,categoryData:{}};
}
monthlyTrends[monthKey].totalSpend+=txn.amount;
if(!monthlyTrends[monthKey].categoryData[txn.category]){
monthlyTrends[monthKey].categoryData[txn.category]=0;
}
monthlyTrends[monthKey].categoryData[txn.category]+=txn.amount;
});
const totalSpend=Object.values(categoryBreakdown).reduce(function(sum,cat){return sum+cat.totalSpend;},0);
Object.values(categoryBreakdown).forEach(function(cat){
cat.percentage=(cat.totalSpend/totalSpend*100).toFixed(2);
});
return{categoryBreakdown:Object.values(categoryBreakdown),monthlyTrends:Object.values(monthlyTrends).sort(function(a,b){return a.month.localeCompare(b.month);}),selectedPeriod:'Last 12 months',totalTransactions:totalTransactions};
},
recalculate:function(filteredData){
return this.calculateTrends(filteredData);
}
};
}]);
})();