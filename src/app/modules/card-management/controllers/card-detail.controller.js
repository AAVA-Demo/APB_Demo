(function(){
'use strict';
angular.module('creditCard.management').controller('CardDetailController',['CardDataService','$routeParams','$scope',function(CardDataService,$routeParams,$scope){
const vm=this;
vm.card=null;
vm.analysis=null;
vm.loading=true;
const cardId=$routeParams.cardId;
CardDataService.getUserCards('user123').then(function(cards){
vm.card=cards.find(function(c){return c.cardId===cardId;});
return CardDataService.getCardSpendAnalysis(cardId);
}).then(function(analysis){
vm.analysis=analysis;
vm.loading=false;
$scope.$apply();
});
}]);
})();