(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['UserProfileService','CreditCardService','TransactionService','$scope',function(UserProfileService,CreditCardService,TransactionService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.selectedCardSpending=null;
vm.loading=true;
vm.error=null;
var userId='user123';
function init(){
UserProfileService.getUserProfile(userId).then(function(profile){
if(profile&&profile.cardIds&&profile.cardIds.length>0){
return CreditCardService.getCardDetails(profile.cardIds);
}else{
throw new Error('No cards found for user.');
}
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
TransactionService.getCardSpending(card.cardId).then(function(spending){
vm.selectedCardSpending=spending;
},function(error){
vm.selectedCardSpending=null;
});
};
init();
}]);
})();