(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['CreditCardRepository','TransactionService','$stateParams','$q',function(CreditCardRepository,TransactionService,$stateParams,$q){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardSpending=null;
vm.loading=true;
vm.selectCard=function(cardId){
vm.loading=true;
$q.all({card:CreditCardRepository.getCardDetails(cardId),spending:TransactionService.getCardSpending(cardId)}).then(function(data){
vm.selectedCard=data.card;
vm.cardSpending=data.spending;
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load card details';
});
};
function init(){
if($stateParams.cardId){
vm.selectCard($stateParams.cardId);
}else{
CreditCardRepository.getAllCards('user1').then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load cards';
});
}
}
init();
}]);
})();