(function(){
'use strict';
angular.module('analyticsModule').service('SpendingAnalyticsService',['TransactionDataFactory','TransactionCategorizationService','$q',function(TransactionDataFactory,TransactionCategorizationService,$q){
var self=this;
var cache={};
self.getSpendingData=function(userId,dateRange){
var cacheKey=userId+'_'+dateRange.start+'_'+dateRange.end;
if(cache[cacheKey]){
var deferred=$q.defer();
deferred.resolve(cache[cacheKey]);
return deferred.promise;
}
var deferred=$q.defer();
TransactionDataFactory.getTransactions({userId:userId,from:dateRange.start.toISOString(),to:dateRange.end.toISOString()}).$promise.then(function(transactions){
return TransactionCategorizationService.getCategorizedData(transactions);
}).then(function(categorizedData){
var monthlyTrends=aggregateByMonth(categorizedData);
var categoryBreakdown=aggregateByCategory(categorizedData);
var analyticsData={
userId:userId,
monthlyTrends:monthlyTrends,
categoryBreakdown:categoryBreakdown,
totalSpend:calculateTotalSpend(categorizedData),
periodStart:dateRange.start,
periodEnd:dateRange.end
};
cache[cacheKey]=analyticsData;
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
function aggregateByMonth(transactions){
var monthMap={};
transactions.forEach(function(txn){
var monthKey=txn.date.substring(0,7);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
monthMap[monthKey].transactionCount++;
});
return Object.keys(monthMap).map(function(key){return monthMap[key];}).sort(function(a,b){return a.month.localeCompare(b.month);});
}
function aggregateByCategory(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,amount:0,transactionCount:0};
}
categoryMap[txn.category].amount+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
return Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=total>0?((cat.amount/total)*100).toFixed(2):0;
return cat;
});
}
function calculateTotalSpend(transactions){
return transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
}
}]);
})();