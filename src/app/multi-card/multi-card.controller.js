(function(){
'use strict';
angular.module('creditCard.multiCard').controller('MultiCardController',['CardManagementService','UserProfileService','$scope',function(CardManagementService,UserProfileService,$scope){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
const userId='user123';
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.clearSelection=function(){
vm.selectedCard=null;
};
const loadCards=function(){
vm.loading=true;
UserProfileService.getUserCards(userId).then(function(userCards){
return CardManagementService.fetchAllCards(userId);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
$scope.$apply();
});
};
loadCards();
}]);
})();