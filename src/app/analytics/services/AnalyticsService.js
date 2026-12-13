(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['TransactionDataService','CategorizationService','AggregationService','$q',function(TransactionDataService,CategorizationService,AggregationService,$q){
var vm=this;
vm.getSpendingAnalytics=function(userId,dateRange){
return TransactionDataService.getTransactions(userId,dateRange).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var categoryData=AggregationService.aggregateByCategory(categorized);
var monthlyData=AggregationService.aggregateByMonth(categorized);
return{categoryData:categoryData,monthlyData:monthlyData};
});
};
}]);
})();