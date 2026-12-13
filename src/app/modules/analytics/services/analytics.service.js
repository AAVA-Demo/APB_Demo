(function(){
'use strict';
angular.module('creditCardApp.analytics').service('AnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
this.getSpendingAnalytics=function(dateRange){
const deferred=$q.defer();
TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions){
const categorized=CategorizationService.categorizeTransactions(transactions);
const categorySpending={};
const monthlyTrends={};
let totalSpend=0;
categorized.forEach(function(txn){
totalSpend+=txn.amount;
if(!categorySpending[txn.category]){
categorySpending[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categorySpending[txn.category].totalAmount+=txn.amount;
categorySpending[txn.category].transactionCount++;
const date=new Date(txn.transactionDate);
const monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:date.toLocaleString('default',{month:'short'}),year:date.getFullYear(),totalSpend:0,categoryBreakdown:{}};
}
monthlyTrends[monthKey].totalSpend+=txn.amount;
if(!monthlyTrends[monthKey].categoryBreakdown[txn.category]){
monthlyTrends[monthKey].categoryBreakdown[txn.category]=0;
}
monthlyTrends[monthKey].categoryBreakdown[txn.category]+=txn.amount;
});
for(const cat in categorySpending){
categorySpending[cat].percentage=totalSpend>0?((categorySpending[cat].totalAmount/totalSpend)*100).toFixed(2):0;
}
const analyticsData={
categorySpending:Object.values(categorySpending),
monthlyTrends:Object.values(monthlyTrends).sort(function(a,b){return a.year-b.year||(a.month>b.month?1:-1);}),
dateRange:dateRange,
totalSpend:totalSpend
};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();