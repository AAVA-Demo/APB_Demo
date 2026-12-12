(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsService',['TransactionService','$q','$cacheFactory',function(TransactionService,$q,$cacheFactory){
var cache=$cacheFactory('analyticsCache');
var CACHE_TTL=300000;
var SPENDING_CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function getMonthlyTrends(dateRange){
var cacheKey='monthlyTrends_'+JSON.stringify(dateRange);
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
return TransactionService.fetchTransactions(dateRange).then(function(response){
var trends=response.data;
cache.put(cacheKey,trends);
setTimeout(function(){cache.remove(cacheKey);},CACHE_TTL);
return trends;
});
}
function getCategoryBreakdown(dateRange){
var cacheKey='categoryBreakdown_'+JSON.stringify(dateRange);
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
return TransactionService.fetchCategoryData(dateRange).then(function(response){
var breakdown=response.data;
cache.put(cacheKey,breakdown);
setTimeout(function(){cache.remove(cacheKey);},CACHE_TTL);
return breakdown;
});
}
function getTransactionsByCategory(categoryName){
var deferred=$q.defer();
getCategoryBreakdown({}).then(function(breakdown){
var filtered=breakdown.filter(function(item){
return item.category===categoryName;
});
deferred.resolve(filtered);
});
return deferred.promise;
}
return{getMonthlyTrends:getMonthlyTrends,getCategoryBreakdown:getCategoryBreakdown,getTransactionsByCategory:getTransactionsByCategory,SPENDING_CATEGORIES:SPENDING_CATEGORIES};
}]);
})();