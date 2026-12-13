(function(){
'use strict';
angular.module('cardManagement').controller('CardDetailController',['$scope','CardService','CardTransactionService','$routeParams',function($scope,CardService,CardTransactionService,$routeParams){
var vm=this;
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.init=function(){
var cardId=$routeParams.cardId;
CardService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
return CardTransactionService.getCardSpendAnalysis(cardId);
}).then(function(analysis){
vm.spendAnalysis=analysis;
vm.loading=false;
});
};
vm.init();
}]);
})();