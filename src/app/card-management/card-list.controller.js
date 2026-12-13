(function(){
'use strict';
angular.module('creditCardApp').controller('CardListController',['$scope','$location','CardManagementService','SpendAnalysisService',CardListController]);
function CardListController($scope,$location,CardManagementService,SpendAnalysisService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.selectedCards=[];
vm.comparisonData=null;
vm.goToDetail=goToDetail;
vm.toggleCardSelection=toggleCardSelection;
vm.compareSelectedCards=compareSelectedCards;
activate();
function activate(){
loadCards();
}
function loadCards(){
CardManagementService.getUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
});
}
function goToDetail(cardId){
$location.path('/cards/'+cardId);
}
function toggleCardSelection(cardId){
var idx=vm.selectedCards.indexOf(cardId);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(cardId);
}
}
function compareSelectedCards(){
if(vm.selectedCards.length<2)return;
SpendAnalysisService.compareCards(vm.selectedCards).then(function(data){
vm.comparisonData=data;
});
}
}
})();