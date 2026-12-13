(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['CreditCardDataService','AuthService','TransactionService','$routeParams','$location',function(CreditCardDataService,AuthService,TransactionService,$routeParams,$location){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardSpending=null;
vm.loading=true;
vm.init=function(){
AuthService.validateSession().then(()=>{
const userId='user123';
CreditCardDataService.getUserCards(userId).then(cards=>{
vm.cards=cards;
if($routeParams.cardId){
vm.selectCard($routeParams.cardId);
}
vm.loading=false;
}).catch(err=>{console.error('Error:',err);vm.loading=false;});
});
};
vm.selectCard=function(cardId){
vm.selectedCard=vm.cards.find(c=>c.cardId===cardId);
TransactionService.getCardSpending(cardId).then(spending=>{
vm.cardSpending=spending;
});
};
vm.viewCardDetails=function(cardId){
$location.path('/cards/'+cardId);
};
vm.init();
}]);
})();