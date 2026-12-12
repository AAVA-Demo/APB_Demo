(function(){
'use strict';
angular.module('transactions.module').service('TransactionDataService',['$http','$cacheFactory','$q','API_CONFIG','AuthService',function($http,$cacheFactory,$q,API_CONFIG,AuthService){
var self=this;
var cache=$cacheFactory('transactionCache');
self.getTransactionById=function(transactionId){
var deferred=$q.defer();
var cached=cache.get(transactionId);
if(cached){
deferred.resolve(cached);
return deferred.promise;
}
var config={method:'GET',url:API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions+'/'+transactionId};
AuthService.attachToken(config);
$http(config).then(function(response){
cache.put(transactionId,response.data);
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();