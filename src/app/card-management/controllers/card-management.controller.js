(function(){
'use strict';
angular.module('creditCard.management').controller('CardManagementController',CardManagementController);
CardManagementController.$inject=['UserProfileService','CardAggregationService','AuthService','$scope','$location'];
function CardManagementController(UserProfileService,CardAggregationService,AuthService,$scope,$location){
var vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.userProfile=null;
vm.init=function(){
var userId=AuthService.getUserId();
vm.loadCards(userId);
};
vm.loadCards=function(userId){
vm.loading=true;
vm.error=null;
UserProfileService.getUserProfile(userId).then(function(profile){
vm.userProfile=profile;
return CardAggregationService.getCards(profile.registeredCardIds);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.onCardSelect=function(card){
$location.path('/cards/'+card.cardId);
};
vm.init();
}
})();