(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','CardService','AuthService','$location',function($scope,CardService,AuthService,$location){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.searchTerm='';
vm.init=function(){
if(!AuthService.validateSession()){
alert('Session expired. Please login.');
return;
}
var userId=AuthService.getUserId();
CardService.getUserCards(userId).then(function(cards){
vm.cards=cards.map(function(card){
return{
cardId:card.cardId,
maskedNumber:card.cardNumber,
cardType:card.cardType,
availableCredit:card.availableCredit,
outstandingBalance:card.outstandingAmount,
isSelected:false
};
});
vm.loading=false;
});
};
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
vm.init();
}]);
})();