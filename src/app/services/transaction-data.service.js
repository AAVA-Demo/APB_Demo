(function(){
'use strict';
angular.module('creditCardApp')
.service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const self=this;
const cache=$cacheFactory('transactionCache');
self.getTransactions=function(months){
const cacheKey='transactions_'+months;
const cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
return $http.get('/api/transactions',{params:{months:months}}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
}).catch(function(error){
console.error('Error fetching transactions:',error);
return $q.reject(error);
});
};
self.getTransactionsByDateRange=function(startDate,endDate){
return $http.get('/api/transactions',{params:{from:startDate,to:endDate}}).then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching transactions by date range:',error);
return $q.reject(error);
});
};
}]);
})();