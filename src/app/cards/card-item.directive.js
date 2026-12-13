(function(){'use strict';angular.module('app.cards').directive('cardItem',function(){return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-item" ng-click="selectCard()">'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-type">{{card.cardType}}</div>'+
'<span class="card-status" ng-class="{active: card.status === \'Active\', blocked: card.status === \'Blocked\'}">{{card.status}}</span>'+
'<div class="card-limit">'+
'<strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}<br>'+
'<strong>Available:</strong> ${{card.availableCredit | number:2}}<br>'+
'<strong>Outstanding:</strong> ${{card.outstandingBalance | number:2}}'+
'</div>'+
'</div>',link:function(scope,element,attrs){scope.selectCard=function(){scope.onSelect();};}};});})();