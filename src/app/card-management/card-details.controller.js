(function(){
'use strict';
angular.module('cardManagement').controller('CardDetailsController',['$scope','$routeParams','$location','CardStateService','CardDataFactory',function($scope,$routeParams,$location,CardStateService,$factory){
var vm=this;
vm.card=null;
vm.loading=true;
vm.error=null;
vm.goBack=function(){
$location.path('/cards');
};
function loadCardDetails(){
vm.loading=true;
vm.error=null;
var card=CardStateService.getSelectedCard();
if(card&&card.cardId===$routeParams.id){
vm.card=card;
vm.loading=false;
$scope.$apply();
}else{
$factory.fetchCardById($routeParams.id).then(function(card){
vm.card=card;
CardStateService.setSelectedCard(card);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
console.error('Card details error:',error);
$scope.$apply();
});
}
}
loadCardDetails();
}]);
})();