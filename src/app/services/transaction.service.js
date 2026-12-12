(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['TransactionDataService','$q','$cacheFactory',function(TransactionDataService,$q,$cacheFactory){
const cache=$cacheFactory('transactionCache');
const CACHE_TTL=120000;
this.getTransactions=function(page,size,filters){
const cacheKey='transactions_'+page+'_'+size+'_'+JSON.stringify(filters||{});
const cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return TransactionDataService.fetchTransactions(page,size,filters).then(function(response){
cache.put(cacheKey,{data:response,timestamp:Date.now()});
return response;
});
};
this.getTransactionById=function(transactionId){
return TransactionDataService.fetchTransactionById(transactionId);
};
this.clearCache=function(){
cache.removeAll();
};
}]);
})();