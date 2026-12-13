(function(){
'use strict';
angular.module('multiCardModule').controller('CardDetailController',CardDetailController);
CardDetailController.$inject=['CardManagementService','TransactionService','$routeParams','$scope'];
function CardDetailController(CardManagementService,TransactionService,$routeParams,$scope){
var vm=this;
vm.card={};
vm.transactions=[];
vm.loading=true;
vm.error=null;
var cardId=$routeParams.cardId;
vm.loadCardDetail=function(){
vm.loading=true;
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
return TransactionService.getTransactionsByCard(cardId);
}).then(function(transactions){
vm.transactions=transactions;
vm.loading=false;
},function(error){
vm.error='Failed to load card details.';
vm.loading=false;
});
};
vm.loadCardDetail();
}
})();