(function(){'use strict';angular.module('creditCardApp').directive('cardTile',function(){return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="panel panel-primary card-tile" ng-click="selectCard()">'+
'<div class="panel-heading">'+
'<h3 class="panel-title">{{card.cardName}}</h3>'+
'</div>'+
'<div class="panel-body">'+
'<p><strong>Card Number:</strong> {{card.cardNumber}}</p>'+
'<p><strong>Type:</strong> {{card.cardType}}</p>'+
'<p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</p>'+
'<p><strong>Available:</strong> ₹{{card.availableCredit | number:2}}</p>'+
'<p><strong>Balance:</strong> ₹{{card.currentBalance | number:2}}</p>'+
'</div>'+
'</div>',link:function(scope,element,attrs){scope.selectCard=function(){scope.onSelect();};}};});})();