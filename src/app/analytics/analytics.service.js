(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['TransactionDataFactory','AnalyticsProcessorService','$q',function(TransactionDataFactory,AnalyticsProcessorService,$q){
var cache={};
var cacheTTL=300000;
this.getSpendingInsights=function(userId){
var now=Date.now();
if(cache[userId]&&(now-cache[userId].timestamp)<cacheTTL){
var deferred=$q.defer();
deferred.resolve(cache[userId].data);
return deferred.promise;
}
return TransactionDataFactory.fetchTransactions(userId,12).then(function(transactions){
var monthlyTrends=AnalyticsProcessorService.aggregateByMonth(transactions);
var categorySpends=AnalyticsProcessorService.aggregateByCategory(transactions);
var result={monthlyTrends:monthlyTrends,categorySpends:categorySpends};
cache[userId]={data:result,timestamp:now};
return result;
});
};
}]);
})();