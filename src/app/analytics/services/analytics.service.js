(function(){
'use strict';
angular.module('creditCard.analytics').service('AnalyticsService',['TransactionDataService','DataAggregationService',function(TransactionDataService,DataAggregationService){
this.getSpendingAnalytics=function(filter){
var params=filter||{};
return TransactionDataService.fetchTransactions(params).then(function(transactions){
var categoryData=DataAggregationService.aggregateByCategory(transactions);
var trendData=DataAggregationService.aggregateByMonth(transactions);
return{categoryData:categoryData,trendData:trendData};
}).catch(function(err){
console.error('Error in analytics service:',err);
throw err;
});
};
}]);
})();