(function(){
'use strict';
angular.module('creditCardManagementModule').service('TransactionService',['$http','API_CONFIG',function($http,API_CONFIG){
const baseUrl=API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions;
this.getCardTransactions=function(cardId){
return $http.get(baseUrl,{params:{cardId:cardId}}).then(function(response){
return response.data;
});
};
}]);
})();