(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionService','CategorizationService','$q',function(TransactionService,CategorizationService,$q){
var self=this;
self.getSpendingAnalytics=function(dateRange){
return TransactionService.getTransactions(dateRange).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var analytics=self.aggregateAnalytics(categorized,dateRange);
return analytics;
});
};
self.aggregateAnalytics=function(transactions,dateRange){
var categoryMap={};
var monthlyMap={};
var totalSpend=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalAmount:0,percentage:0,transactionCount:0};
}
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
var monthKey=new Date(txn.transactionDate).toISOString().substring(0,7);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyMap[monthKey].totalSpend+=txn.amount;
if(!monthlyMap[monthKey].categoryBreakdown[cat]){
monthlyMap[monthKey].categoryBreakdown[cat]=0;
}
monthlyMap[monthKey].categoryBreakdown[cat]+=txn.amount;
});
var categorySpends=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=totalSpend>0?((cat.totalAmount/totalSpend)*100).toFixed(2):0;
return cat;
});
var monthlyTrends=Object.keys(monthlyMap).map(function(key){
return monthlyMap[key];
}).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{categorySpends:categorySpends,monthlyTrends:monthlyTrends,totalSpend:totalSpend,transactionCount:transactions.length,dateRange:dateRange||{start:null,end:null}};
};
}]);
})();