(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['$scope','CardDataService','UserProfileService',function($scope,CardDataService,UserProfileService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.isLoading=true;
vm.selectCard=selectCard;
init();
function init(){
UserProfileService.validateUser().then(function(user){
vm.userId=user.userId;
loadCards();
},function(error){
vm.isLoading=false;
alert('User validation failed');
});
}
function loadCards(){
CardDataService.getAllCards(vm.userId).then(function(cards){
vm.cards=cards;
if(cards.length>0){vm.selectedCard=cards[0];}
vm.isLoading=false;
},function(error){
vm.isLoading=false;
alert('Failed to load cards');
});
}
function selectCard(card){
vm.selectedCard=card;
}
}]);
})();