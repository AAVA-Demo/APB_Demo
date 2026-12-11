(function(){
'use strict';
angular.module('creditCardApp.analytics').service('DataAggregationService',DataAggregationService);
DataAggregationService.$inject=['$q','TransactionDataService','AnalyticsEngineService'];
function DataAggregationService($q,TransactionDataService,AnalyticsEngineService){
var service={
getAnalytics:getAnalytics
};
return service;
function getAnalytics(dateRange){
return TransactionDataService.fetchTransactions(dateRange).then(function(transactions){
return AnalyticsEngineService.categorizeAndAggregate(transactions,dateRange);
});
}
}
})();