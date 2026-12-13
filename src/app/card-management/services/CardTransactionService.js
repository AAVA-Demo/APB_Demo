(function(){
'use strict';
angular.module('cardManagement').service('CardTransactionService',['$http','$q',function($http,$q){
var vm=this;
vm.getCardSpendAnalysis=function(cardId){
return $http.get('/api/cards/'+cardId+'/spend-analysis').then(function(response){
return response.data;
});
};
vm.getCardTransactions=function(cardId){
return $http.get('/api/cards/'+cardId+'/transactions').then(function(response){
return response.data;
});
};
}]);
})();