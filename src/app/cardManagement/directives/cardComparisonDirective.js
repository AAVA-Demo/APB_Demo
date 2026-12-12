(function(){
'use strict';
angular.module('cardManagementModule').directive('cardComparison',function(){
return{
restrict:'E',
scope:{
cards:'='
},
template:'<div class="comparison-panel" ng-if="cards.length>0">'+
'<h4>Card Comparison ({{cards.length}} selected)</h4>'+
'<div class="row">'+
'<div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards">'+
'<div class="panel panel-default">'+
'<div class="panel-heading"><strong>{{card.cardType}}</strong> {{card.cardNumber}}</div>'+
'<div class="panel-body">'+
'<p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number}}</p>'+
'<p><strong>Available Credit:</strong> ₹{{card.availableCredit | number}}</p>'+
'<p><strong>Current Balance:</strong> ₹{{card.currentBalance | number}}</p>'+
'<p><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number}}</p>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'
};
});
})();