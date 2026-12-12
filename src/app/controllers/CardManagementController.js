(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$scope','UserProfileService','CardApiFactory','$routeParams',function($scope,UserProfileService,CardApiFactory,$routeParams){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.selectCard=function(cardId){
vm.loading=true;
CardApiFactory.getCardDetails(cardId).then(function(card){
vm.selectedCard=card;
vm.loading=false;
},function(error){
vm.error='Failed to load card details.';
vm.loading=false;
});
};
function loadCards(){
vm.loading=true;
vm.error=null;
UserProfileService.getUserProfile().then(function(profile){
var cardPromises=profile.cardIds.map(function(cardId){
return CardApiFactory.getCardDetails(cardId);
});
Promise.all(cardPromises).then(function(cards){
vm.cards=cards;
vm.loading=false;
if($routeParams.cardId){
vm.selectCard($routeParams.cardId);
}else if(cards.length>0){
vm.selectedCard=cards[0];
}
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load cards.';
vm.loading=false;
$scope.$apply();
});
},function(error){
vm.error='Failed to load user profile.';
vm.loading=false;
});
}
loadCards();
}]);
})();