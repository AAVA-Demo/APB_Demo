(function(){
'use strict';
angular.module('creditCard.management').controller('CardDetailController',['$scope','$routeParams','CardManagementService','CardStateService',function($scope,$routeParams,CardManagementService,CardStateService){
const vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
const cardId=$routeParams.cardId;
let selectedCard=CardStateService.getSelectedCard();
if(selectedCard&&selectedCard.cardId===cardId){
vm.card=selectedCard;
vm.loading=false;
}else{
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Card not found';
vm.loading=false;
$scope.$apply();
});
}
}]);
})();