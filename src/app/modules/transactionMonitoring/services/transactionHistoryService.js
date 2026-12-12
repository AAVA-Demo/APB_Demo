(function(){
'use strict';
angular.module('transactionMonitoring').service('TransactionHistoryService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
const self=this;
let cachedTransactions=null;
self.getTransactions=function(cardIds){
if(cachedTransactions){return $q.resolve(cachedTransactions);}
const params=cardIds&&cardIds.length?{cardIds:cardIds.join(',')}:{};
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions,{params:params}).then(function(response){
cachedTransactions=response.data;
return cachedTransactions;
},function(error){
return $q.reject(error);});
};
self.clearCache=function(){cachedTransactions=null;};
}]);
})();