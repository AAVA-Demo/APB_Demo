(function(){
'use strict';
angular.module('creditCard.analytics').service('TransactionCategorizationService',['$http','$q','$cacheFactory','API_ENDPOINTS',function($http,$q,$cacheFactory,API_ENDPOINTS){
var cache=$cacheFactory('transactionCache');
this.getCategorizedTransactions=function(){
var cachedData=cache.get('categorized');
if(cachedData){return $q.resolve(cachedData);}
return $http.get(API_ENDPOINTS.TRANSACTIONS_CATEGORIZED).then(function(response){
var categories=response.data.categories||[];
var totalSpend=categories.reduce(function(sum,cat){return sum+(cat.totalAmount||0);},0);
var result=categories.map(function(cat){
return{category:cat.category,totalAmount:cat.totalAmount||0,transactionCount:cat.transactionCount||0,percentage:totalSpend>0?((cat.totalAmount/totalSpend)*100).toFixed(2):0};
});
cache.put('categorized',result);
return result;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();