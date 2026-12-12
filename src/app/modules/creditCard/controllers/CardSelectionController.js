(function(){
'use strict';
angular.module('creditCardModule').controller('CardSelectionController',['$scope','$routeParams','$location','CardDetailsService',function($scope,$routeParams,$location,CardDetailsService){
const vm=this;
vm.selectedCard=null;
vm.isLoading=false;
vm.error=null;
vm.loadCardDetails=function(){
const cardId=$routeParams.cardId;
if(!cardId){
vm.error='Invalid card ID.';
return;
}
vm.isLoading=true;
vm.error=null;
CardDetailsService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
vm.isLoading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load card details. Please try again.';
vm.isLoading=false;
$scope.$apply();
});
};
vm.goBack=function(){
$location.path('/cards');
};
vm.init=function(){
vm.loadCardDetails();
};
vm.init();
}]);
})();