(function(){
'use strict';
angular.module('multiCardModule').controller('CardDetailController',CardDetailController);
CardDetailController.$inject=['$scope','$routeParams','CardManagementService','TransactionFactory'];
function CardDetailController($scope,$routeParams,CardManagementService,TransactionFactory){
const vm=this;
vm.card=null;
vm.transactions=[];
vm.loading=true;
vm.error=null;
const cardId=$routeParams.cardId;
vm.loadCardDetail=function(){
vm.loading=true;
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
return TransactionFactory.getCardTransactions(cardId);
}).then(function(transactions){
vm.transactions=transactions;
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
};
vm.loadCardDetail();
}
})();