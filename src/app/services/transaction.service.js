(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','API_CONFIG','TransactionModel',function($http,$q,API_CONFIG,TransactionModel){
var self=this;
self.getMonthlySpend=function(){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.monthlySpend).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
self.getTransactions=function(dateRange){
var params={from:dateRange.from,to:dateRange.to};
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions,{params:params}).then(function(response){
return response.data.map(function(txn){return new TransactionModel(txn);});
}).catch(function(error){
return $q.reject(error);
});
};
self.getCardSpendAnalysis=function(cardId){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cardAnalysis+'/'+cardId+'/analysis').then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();