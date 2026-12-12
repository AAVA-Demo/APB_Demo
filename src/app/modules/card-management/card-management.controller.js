(function(){
'use strict';
angular.module('creditCard.management').controller('CardManagementController',['$scope','CardRepositoryFactory','UserProfileService',function($scope,CardRepositoryFactory,UserProfileService){
var vm=this;
vm.loading=true;
vm.error=null;
$scope.cards=[];
$scope.selectedCard=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
UserProfileService.getUserCards().then(function(cardIds){
if(cardIds.length===0){
$scope.cards=[];
vm.loading=false;
return;
}
CardRepositoryFactory.getCardsByIds(cardIds).then(function(cards){
$scope.cards=cards;
if(cards.length>0){
$scope.selectedCard=cards[0];
}
vm.loading=false;
},function(err){
vm.error='Failed to load card details.';
vm.loading=false;
});
},function(err){
vm.error='Failed to load user profile.';
vm.loading=false;
});
};
vm.setSelectedCard=function(card){
$scope.selectedCard=card;
};
vm.loadCards();
}]);
})();