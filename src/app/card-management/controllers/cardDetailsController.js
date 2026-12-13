(function(){
'use strict';
angular.module('creditCardApp').controller('cardDetailsController',['cardManagementService','cardComparisonService','$scope','$stateParams',function(cardManagementService,cardComparisonService,$scope,$stateParams){
const vm=this;
vm.card=null;
vm.comparisonData=null;
vm.loading=true;
vm.error=null;
function loadCardDetails(){
vm.loading=true;
const cardId=$stateParams.cardId;
cardManagementService.getCardDetails(cardId).then(function(card){
vm.card=card;
return cardManagementService.getUserCards();
}).then(function(allCards){
vm.comparisonData=cardComparisonService.compareCards(allCards,vm.card.cardId);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
}
loadCardDetails();
}]);
})();