(function(){
'use strict';
angular.module('cardManagementModule')
.directive('cardComparison',['CardService',function(CardService){
return{
restrict:'E',
scope:{cardIds:'='},
template:'<div class="row">'+
'<div class="col-xs-12"><h3>Card Comparison</h3></div>'+
'<div class="col-xs-12 col-md-6" ng-repeat="card in compData.cards">'+
'<div class="panel panel-default">'+
'<div class="panel-heading"><strong>{{card.cardName}}</strong></div>'+
'<div class="panel-body">'+
'<p><strong>Utilization:</strong> {{compData.comparisonMetrics.utilizationRate[$index]}}%</p>'+
'<p><strong>Avg Monthly Spend:</strong> {{compData.comparisonMetrics.avgMonthlySpend[$index]|currency:"₹":0}}</p>'+
'<p><strong>Total (12 months):</strong> {{compData.comparisonMetrics.totalSpendLast12Months[$index]|currency:"₹":0}}</p>'+
'</div>'+
'</div>'+
'</div>'+
'</div>',
link:function(scope,element,attrs){
if(scope.cardIds && scope.cardIds.length>0){
CardService.compareCards(scope.cardIds).then(function(data){
scope.compData=data;
});
}
}
};
}]);
})();