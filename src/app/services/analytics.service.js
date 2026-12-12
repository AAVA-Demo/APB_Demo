(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['$http','$q','CategorizationService','AggregationService',function($http,$q,CategorizationService,AggregationService){
var self=this;
self.getSpendingAnalytics=function(){
return $http.get('/api/transactions').then(function(response){
var transactions=response.data.transactions||[];
var categorized=CategorizationService.categorizeTransactions(transactions);
var categoryData=AggregationService.aggregateByCategory(categorized);
var monthlyData=AggregationService.aggregateByMonth(categorized);
var cardData=AggregationService.aggregateByCard(categorized);
return{categoryData:categoryData,monthlyData:monthlyData,cardData:cardData};
},function(error){
return $q.reject(error);
});
};
}]);
})();