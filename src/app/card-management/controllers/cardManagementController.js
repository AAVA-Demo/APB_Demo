(function(){
'use strict';
angular.module('creditCard.cardManagement').controller('CardManagementController',['$scope','UserProfileService','CardApiService',function($scope,UserProfileService,CardApiService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
var userId='user123';
function loadCards(){
vm.loading=true;
UserProfileService.getUserProfile(userId).then(function(profile){
var cardIds=profile.cardIds||[];
return CardApiService.getCardsByIds(cardIds);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
loadCards();
vm.selectCard=function(card){
vm.selectedCard=card;
};
}]);
})();