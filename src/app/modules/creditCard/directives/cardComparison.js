(function(){
'use strict';
angular.module('creditCardModule').directive('cardComparison',cardComparison);
cardComparison.$inject=['CardManagementFactory'];
function cardComparison(CardManagementFactory){
return{restrict:'E',scope:{cardIds:'='},template:'<div class="card-comparison"><h4>Card Comparison</h4><div ng-if="loading">Loading comparison...</div><div ng-if="!loading&&comparison"><table class="table table-bordered"><thead><tr><th>Card</th><th>Outstanding</th><th>Utilization %</th></tr></thead><tbody><tr ng-repeat="card in comparison.cards"><td>{{card.cardNumber}}</td><td>{{card.outstandingAmount|currency:"₹":0}}</td><td>{{comparison.comparisonMetrics.utilizationRate[$index]|number:2}}%</td></tr></tbody></table></div></div>',link:function(scope,element,attrs){
scope.loading=true;
scope.comparison=null;
scope.$watch('cardIds',function(newVal){
if(newVal&&newVal.length>0){
CardManagementFactory.compareCards(newVal).then(function(data){
scope.comparison=data;
scope.loading=false;});}});}};
}
})();