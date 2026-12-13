(function(){
'use strict';
angular.module('creditCard.portfolio',[]).controller('CardManagementUIController',['CreditCardDataService','UserProfileService','CardRepositoryService','$scope',function(CreditCardDataService,UserProfileService,CardRepositoryService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
function init(){
vm.loading=true;
UserProfileService.getUserCards()
.then(function(cardIds){
return CreditCardDataService.getCardDetails(cardIds);
})
.then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
CreditCardDataService.getCardSpendAnalysis(card.cardId)
.then(function(analysis){
vm.spendAnalysis=analysis;
},function(error){
alert('Failed to load spend analysis');
});
};
init();
}]);
})();