(function(){
'use strict';
angular.module('multiCard.module')
.controller('multiCardController',['$scope','multiCardService','authService',function($scope,multiCardService,authService){
const userId=authService.getUserId();
$scope.cards=[];
$scope.selectedCard=null;
$scope.spendAnalysis=null;
$scope.loading=false;
$scope.switchCard=function(cardId){
const startTime=Date.now();
$scope.loading=true;
multiCardService.switchCard(cardId,userId).then(function(card){
$scope.selectedCard=card;
return multiCardService.getCardSpendAnalysis(cardId);
}).then(function(analysis){
$scope.spendAnalysis=analysis;
const elapsed=Date.now()-startTime;
console.log('Card switch completed in '+elapsed+'ms');
$scope.loading=false;
});
};
const init=function(){
$scope.loading=true;
multiCardService.getAllCards(userId).then(function(cards){
$scope.cards=cards;
if(cards.length>0){
$scope.switchCard(cards[0].cardId);
}else{
$scope.loading=false;
}
});
};
init();
}]);
})();