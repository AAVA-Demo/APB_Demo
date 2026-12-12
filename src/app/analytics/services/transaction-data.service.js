(function(){
'use strict';
angular.module('analyticsModule').service('TransactionDataService',['$http','$cacheFactory','API_CONFIG',function($http,$cacheFactory,API_CONFIG){
const cache=$cacheFactory('transactionCache');
const baseUrl=API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions;
this.getTransactions=function(params){
const cacheKey='transactions_'+JSON.stringify(params);
const cached=cache.get(cacheKey);
if(cached){return Promise.resolve(cached);}
return $http.get(baseUrl,{params:params}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
});
};
}]);
})();