(function(){
'use strict';
angular.module('app.cardManagement').controller('CardDetailsController',['CardService','$routeParams','$scope',function(CardService,$routeParams,$scope){
const vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
const cardId=$routeParams.cardId;
CardService.getCardById(cardId).then(card=>{
vm.card=card;
vm.loading=false;
}).catch(error=>{
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
}]);
})();