(function(){
'use strict';
angular.module('cardManagementModule').controller('CardDetailController',['CardService','CardMetricsService','$routeParams','$scope',function(CardService,CardMetricsService,$routeParams,$scope){
var vm=this;
vm.cardId=$routeParams.cardId;
vm.card=null;
vm.spending=null;
vm.metrics=null;
vm.loading=true;
vm.error=null;
function loadCardDetails(){
vm.loading=true;
CardService.getCardDetails(vm.cardId).then(function(card){
vm.card=card;
return CardService.getCardSpending(vm.cardId);
}).then(function(spending){
vm.spending=spending;
vm.metrics=CardMetricsService.calculateMetrics(vm.card,vm.spending);
vm.loading=false;
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
}
loadCardDetails();
}]);
})();