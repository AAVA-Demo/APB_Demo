(function(){
'use strict';
angular.module('creditCardApp').component('cardSummary',{
bindings:{card:'<'},
template:'<div class="panel panel-primary">'+
'<div class="panel-heading"><h4>{{$ctrl.card.cardType}} - {{$ctrl.card.cardNumber | cardNumberMask}}</h4></div>'+
'<div class="panel-body">'+
'<p><strong>Cardholder:</strong> {{$ctrl.card.cardHolderName}}</p>'+
'<p><strong>Credit Limit:</strong> ${{$ctrl.card.creditLimit | number:2}}</p>'+
'<p><strong>Available Credit:</strong> ${{$ctrl.card.availableCredit | number:2}}</p>'+
'<p><strong>Outstanding:</strong> ${{$ctrl.card.outstandingAmount | number:2}}</p>'+
'<p><strong>Expiry:</strong> {{$ctrl.card.expiryDate}}</p>'+
'<p><strong>Status:</strong> <span class="label label-success" ng-if="$ctrl.card.status==\'active\'">Active</span><span class="label label-danger" ng-if="$ctrl.card.status!=\'active\'">{{$ctrl.card.status}}</span></p>'+
'</div>'+
'</div>'
});
})();