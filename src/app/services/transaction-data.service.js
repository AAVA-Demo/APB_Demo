(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q','$cacheFactory','AuthenticationService',function($http,$q,$cacheFactory,AuthenticationService){
var cache=$cacheFactory('transactionCache');
function getTransactions(dateRange){
var cacheKey='transactions_'+dateRange.from+'_'+dateRange.to;
var cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
var token=AuthenticationService.getToken();
var params={from:dateRange.from,to:dateRange.to};
return $http.get('/api/transactions',{params:params,headers:{Authorization:'Bearer '+token}}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){
return $q.reject(error);
});
}
function getCategorizedTransactions(months){
var token=AuthenticationService.getToken();
return $http.get('/api/analytics/spending',{params:{months:months},headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}
return{getTransactions:getTransactions,getCategorizedTransactions:getCategorizedTransactions};
}]);
})();