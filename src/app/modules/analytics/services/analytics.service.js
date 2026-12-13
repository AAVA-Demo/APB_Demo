(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['TransactionDataFactory','CreditCardFactory','DataAggregationService','$q','$cacheFactory',function(TransactionDataFactory,CreditCardFactory,DataAggregationService,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('analyticsCache');
vm.getSpendingAnalytics=function(filter){
var cacheKey='analytics_'+JSON.stringify(filter);
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
var dateRange={from:filter.dateFrom,to:filter.dateTo};
var cardIds=filter.cardIds||[];
$q.all({transactions:TransactionDataFactory.getTransactions(dateRange,cardIds),cards:CreditCardFactory.getAllCards()}).then(function(results){
var transactions=results.transactions;
var cards=results.cards;
if(filter.categories&&filter.categories.length>0){
transactions=transactions.filter(function(t){return filter.categories.indexOf(t.category)!==-1;});
}
var categorySpend=DataAggregationService.aggregateByCategory(transactions);
var monthlyTrends=DataAggregationService.aggregateByMonth(transactions);
var cardSpend=DataAggregationService.aggregateByCard(transactions,cards);
var data={categorySpend:categorySpend,monthlyTrends:monthlyTrends,cardSpend:cardSpend,cards:cards};
cache.put(cacheKey,data,300000);
deferred.resolve(data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();