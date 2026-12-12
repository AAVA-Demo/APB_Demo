(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardManagementController',['$scope','CardManagementService',function($scope,CardManagementService){
var vm=this;
$scope.cards=[];
$scope.loading=true;
$scope.error=null;
$scope.selectedCards=[];
$scope.comparisonData=null;
function loadCards(){
$scope.loading=true;
CardManagementService.getUserCards().then(function(cards){
$scope.cards=cards;
$scope.loading=false;
},function(error){
$scope.error='Failed to load cards';
$scope.loading=false;
});
}
loadCards();
$scope.toggleCardSelection=function(card){
card.selected=!card.selected;
};
$scope.compareSelectedCards=function(){
var selected=$scope.cards.filter(function(c){return c.selected;});
if(selected.length<2){alert('Please select at least 2 cards for comparison');return;}
$scope.comparisonData=CardManagementService.getCardWiseSpendAnalysis(selected);
};
}]);
})();