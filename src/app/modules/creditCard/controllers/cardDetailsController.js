(function(){
'use strict';
angular.module('creditCardModule').controller('CardDetailsController',['$scope','$routeParams','CardDataService','NotificationService',function($scope,$routeParams,CardDataService,NotificationService){
var vm=this;
vm.card=null;
vm.spendAnalysis=null;
vm.loading=true;
var cardId=$routeParams.cardId;
function loadCardDetails(){
CardDataService.getCardDetails(cardId).then(function(card){
vm.card=card;
return CardDataService.getCardSpendAnalysis(cardId);
}).then(function(analysis){
vm.spendAnalysis=analysis;
vm.loading=false;
},function(error){
NotificationService.showError('Failed to load card details');
vm.loading=false;
});
}
loadCardDetails();
}]);
})();