(function(){
'use strict';
angular.module('creditCard.management').service('TransactionService',['$http','API_BASE_URL',function($http,API_BASE_URL){
this.getCardTransactions=function(cardId){
return $http.get(API_BASE_URL+'/cards/'+cardId+'/transactions').then(function(res){return res.data;}).catch(function(err){console.error('Error fetching transactions:',err);throw err;});
};
}]);
})();