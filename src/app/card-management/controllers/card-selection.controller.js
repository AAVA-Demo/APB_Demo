(function(){
'use strict';
angular.module('creditCard.management').controller('CardSelectionController',['$scope','$routeParams','$rootScope','CardManagementService',function($scope,$routeParams,$rootScope,CardManagementService){
var vm=this;
vm.selectedCard=null;
vm.transactions=[];
vm.loading=true;
vm.selectCard=function(cardId){
vm.loading=true;
CardManagementService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
$rootScope.selectedCard=card;
return CardManagementService.getCardTransactions(cardId);
}).then(function(transactions){
vm.transactions=transactions;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
console.error('Error selecting card:',err);
vm.loading=false;
$scope.$apply();
});
};
if($routeParams.cardId){
vm.selectCard($routeParams.cardId);
}
}]);
})();