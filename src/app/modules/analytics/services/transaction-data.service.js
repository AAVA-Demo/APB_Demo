(function(){
'use strict';
angular.module('creditCardApp.analytics').service('TransactionDataService',TransactionDataService);
TransactionDataService.$inject=['$http','$q','API_CONFIG','$cacheFactory'];
function TransactionDataService($http,$q,API_CONFIG,$cacheFactory){
var cache=$cacheFactory('transactionCache');
var service={
fetchTransactions:fetchTransactions
};
return service;
function fetchTransactions(dateRange){
var cacheKey='transactions_'+dateRange.start.toISOString()+'_'+dateRange.end.toISOString();
var cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions+'?startDate='+dateRange.start.toISOString()+'&endDate='+dateRange.end.toISOString();
return $http.get(url).then(function(response){
var data=response.data;
cache.put(cacheKey,data);
return data;
}).catch(function(error){
return $q.reject(error);
});
}
}
})();