(function(){
'use strict';
angular.module('dashboardModule')
.directive('cardSummary',[function(){
return{
restrict:'E',
scope:{cards:'='},
template:'<div class="row">'+
'<div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards">'+
'<div class="panel panel-info">'+
'<div class="panel-heading"><strong>{{card.cardName}}</strong> ({{card.cardType}})</div>'+
'<div class="panel-body">'+
'<p><strong>Card Number:</strong> {{card.cardNumber}}</p>'+
'<p><strong>Credit Limit:</strong> {{card.creditLimit|currency:"₹":0}}</p>'+
'<p><strong>Available:</strong> {{card.availableCredit|currency:"₹":0}}</p>'+
'<p><strong>Outstanding:</strong> {{card.outstandingBalance|currency:"₹":0}}</p>'+
'<p><strong>This Month:</strong> {{card.currentMonthSpend|currency:"₹":0}}</p>'+
'<a href="#!/card-details/{{card.cardId}}" class="btn btn-primary btn-sm">View Details</a>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'
};
}]);
})();