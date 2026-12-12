(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const API_BASE='https://api.creditcard.demo';
const cache=$cacheFactory('transactionDataCache');
return{
getTransactions:function(userId,dateRange){
const cacheKey='transactions_'+userId+'_'+dateRange;
const cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
const deferred=$q.defer();
$http.get(API_BASE+'/transactions?userId='+userId+'&range='+dateRange)
.then(function(response){
cache.put(cacheKey,response.data,{maxAge:600000});
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();