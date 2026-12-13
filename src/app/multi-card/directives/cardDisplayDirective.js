(function(){'use strict';angular.module('multiCardModule').directive('cardDisplay',[function(){return{restrict:'E',scope:{card:'=',spending:'=',selected:'=',onSelect:'&'},template:'<div class="card-item" ng-class="{selected: selected}" ng-click="selectCard()">'+
'<div class="card-number">{{card.cardType}} {{card.cardNumber}}</div>'+
'<p><strong>{{card.cardHolderName}}</strong></p>'+
'<p>Credit Limit: ₹{{card.creditLimit | number:0}}</p>'+
'<p>Available: ₹{{card.availableCredit | number:0}}</p>'+
'<p>Outstanding: ₹{{card.outstandingBalance | number:0}}</p>'+
'<p>Status: <span class="label" ng-class="{"label-success": card.status === "Active", "label-danger": card.status !== "Active"}">{{card.status}}</span></p>'+
'<p ng-if="spending">Current Month Spend: ₹{{spending.currentMonthSpend | number:0}}</p>'+
'</div>',link:function(scope){scope.selectCard=function(){scope.onSelect({cardId:scope.card.cardId});};}};}]);})();