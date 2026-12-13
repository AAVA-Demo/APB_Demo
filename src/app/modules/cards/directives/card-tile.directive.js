(function(){'use strict';angular.module('creditCardApp').directive('cardTile',function(){return{restrict:'E',scope:{card:'=',onClick:'&'},template:'<div class="card-tile" ng-click="onClick({cardId:card.cardId})">'+
'<h4>{{card.cardType}}</h4>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-metrics">'+
'<div class="metric">'+
'<div class="metric-value">{{card.creditLimit | currency}}</div>'+
'<div class="metric-label">Limit</div>'+
'</div>'+
'<div class="metric">'+
'<div class="metric-value">{{card.outstandingAmount | currency}}</div>'+
'<div class="metric-label">Outstanding</div>'+
'</div>'+
'<div class="metric">'+
'<div class="metric-value">{{card.availableCredit | currency}}</div>'+
'<div class="metric-label">Available</div>'+
'</div>'+
'</div>'+
'</div>'};});})();