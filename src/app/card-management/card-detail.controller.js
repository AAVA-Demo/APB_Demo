(function(){
'use strict';
angular.module('cardManagementModule').controller('CardDetailController',['CardManagementService','$scope','$routeParams','$location',function(CardManagementService,$scope,$routeParams,$location){
var vm=this;
vm.card=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
var cardId=$routeParams.cardId;
if(!cardId){
$location.path('/cards');
return;
}
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
return CardManagementService.getCardSpendAnalysis(cardId);
}).then(function(analysis){
vm.spendAnalysis=analysis;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Card not found';
vm.loading=false;
$scope.$apply();
});
vm.goBack=function(){
$location.path('/cards');
};
}]);
})();