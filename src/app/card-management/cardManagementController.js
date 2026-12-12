(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardManagementController',['$scope','cardManagementService','$location',function($scope,cardManagementService,$location){
var vm=this;
$scope.cards=[];
$scope.loading=true;
$scope.spendAnalysis=[];
$scope.showAnalysis=false;
function loadCards(){
cardManagementService.getUserCards().then(function(cards){
$scope.cards=cards;
$scope.loading=false;
},function(error){
$scope.error='Failed to load cards';
$scope.loading=false;
});
}
loadCards();
$scope.viewCardDetails=function(card){
$location.path('/card-detail/'+card.cardId);
};
$scope.loadSpendAnalysis=function(){
cardManagementService.getCardWiseSpendAnalysis().then(function(analysis){
$scope.spendAnalysis=analysis;
$scope.showAnalysis=true;
});
};
}]);
})();