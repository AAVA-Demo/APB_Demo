(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionAPIService','CategorizationFactory','TrendCalculatorFactory','$q',function(TransactionAPIService,CategorizationFactory,TrendCalculatorFactory,$q){
this.loadSpendingData=function(dateRange){
var deferred=$q.defer();
var params={};
if(dateRange){
params.startDate=dateRange.start;
params.endDate=dateRange.end;
}
TransactionAPIService.getTransactions(params).then(function(transactions){
var categorized=CategorizationFactory.categorizeTransactions(transactions);
var trends=TrendCalculatorFactory.calculateMonthlyTrends(categorized);
var chartData={
categorySpend:categorized.categorySpend,
monthlyTrends:trends
};
deferred.resolve(chartData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();