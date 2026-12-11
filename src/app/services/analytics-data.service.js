(function(){
'use strict';
class AnalyticsDataService{
constructor($q,TransactionApiFactory){
this.$q=$q;
this.TransactionApiFactory=TransactionApiFactory;
this.cachedAnalytics=null;
}
getAnalyticsData(){
var self=this;
var promises={
categoryAggregates:self.TransactionApiFactory.getCategoryAggregates(),
monthlyTrends:self.TransactionApiFactory.getMonthlyTrends(),
transactions:self.TransactionApiFactory.getTransactions()
};
return self.$q.all(promises).then(function(results){
self.cachedAnalytics={
categorySpending:results.categoryAggregates||[],
monthlyTrends:results.monthlyTrends||[],
transactions:results.transactions||[]
};
return self.cachedAnalytics;
});
}
getCachedAnalytics(){
return this.cachedAnalytics;
}
}
AnalyticsDataService.$inject=['$q','TransactionApiFactory'];
angular.module('creditCardApp').service('AnalyticsDataService',AnalyticsDataService);
})();