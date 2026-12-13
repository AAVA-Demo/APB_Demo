(function(){'use strict';angular.module('cardManagement.module').directive('cardListItem',function(){return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-item" ng-click="selectCard()">'+
'<div class="card-number">**** **** **** {{card.cardNumber}}</div>'+
'<div class="card-type">{{card.cardType}}</div>'+
'<div class="card-metrics">'+
'<div class="metric">'+
'<div class="metric-label">Credit Limit</div>'+
'<div class="metric-value">{{card.creditLimit | currency:"$":0}}</div>'+
'</div>'+
'<div class="metric">'+
'<div class="metric-label">Balance</div>'+
'<div class="metric-value">{{card.currentBalance | currency:"$":0}}</div>'+
'</div>'+
'<div class="metric">'+
'<div class="metric-label">Available</div>'+
'<div class="metric-value">{{card.availableCredit | currency:"$":0}}</div>'+
'</div>'+
'</div>'+
'</div>',link:function(scope){scope.selectCard=function(){scope.onSelectcardId:scope.card.cardId});};}};});})();