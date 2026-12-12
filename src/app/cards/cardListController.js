(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardListController',['$scope','cardMonitoringService','$location',function($scope,cardMonitoringService,$location){
var vm=this;
$scope.cards=[];
$scope.loading=true;
$scope.selectedCards=[];
$scope.showComparison=false;
function loadCards(){
cardMonitoringService.getUserCards().then(function(cards){
$scope.cards=cards;
$scope.loading=false;
},function(error){
$scope.error='Failed to load cards';
$scope.loading=false;
});
}
loadCards();
$scope.selectCard=function(card){
$location.path('/card-detail/'+card.cardId);
};
$scope.toggleCardSelection=function(card){
var idx=$scope.selectedCards.indexOf(card.cardId);
if(idx>-1){
$scope.selectedCards.splice(idx,1);
}else{
$scope.selectedCards.push(card.cardId);
}
};
$scope.compareCards=function(){
if($scope.selectedCards.length>=2){
$scope.showComparison=true;
$scope.comparisonData=$scope.cards.filter(function(c){
return $scope.selectedCards.indexOf(c.cardId)!==-1;
});
}
};
}]);
})();