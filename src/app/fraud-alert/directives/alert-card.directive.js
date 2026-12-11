(function(){'use strict';angular.module('fraudAlert').directive('alertCard',function(){return{restrict:'E',scope:{alert:'=',onView:'&'},template:'<div class="alert-card" ng-class="alert.severity.toLowerCase()">'+
'<div class="row">'+
'<div class="col-md-8">'+
'<h4>{{alert.merchantName}}</h4>'+
'<p class="transaction-detail"><strong>Amount:</strong> {{alert.currency}} {{alert.amount | number:2}}</p>'+
'<p class="transaction-detail"><strong>Date:</strong> {{alert.timestamp | date:"medium"}}</p>'+
'<p class="transaction-detail"><strong>Location:</strong> {{alert.location}}</p>'+
'<p class="transaction-detail"><strong>Card:</strong> <span class="masked-card">{{alert.maskedCardId}}</span></p>'+
'</div>'+
'<div class="col-md-4 text-right">'+
'<span class="label" ng-class="{\"label-danger\":alert.severity===\"High\",\"label-warning\":alert.severity===\"Medium\",\"label-info\":alert.severity===\"Low\"}">{{alert.severity}}</span>'+
'<p style="margin-top:10px"><strong>Status:</strong> {{alert.status}}</p>'+
'<button class="btn btn-primary btn-sm" ng-click="onView({alertId:alert.alertId})">View Details</button>'+
'</div>'+
'</div>'+
'<div class="alert alert-warning" style="margin-top:10px;margin-bottom:0">'+
'<strong>Risk Alert:</strong> {{alert.riskMessage}}'+
'</div>'+
'</div>',link:function(scope,element,attrs){}}};});})();