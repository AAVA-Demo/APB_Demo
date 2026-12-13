(function(){
'use strict';
angular.module('multiCardModule').service('TransactionService',TransactionService);
TransactionService.$inject=['$http','$q'];
function TransactionService($http,$q){
var vm=this;
vm.getTransactionsByCard=function(cardId){
return $http.get('/api/transactions/by-card?cardId='+cardId).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}
})();