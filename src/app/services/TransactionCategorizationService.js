(function(){
'use strict';
angular.module('creditCardApp').service('TransactionCategorizationService',TransactionCategorizationService);
TransactionCategorizationService.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function TransactionCategorizationService($http,$q,API_ENDPOINTS,AuthService){
const self=this;
let cache={};
self.fetchCategorizedTransactions=function(filters){
const cacheKey=JSON.stringify(filters||{});
if(cache[cacheKey]){
return $q.resolve(cache[cacheKey]);
}
return AuthService.getToken().then(function(token){
let params={};
if(filters){
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
if(filters.selectedCardIds&&filters.selectedCardIds.length>0)params.cardIds=filters.selectedCardIds.join(',');
if(filters.selectedCategories&&filters.selectedCategories.length>0)params.categories=filters.selectedCategories.join(',');
}
return $http.get(API_ENDPOINTS.categorizedTransactions,{headers:{Authorization:'Bearer '+token},params:params});
}).then(function(response){
const transactions=response.data||[];
cache[cacheKey]=transactions;
return transactions;
},function(error){
return $q.reject(error);
});
};
self.clearCache=function(){
cache={};
};
}
})();