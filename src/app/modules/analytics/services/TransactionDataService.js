(function(){
'use strict';
angular.module('creditCardApp')
.service('TransactionDataService',['ApiService','$q','$cacheFactory',function(ApiService,$q,$cacheFactory){
const cache=$cacheFactory('transactionCache');
this.getTransactions=function(filters){
const cacheKey='transactions_'+JSON.stringify(filters);
const cached=cache.get(cacheKey);
if(cached)return $q.resolve(cached);
return ApiService.get('/transactions').then(response=>{
let transactions=response.data;
if(filters&&filters.startDate&&filters.endDate){
transactions=transactions.filter(t=>{
const tDate=new Date(t.date);
return tDate>=filters.startDate&&tDate<=filters.endDate;
});
}
cache.put(cacheKey,transactions);
return transactions;
}).catch(error=>{throw error;});
};
}]);
})();