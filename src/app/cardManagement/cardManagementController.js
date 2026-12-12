(function(){
'use strict';
angular.module('creditCardApp.cardManagement').controller('CardManagementController',['CreditCardDataFactory','UserProfileService','$scope','$location','$routeParams',function(CreditCardDataFactory,UserProfileService,$scope,$location,$routeParams){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
UserProfileService.getUserProfile().then(function(profile){
var cardIds=profile.cardIds||[];
if(cardIds.length>0){
return CreditCardDataFactory.fetchCardsByIds(cardIds);
}else{
return CreditCardDataFactory.fetchAllCards();
}
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
if($routeParams.cardId){
vm.showCardDetail($routeParams.cardId);
}
},function(error){
vm.error='Failed to load credit cards.';
vm.loading=false;
});
};
vm.showCardDetail=function(cardId){
CreditCardDataFactory.fetchCardById(cardId).then(function(card){
vm.selectedCard=card;
$location.path('/cards/'+cardId);
},function(error){
vm.error='Failed to load card details.';
});
};
vm.loadCards();
}]);
})();