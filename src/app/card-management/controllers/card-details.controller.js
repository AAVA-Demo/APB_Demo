(function(){
'use strict';
angular.module('app.cardManagement').controller('CardDetailsController',['$scope','$routeParams','CardDetailsService',function($scope,$routeParams,CardDetailsService){
const vm=this;
vm.cardId=$routeParams.cardId;
vm.card=null;
vm.spendSummary=null;
vm.loading=true;
vm.error=null;
CardDetailsService.getUserCards().then(function(cards){
vm.card=cards.find(c=>c.cardId===vm.cardId);
return CardDetailsService.getCardSpendSummary(vm.cardId);
}).then(function(summary){
vm.spendSummary=summary;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load card details.';
vm.loading=false;
$scope.$apply();
});
}]);
})();