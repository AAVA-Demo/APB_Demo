(function(){
'use strict';
angular.module('transactionAnalytics').service('AnalyticsService',['$q','TransactionDataFactory','CategorizationService',function($q,TransactionDataFactory,CategorizationService){
const self=this;
self.getSpendingInsights=function(){
const deferred=$q.defer();
TransactionDataFactory.fetchTransactions().then(function(transactions){
const categorized=CategorizationService.categorize(transactions);
const categorySpending=self.aggregateByCategory(categorized);
const monthlyTrend=self.aggregateByMonth(categorized);
deferred.resolve({categorySpending:categorySpending,monthlyTrend:monthlyTrend});
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
self.aggregateByCategory=function(transactions){
const categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount+=1;
});
const total=Object.values(categoryMap).reduce(function(sum,cat){return sum+cat.totalAmount;},0);
Object.values(categoryMap).forEach(function(cat){
cat.percentage=total>0?(cat.totalAmount/total*100).toFixed(2):0;
});
return Object.values(categoryMap);
};
self.aggregateByMonth=function(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.date);
const monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[txn.category]){
monthMap[monthKey].categoryBreakdown[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
monthMap[monthKey].categoryBreakdown[txn.category].totalAmount+=txn.amount;
monthMap[monthKey].categoryBreakdown[txn.category].transactionCount+=1;
});
Object.values(monthMap).forEach(function(month){
month.categoryBreakdown=Object.values(month.categoryBreakdown);
});
return Object.values(monthMap);
};
}]);
})();