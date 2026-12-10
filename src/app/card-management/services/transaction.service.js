(function(){
'use strict';
angular.module('creditCardManagementModule').service('TransactionService',['$http','$q','API_CONFIG','AuthFactory',function($http,$q,API_CONFIG,AuthFactory){
this.getCardSpending=function(cardId){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cardTransactions+'/'+cardId,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
return response.data;
});
};
this.getAllTransactions=function(){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}}).then(function(response){
return response.data;
});
};
}]);
})();