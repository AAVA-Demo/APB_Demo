(function(){
'use strict';
angular.module('creditCard.insights').service('DataAggregationService',DataAggregationService);
DataAggregationService.$inject=['$filter'];
function DataAggregationService($filter){
const vm=this;
vm.aggregateByCategory=aggregateByCategory;
vm.aggregateByMonth=aggregateByMonth;
vm.filterByCategory=filterByCategory;
function aggregateByCategory(transactions){
const categoryMap={};
const totalAmount=transactions.reduce((sum,t)=>sum+t.amount,0);
transactions.forEach(t=>{
if(!categoryMap[t.category]){categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
});
return Object.values(categoryMap).map(c=>({
category:c.category,
totalAmount:c.totalAmount,
percentage:totalAmount>0?((c.totalAmount/totalAmount)*100).toFixed(2):0,
transactionCount:c.transactionCount
}));
}
function aggregateByMonth(transactions){
const monthlyMap={};
transactions.forEach(t=>{
const monthKey=moment(t.date).format('YYYY-MM');
if(!monthlyMap[monthKey]){monthlyMap[monthKey]={month:monthKey,totalSpend:0,transactions:[]};}
monthlyMap[monthKey].totalSpend+=t.amount;
monthlyMap[monthKey].transactions.push(t);
});
return Object.values(monthlyMap).map(m=>({
month:m.month,
totalSpend:m.totalSpend,
categoryBreakdown:aggregateByCategory(m.transactions)
})).sort((a,b)=>a.month.localeCompare(b.month));
}
function filterByCategory(transactions,category){
return transactions.filter(t=>t.category===category);
}
}
})();