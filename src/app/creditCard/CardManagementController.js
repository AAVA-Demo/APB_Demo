(function(){
'use strict';
angular.module('creditCardModule').controller('CardManagementController',['CardDataService','AuthService','$scope','$routeParams','$location',function(CardDataService,AuthService,$scope,$routeParams,$location){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function init(){
const user=AuthService.getCurrentUser();
if($routeParams.cardId){
loadCardDetail($routeParams.cardId);
}else{
loadAllCards(user.userId);
}
}
function loadAllCards(userId){
vm.loading=true;
CardDataService.getAllCards(userId)
.then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
function loadCardDetail(cardId){
vm.loading=true;
CardDataService.getCardById(cardId)
.then(function(card){
vm.selectedCard=card;
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
}
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
vm.goBack=function(){
$location.path('/cards');
};
init();
}]);
})();