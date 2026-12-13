(function(){
'use strict';
angular.module('creditCard.management').controller('CardListController',['$scope','$state','AuthService','UserProfileService','CreditCardDataService','CardRegistryFactory',function($scope,$state,AuthService,UserProfileService,CreditCardDataService,CardRegistryFactory){
const vm=this;
vm.cards=[];
vm.isLoading=true;
vm.error=null;
vm.selectCard=function(cardId){
CardRegistryFactory.setSelectedCard(cardId);
$state.go('cardDetail',{cardId:cardId});
};
const init=function(){
vm.isLoading=true;
vm.error=null;
AuthService.validateSession().then(userId=>{
return UserProfileService.getUserProfile(userId);
}).then(profile=>{
if(profile.cardIds&&profile.cardIds.length>0){
return CreditCardDataService.getCardsByIds(profile.cardIds);
}
return[];
}).then(cards=>{
vm.cards=cards;
CardRegistryFactory.cacheCards(cards);
vm.isLoading=false;
}).catch(error=>{
vm.error='Failed to load credit cards. Please try again.';
vm.isLoading=false;
console.error('Card list load error:',error);
});
};
init();
}]);
})();