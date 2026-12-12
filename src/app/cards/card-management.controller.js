(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardManagementController',['$scope','CardDataService','ProfileService','MultiCardService','CardComparisonFactory',function($scope,CardDataService,ProfileService,MultiCardService,CardComparisonFactory){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardSpend=null;
vm.loading=true;
vm.error=null;
vm.searchText='';
vm.sortBy='cardType';
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
ProfileService.getUserCards().then(function(profile){
const cardIds=profile.linkedCards||profile.cardIds||[];
if(cardIds.length>0){
return CardDataService.getCardsBulk(cardIds);
}else{
return MultiCardService.getAllCards();
}
}).then(function(cards){
vm.cards=cards.map(function(card){
card.utilizationPercentage=card.creditLimit>0?((card.outstandingAmount/card.creditLimit)*100).toFixed(2):0;
return card;
});
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
});
};
vm.viewCardDetails=function(card){
vm.selectedCard=card;
MultiCardService.getCardSpend(card.cardId).then(function(spend){
vm.cardSpend=spend;
}).catch(function(error){
console.error('Error loading card spend:',error);
});
};
vm.closeDetails=function(){
vm.selectedCard=null;
vm.cardSpend=null;
};
vm.compareCards=function(){
if(vm.cards.length>=2){
vm.comparison=CardComparisonFactory.compare(vm.cards);
}
};
vm.loadCards();
}]);
})();