(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['ApiFactory','$q','AggregationService',function(ApiFactory,$q,AggregationService){
var self=this;
self.getSpendingAnalytics=function(){
var categoryPromise=ApiFactory.get('/analytics/category');
var cardwisePromise=ApiFactory.get('/analytics/cardwise');
var trendsPromise=ApiFactory.get('/analytics/trends');
return $q.all({category:categoryPromise,cardwise:cardwisePromise,trends:trendsPromise}).then(function(results){
var analyticsData={categorySpending:results.category.categories||[],cardWiseSpending:results.cardwise.cards||[],monthlyTrends:results.trends.months||[]};
analyticsData.categorySpending=AggregationService.calculatePercentages(analyticsData.categorySpending);
return analyticsData;
},function(error){
return $q.reject(error);
});
};
}]);
})();