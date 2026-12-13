(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionService','CategoryFactory','$q'];
function AnalyticsService(TransactionService,CategoryFactory,$q){
this.getSpendingInsights=function(startDate,endDate){
if(!startDate||!endDate){
var end=new Date();
var start=new Date();
start.setMonth(start.getMonth()-12);
startDate=start.toISOString().split('T')[0];
endDate=end.toISOString().split('T')[0];
}
return TransactionService.getTransactions(startDate,endDate).then(function(transactions){
var categoryMap={};
var monthlyMap={};
var totalSpend=0;
transactions.forEach(function(txn){
if(txn.transactionType==='Debit'){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
var monthKey=txn.transactionDate.substring(0,7);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyMap[monthKey].totalSpend+=txn.amount;
if(!monthlyMap[monthKey].categoryBreakdown[cat]){
monthlyMap[monthKey].categoryBreakdown[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
}
monthlyMap[monthKey].categoryBreakdown[cat].totalAmount+=txn.amount;
monthlyMap[monthKey].categoryBreakdown[cat].transactionCount++;
}
});
var categorySpending=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=totalSpend>0?(cat.totalAmount/totalSpend*100).toFixed(2):0;
return cat;
}).sort(function(a,b){return b.totalAmount-a.totalAmount;});
var monthlyTrends=Object.keys(monthlyMap).map(function(key){
var month=monthlyMap[key];
month.categoryBreakdown=Object.keys(month.categoryBreakdown).map(function(cKey){
var cData=month.categoryBreakdown[cKey];
cData.percentage=month.totalSpend>0?(cData.totalAmount/month.totalSpend*100).toFixed(2):0;
return cData;
});
return month;
}).sort(function(a,b){return a.month.localeCompare(b.month);});
var topCategory=categorySpending.length>0?categorySpending[0].category:'N/A';
return{totalTransactions:transactions.length,totalSpend:totalSpend,categorySpending:categorySpending,monthlyTrends:monthlyTrends,topCategory:topCategory,dateRange:{startDate:startDate,endDate:endDate}};
});
};
}
})();