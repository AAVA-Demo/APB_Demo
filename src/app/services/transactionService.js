(function(){
'use strict';
angular.module('creditCardApp').service('transactionService',['$http','$q','API_BASE_URL','authService',function($http,$q,API_BASE_URL,authService){
const self=this;
self.getTransactionsByCard=function(cardId){
const token=authService.getToken();
return $http.get(`${API_BASE_URL}/transactions`,{headers:{Authorization:`Bearer ${token}`},params:{cardId}}).then(res=>res.data).catch(err=>{console.error('Failed to fetch transactions for card',cardId,err);return $q.reject(err);});
};
}]);
})();