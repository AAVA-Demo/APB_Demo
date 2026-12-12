(function(){
'use strict';
angular.module('cardManagement.module')
.controller('cardManagementController',['$scope','cardManagementService','authService',function($scope,cardManagementService,authService){
const userId=authService.getUserId();
$scope.cards=[];
$scope.selectedCard=null;
$scope.spendAnalysis=null;
$scope.loading=false;
$scope.selectCard=function(card){
$scope.selectedCard=card;
$scope.loading=true;
cardManagementService.getCardSpendAnalysis(card.cardId).then(function(data){
$scope.spendAnalysis=data;
$scope.loading=false;
});
};
const init=function(){
$scope.loading=true;
cardManagementService.getAllCards(userId).then(function(cards){
$scope.cards=cards;
if(cards.length>0){
$scope.selectCard(cards[0]);
}else{
$scope.loading=false;
}
});
};
init();
}]);
})();