(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',TransactionDataService);
TransactionDataService.$inject=['$http','$q','API_ENDPOINTS','AuthService'];
function TransactionDataService($http,$q,API_ENDPOINTS,AuthService){
const self=this;
let cache={};
self.fetchTransactions=function(paginationConfig,filters){
const cacheKey=JSON.stringify({paginationConfig:paginationConfig,filters:filters});
if(cache[cacheKey]){
return $q.resolve(cache[cacheKey]);
}
return AuthService.getToken().then(function(token){
let params={page:paginationConfig.currentPage||1,pageSize:paginationConfig.pageSize||20};
if(filters){
if(filters.cardId)params.cardId=filters.cardId;
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
if(filters.category)params.category=filters.category;
if(filters.minAmount)params.minAmount=filters.minAmount;
if(filters.maxAmount)params.maxAmount=filters.maxAmount;
if(filters.searchTerm)params.searchTerm=filters.searchTerm;
}
return $http.get(API_ENDPOINTS.transactions,{headers:{Authorization:'Bearer '+token},params:params});
}).then(function(response){
const result={transactions:response.data.transactions||[],totalRecords:response.data.totalRecords||0,totalPages:Math.ceil((response.data.totalRecords||0)/(paginationConfig.pageSize||20))};
cache[cacheKey]=result;
return result;
},function(error){
return $q.reject(error);
});
};
self.clearCache=function(){
cache={};
};
}
})();