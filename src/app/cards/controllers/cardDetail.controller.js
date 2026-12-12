(function(){
'use strict';
angular.module('multiCardModule').controller('CardDetailController',['$scope','$routeParams','CardDataService',function($scope,$routeParams,CardDataService){
var vm=this;
vm.card={};
vm.loading=true;
var cardId=$routeParams.cardId;
CardDataService.getCardDetails(cardId).then(function(card){
vm.card=card;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading card details:',error);
vm.loading=false;
});
}]);
})();