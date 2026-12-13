(function(){
'use strict';
angular.module('creditCardApp').component('cardListItem',{
bindings:{card:'<',onSelect:'&'},
template:'<div class="panel panel-info card-item" ng-click="$ctrl.onSelect()">'+
'<div class="panel-heading"><strong>{{$ctrl.card.cardType}}</strong></div>'+
'<div class="panel-body">'+
'<p><strong>{{$ctrl.card.cardNumber | cardNumberMask}}</strong></p>'+
'<p>Limit: ${{$ctrl.card.creditLimit | number:2}}</p>'+
'<p>Available: ${{$ctrl.card.availableCredit | number:2}}</p>'+
'<p>Outstanding: ${{$ctrl.card.outstandingAmount | number:2}}</p>'+
'</div>'+
'</div>'
});
})();