(function(){
'use strict';
angular.module('cardManagement').controller('cardManagementController',['$scope','cardDataService','spendAnalysisService',function($scope,cardDataService,spendAnalysisService){
const vm=this;
$scope.cards=[];
$scope.selectedCard=null;
$scope.cardSpendData=null;
$scope.loading=true;
$scope.error=null;
const userId='user123';
function loadCards(){
$scope.loading=true;
cardDataService.fetchAllCards(userId).then(function(cards){
$scope.cards=cards;
if(cards.length>0){
$scope.selectCard(cards[0]);
}
$scope.loading=false;
$scope.error=null;
},function(error){
$scope.error='Failed to load credit cards. Please try again.';
$scope.loading=false;
});
}
$scope.selectCard=function(card){
$scope.selectedCard=card;
$scope.cardSpendData=null;
spendAnalysisService.getCardSpendAnalysis(card.cardId).then(function(spendData){
$scope.cardSpendData=spendData;
},function(error){
console.error('Failed to load spend analysis',error);
});
};
loadCards();
}]);
})();