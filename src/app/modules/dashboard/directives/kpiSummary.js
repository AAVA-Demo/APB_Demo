(function(){'use strict';angular.module('app.dashboard').directive('kpiSummary',['$animate',function($animate){return{restrict:'E',scope:{kpiData:'<'},template:'<div class="kpi-summary" ng-if="kpiData">'+
'<div class="row">'+
'<div class="col-xs-12 col-sm-6 col-md-3">'+
'<kpi-card label="Monthly Spend" value="kpiData.monthlySpend" icon="glyphicon-credit-card" color-class="bg-primary"></kpi-card>'+
'</div>'+
'<div class="col-xs-12 col-sm-6 col-md-3">'+
'<kpi-card label="Total Credit Limit" value="kpiData.totalCreditLimit" icon="glyphicon-stats" color-class="bg-success"></kpi-card>'+
'</div>'+
'<div class="col-xs-12 col-sm-6 col-md-3">'+
'<kpi-card label="Available Credit" value="kpiData.availableCredit" icon="glyphicon-ok-circle" color-class="bg-info"></kpi-card>'+
'</div>'+
'<div class="col-xs-12 col-sm-6 col-md-3">'+
'<kpi-card label="Outstanding Amount" value="kpiData.outstandingAmount" icon="glyphicon-exclamation-sign" color-class="bg-warning"></kpi-card>'+
'</div>'+
'</div>'+
'<div class="row">'+
'<div class="col-xs-12">'+
'<p class="text-muted text-right"><small>Last updated: {{kpiData.lastUpdated | date:"short"}}</small></p>'+
'</div>'+
'</div>'+
'</div>'};}]);})();