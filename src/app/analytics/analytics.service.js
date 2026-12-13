(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['$q','TransactionService','CategoryFactory','TrendAnalysisService',function($q,TransactionService,CategoryFactory,TrendAnalysisService){
var self=this;
self.getSpendingAnalytics=function(userId,dateRange){
var deferred=$q.defer();
TransactionService.fetchTransactions(userId,dateRange).then(function(transactions){
var categorized=CategoryFactory.categorizeTransactions(transactions);
TrendAnalysisService.calculateTrends(categorized).then(function(trends){
var totalSpend=0;
angular.forEach(categorized.categorySpending,function(cat){
totalSpend+=cat.amount;
});
var analytics={
userId:userId,
categorySpending:categorized.categorySpending,
monthlyTrends:trends.monthlyTrends,
cardWiseSpending:trends.cardWiseSpending,
totalSpend:totalSpend,
period:dateRange
};
deferred.resolve(analytics);
},function(error){
deferred.reject(error);
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();