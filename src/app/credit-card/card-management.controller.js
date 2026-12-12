(function(){
'use strict';
angular.module('creditCard.management').controller('CardManagementController',['$scope','$routeParams','CreditCardDataService','UserProfileService','TransactionDataService',function($scope,$routeParams,CreditCardDataService,UserProfileService,TransactionDataService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function loadCards(){
const mockUserId='user123';
UserProfileService.getUserCardAssociations(mockUserId).then(function(cardIds){
const promises=cardIds.map(cardId=>{
return CreditCardDataService.getCardDetails(cardId).then(function(card){
const currentMonth=new Date().toISOString().substring(0,7);
return TransactionDataService.getMonthlySpend(cardId,currentMonth).then(function(spendData){
card.spendAnalysis=spendData;
return card;
});
});
});
return Promise.all(promises);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
if($routeParams.cardId){
vm.selectedCard=vm.cards.find(c=>c.cardId===$routeParams.cardId);
}
$scope.$apply();
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
$scope.$apply();
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
};
loadCards();
}]);
})();