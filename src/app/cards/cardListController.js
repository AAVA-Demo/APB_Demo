(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardListController',['$scope','CardMonitoringService',function($scope,CardMonitoringService){
var vm=this;
$scope.cards=[];
$scope.loading=true;
$scope.error=null;
$scope.selectedCard=null;
function loadCards(){
$scope.loading=true;
CardMonitoringService.getUserCards().then(function(cards){
$scope.cards=cards;
$scope.loading=false;
},function(error){
$scope.error='Failed to load cards';
$scope.loading=false;
});
}
loadCards();
$scope.selectCard=function(card){
$scope.selectedCard=card;
};
$scope.compareCards=function(){
var selected=$scope.cards.filter(function(c){return c.selected;});
if(selected.length<2){alert('Please select at least 2 cards');return;}
$scope.comparisonData=selected;
};
}]);
})();