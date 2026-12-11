(function(){
'use strict';
angular.module('cardManagementModule').controller('CardListController',['$scope','UserProfileService','CardInfoService','$q',function($scope,UserProfileService,CardInfoService,$q){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
UserProfileService.getUserProfile().then(function(profile){
var promises=profile.cardIds.map(function(cardId){
return CardInfoService.getCardDetails(cardId);
});
return $q.all(promises);
}).then(function(cards){
vm.cards=cards;
$scope.cards=cards;
if(cards.length>0){
vm.selectedCard=cards[0];
}
vm.loading=false;
},function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
$scope.selectedCard=card;
};
vm.loadCards();
}]);
})();