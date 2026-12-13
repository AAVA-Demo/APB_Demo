(function(){
'use strict';
angular.module('creditCardApp').controller('CardDetailController',['$scope','$routeParams','CardManagementService','SpendAnalysisService',CardDetailController]);
function CardDetailController($scope,$routeParams,CardManagementService,SpendAnalysisService){
var vm=this;
vm.card=null;
vm.spendData=null;
vm.loading=true;
activate();
function activate(){
var cardId=$routeParams.cardId;
loadCard(cardId);
loadSpendData(cardId);
}
function loadCard(cardId){
CardManagementService.getCardById(cardId).then(function(card){
vm.card=card;
vm.loading=false;
});
}
function loadSpendData(cardId){
SpendAnalysisService.getCardSpend(cardId).then(function(data){
vm.spendData=data;
});
}
}
})();