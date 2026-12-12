(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('AnalyticsService',['TransactionDataFactory','CategorizationService','DataAggregationService','$q',function(TransactionDataFactory,CategorizationService,DataAggregationService,$q){
var self=this;
self.getSpendingAnalytics=function(dateRange){
return TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var categoryBreakdown=DataAggregationService.aggregateByCategory(categorized);
var monthlyTrends=DataAggregationService.aggregateByMonth(categorized);
var totalSpend=categoryBreakdown.reduce(function(sum,c){return sum+c.amount},0);
return{
totalSpend:totalSpend,
categoryBreakdown:categoryBreakdown,
monthlyTrends:monthlyTrends,
period:dateRange
};
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();