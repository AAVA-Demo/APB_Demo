angular.module('creditCard.management').directive('cardDetailWidget',function(){return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-widget" ng-click="selectCard()" ng-class="{selected:isSelected}">'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-type">{{card.cardType}}</div>'+
'<div class="card-metrics">'+
'<div class="card-metric">'+
'<span class="card-metric-label">Credit Limit</span>'+
'<span class="card-metric-value">${{card.creditLimit | number:0}}</span>'+
'</div>'+
'<div class="card-metric">'+
'<span class="card-metric-label">Available</span>'+
'<span class="card-metric-value">${{card.availableCredit | number:0}}</span>'+
'</div>'+
'<div class="card-metric">'+
'<span class="card-metric-label">Outstanding</span>'+
'<span class="card-metric-value">${{card.outstandingBalance | number:0}}</span>'+
'</div>'+
'</div>'+
'</div>',link:function(scope,element,attrs){scope.isSelected=false;scope.selectCard=function(){scope.isSelected=!scope.isSelected;scope.onSelect({card:scope.card});};}};});