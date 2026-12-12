(function(){
'use strict';
angular.module('creditCard.insights').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionDataFactory','$q'];
function AnalyticsService(TransactionDataFactory,$q){
const vm=this;
vm.getInsights=getInsights;
function getInsights(userId){
return TransactionDataFactory.fetchTransactions(userId).then(transactions=>{
const categoryMap={};
const monthlyMap={};
transactions.forEach(t=>{
if(!categoryMap[t.category]){categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
const monthKey=moment(t.date).format('YYYY-MM');
if(!monthlyMap[monthKey]){monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};}
monthlyMap[monthKey].totalSpend+=t.amount;
if(!monthlyMap[monthKey].categoryBreakdown[t.category]){
monthlyMap[monthKey].categoryBreakdown[t.category]={category:t.category,totalAmount:0,transactionCount:0};
}
monthlyMap[monthKey].categoryBreakdown[t.category].totalAmount+=t.amount;
monthlyMap[monthKey].categoryBreakdown[t.category].transactionCount++;
});
const totalSpend=transactions.reduce((sum,t)=>sum+t.amount,0);
const categoryWiseSpending=Object.values(categoryMap).map(c=>({
category:c.category,
totalAmount:c.totalAmount,
percentage:totalSpend>0?((c.totalAmount/totalSpend)*100).toFixed(2):0,
transactionCount:c.transactionCount
}));
const monthlyTrends=Object.values(monthlyMap).map(m=>({
month:m.month,
totalSpend:m.totalSpend,
categoryBreakdown:Object.values(m.categoryBreakdown)
})).sort((a,b)=>a.month.localeCompare(b.month));
const avgMonthlySpend=monthlyTrends.length>0?totalSpend/monthlyTrends.length:0;
const topCategory=categoryWiseSpending.length>0?categoryWiseSpending.reduce((max,c)=>c.totalAmount>max.totalAmount?c:max):null;
return{categoryWiseSpending:categoryWiseSpending,monthlyTrends:monthlyTrends,totalSpend:totalSpend,averageMonthlySpend:avgMonthlySpend,topSpendingCategory:topCategory?topCategory.category:'N/A'};
});
}
}
})();