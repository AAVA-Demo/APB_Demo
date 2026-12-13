(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','$location','$routeParams','CardManagementService',function($scope,$location,$routeParams,CardManagementService){
const vm=this;
vm.cards=[];
vm.cardDetail=null;
vm.spendSummary=null;
vm.loading=true;
vm.error=null;
vm.viewMode='list';
if($routeParams.cardId){
vm.viewMode='detail';
const cardId=$routeParams.cardId;
CardManagementService.getCardDetails(cardId).then(card=>{
vm.cardDetail=card;
return CardManagementService.getCardSpendSummary(cardId);
}).then(spend=>{
vm.spendSummary=spend;
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Failed to load card details';
vm.loading=false;
console.error(err);
$scope.$apply();
});
}else{
CardManagementService.getAllCards().then(cards=>{
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Failed to load cards';
vm.loading=false;
console.error(err);
$scope.$apply();
});
}
vm.selectCard=function(cardId){
$location.path(`/cards/${cardId}`);
};
vm.backToList=function(){
$location.path('/cards');
};
}]);
})();