(function(){'use strict';angular.module('creditCardApp').component('cardDetails',{bindings:{card:'<',analysis:'<'},template:'<div class="card-details" ng-if="$ctrl.card">'+
'<div class="kpi-card">'+
'<h4>{{$ctrl.card.cardName}}</h4>'+
'<div class="row">'+
'<div class="col-md-4"><strong>Type:</strong> {{$ctrl.card.cardType}}</div>'+
'<div class="col-md-4"><strong>Issuer:</strong> {{$ctrl.card.issuer}}</div>'+
'<div class="col-md-4"><strong>Last Four:</strong> {{$ctrl.card.lastFour}}</div>'+
'</div>'+
'<div class="row" style="margin-top:15px">'+
'<div class="col-md-3"><small>Credit Limit</small><br><strong>{{$ctrl.card.creditLimit|currency}}</strong></div>'+
'<div class="col-md-3"><small>Available</small><br><strong>{{$ctrl.card.availableCredit|currency}}</strong></div>'+
'<div class="col-md-3"><small>Balance</small><br><strong>{{$ctrl.card.outstandingBalance|currency}}</strong></div>'+
'<div class="col-md-3"><small>Utilization</small><br><strong>{{$ctrl.analysis.utilizationPercentage|number:1}}%</strong></div>'+
'</div>'+
'</div>'+
'<div class="chart-container" ng-if="$ctrl.analysis">'+
'<h5>Monthly Spending: {{$ctrl.analysis.monthlySpend|currency}}</h5>'+
'<div ng-repeat="cat in $ctrl.analysis.categoryBreakdown">'+
'<span class="category-badge" style="background:#3498db;color:#fff">{{cat.category}}</span>'+
'<span>{{cat.amount|currency}}</span>'+
'</div>'+
'</div>'+
'</div>'});})();