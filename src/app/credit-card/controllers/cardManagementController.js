(function(){
'use strict';
angular.module('creditCardModule').controller('CardManagementController',['$scope','$routeParams','$filter','CardManagementService','AuthService',function($scope,$routeParams,$filter,CardManagementService,AuthService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.searchText='';
vm.filterType='all';
vm.userId=AuthService.getUserId();
function loadCards(){
vm.loading=true;
CardManagementService.getAllCards(vm.userId).then(function(cards){
vm.cards=cards;
vm.loading=false;
if($routeParams.cardId){
vm.selectedCard=$filter('filter')(vm.cards,{cardId:$routeParams.cardId})[0];
loadCardDetails($routeParams.cardId);
}
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
function loadCardDetails(cardId){
CardManagementService.getCardSpendAnalysis(cardId).then(function(analysis){
if(vm.selectedCard){
vm.selectedCard.spendAnalysis=analysis;
}
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
loadCardDetails(card.cardId);
};
vm.getFilteredCards=function(){
var filtered=vm.cards;
if(vm.searchText){
filtered=$filter('filter')(filtered,vm.searchText);
}
if(vm.filterType!=='all'){
filtered=$filter('filter')(filtered,{cardType:vm.filterType});
}
return filtered;
};
AuthService.validateSession().then(function(){
loadCards();
});
}]);
})();