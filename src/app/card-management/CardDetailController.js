(function(){
'use strict';
angular.module('cardManagementModule').controller('CardDetailController',['CardManagementService','TransactionService','$routeParams',function(CardManagementService,TransactionService,$routeParams){
var vm=this;
vm.card={};
vm.transactions=[];
vm.error=null;
vm.searchText='';
var cardId=$routeParams.cardId;
CardManagementService.getCardById(cardId).then(function(data){
vm.card=data;
}).catch(function(err){
vm.error='Failed to load card details.';
});
TransactionService.getTransactions(cardId).then(function(data){
vm.transactions=data;
}).catch(function(err){
vm.error='Failed to load transactions.';
});
}]);
})();