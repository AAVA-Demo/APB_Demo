(function(){
'use strict';
angular.module('cardManagementModule').controller('CardListController',['CardDataService','AuthService','$scope',function(CardDataService,AuthService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardSpending=null;
vm.loading=true;
vm.error=null;
vm.searchText='';
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
AuthService.validateUser().then(function(token){
return CardDataService.fetchAllCards(token);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
console.error('Card Load Error:',error);
});
};
vm.onCardSelect=function(card){
vm.selectedCard=card;
vm.cardSpending=null;
CardDataService.fetchCardSpending(card.cardId).then(function(spending){
vm.cardSpending=spending;
},function(error){
console.error('Card Spending Error:',error);
});
};
vm.clearSelection=function(){
vm.selectedCard=null;
vm.cardSpending=null;
};
vm.loadCards();
}]);
})();