(function(){'use strict';angular.module('ccMultiCardManagement').component('cardSummary',{bindings:{card:'<',onSelect:'&'},template:'<div class="panel panel-default">'+
'<div class="panel-heading">'+
'<h4>{{$ctrl.card.cardType}} - {{$ctrl.card.cardNumber.slice(-4)}}</h4>'+
'</div>'+
'<div class="panel-body">'+
'<p><strong>Credit Limit:</strong> {{$ctrl.card.creditLimit | currency}}</p>'+
'<p><strong>Available:</strong> {{$ctrl.card.availableCredit | currency}}</p>'+
'<p><strong>Balance:</strong> {{$ctrl.card.currentBalance | currency}}</p>'+
'<button class="btn btn-primary" ng-click="$ctrl.onSelect({cardId:$ctrl.card.cardId})">View Details</button>'+
'</div>'+
'</div>',controller:function(){}});})();