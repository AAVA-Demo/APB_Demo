(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$q','CardDataService','CardTransactionFactory','AuthService',function($scope,$q,CardDataService,CardTransactionFactory,AuthService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.userId='user123';
vm.selectedCard=null;
vm.init=function(){
vm.loadCards();
};
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
AuthService.validateUser().then(function(){
return CardDataService.getAllCards(vm.userId);
}).then(function(cards){
vm.cards=cards;
var spendingPromises=cards.map(function(card){
return CardTransactionFactory.query({cardId:card.cardId}).$promise.then(function(spendData){
card.spendAnalysis=spendData;
return card;
},function(error){
card.spendAnalysis={monthlySpend:0,utilizationPercentage:0,transactionCount:0};
return card;
});
});
return $q.all(spendingPromises);
}).then(function(cardsWithSpend){
vm.cards=cardsWithSpend;
vm.loading=false;
},function(error){
vm.error='Failed to load card data';
vm.loading=false;
});
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.compareCards=function(){
var comparison=vm.cards.map(function(card){
return{
cardId:card.cardId,
cardType:card.cardType,
monthlySpend:card.spendAnalysis?card.spendAnalysis.monthlySpend:0,
utilization:card.spendAnalysis?card.spendAnalysis.utilizationPercentage:0
};
});
return comparison;
};
vm.init();
}]);
})();