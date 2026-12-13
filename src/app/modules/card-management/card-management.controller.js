(function(){
'use strict';
angular.module('cardManagementModule').controller('CardManagementController',['$scope','$routeParams','$location','CardManagementDataService','CardDetailsService',function($scope,$routeParams,$location,CardManagementDataService,CardDetailsService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.selectCard=selectCard;
init();
function init(){
if($routeParams.cardId){
loadCardDetail($routeParams.cardId);
}else{
loadAllCards();
}
}
function loadAllCards(){
vm.loading=true;
vm.error=null;
CardManagementDataService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
}
function loadCardDetail(cardId){
vm.loading=true;
vm.error=null;
CardDetailsService.getCardDetail(cardId).then(function(card){
vm.selectedCard=card;
vm.loading=false;
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
}
function selectCard(cardId){
$location.path('/cards/'+cardId);
}
}]);
})();