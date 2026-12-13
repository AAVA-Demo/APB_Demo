(function(){
'use strict';
angular.module('creditCardApp')
.service('transactionService',['$http','authService',function($http,authService){
var self=this;
self.getTransactions=function(params){
return $http.get('/api/transactions',{params:params}).then(function(response){
return response.data;
}).catch(function(error){
throw new Error('Failed to fetch transactions: '+error.message);
});
};
self.getTransactionsByCard=function(cardId){
return $http.get('/api/transactions?cardId='+cardId).then(function(response){
return response.data;
}).catch(function(error){
throw new Error('Failed to fetch card transactions: '+error.message);
});
};
}]);
})();