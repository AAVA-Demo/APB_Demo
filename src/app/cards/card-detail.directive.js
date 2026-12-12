(function(){'use strict';angular.module('ccMultiCardModule').directive('cardDetail',[function(){return{restrict:'E',scope:{card:'='},template:'<div>'+
'<div class="card-number">{{card.cardType}} {{card.cardNumber}}</div>'+
'<div class="card-details">'+
'<p><strong>Cardholder:</strong> {{card.cardholderName}}</p>'+
'<p><strong>Expiry:</strong> {{card.expiryDate}}</p>'+
'<p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p>'+
'<p><strong>Available:</strong> {{card.availableCredit | currency}}</p>'+
'<p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p>'+
'<p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p>'+
'<p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\":card.status===\"active\",\"label-danger\":card.status!==\"active\"}">{{card.status}}</span></p>'+
'</div>'+
'</div>'};}]);})();