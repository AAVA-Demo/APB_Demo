(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['$http','$q','CacheManager','TransactionDataService','SpendingCalculator',function($http,$q,CacheManager,TransactionDataService,SpendingCalculator){
this.getSpendingData=function(userId,period){
const cacheKey='analytics_'+userId+'_'+period;
const cached=CacheManager.get(cacheKey);
if(cached){return $q.resolve(cached);}
return TransactionDataService.getTransactions(userId,period).then(function(transactions){
const aggregated=SpendingCalculator.aggregate(transactions);
CacheManager.put(cacheKey,aggregated);
return aggregated;
});
};
}]);
})();