(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionDataService','CategoryService','AnalyticsEngineFactory','$q'];
function AnalyticsService(TransactionDataService,CategoryService,AnalyticsEngineFactory,$q){
var vm=this;
vm.loadAnalytics=function(dateRange,cardId){
return TransactionDataService.getTransactions(dateRange,cardId).then(function(transactions){
var categorized=CategoryService.categorizeTransactions(transactions);
var categorySpending=AnalyticsEngineFactory.aggregateByCategory(categorized);
var monthlyTrends=AnalyticsEngineFactory.calculateMonthlyTrends(categorized);
return{categorySpending:categorySpending,monthlyTrends:monthlyTrends,totalTransactions:transactions.length};
});
};
}
})();