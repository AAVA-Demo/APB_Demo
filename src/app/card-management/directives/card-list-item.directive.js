(function(){'use strict';angular.module('cardManagementModule').directive('cardListItem',function(){return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-item panel panel-default" ng-click="selectCard()">'+
'<div class="panel-body">'+
'<h4>{{card.cardType}} - {{card.cardNumber}}</h4>'+
'<p><strong>Issuer:</strong> {{card.issuer}}</p>'+
'<p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\":card.status===\"Active\",\"label-danger\":card.status===\"Blocked\",\"label-warning\":card.status===\"Expired\"}">{{card.status}}</span></p>'+
'<p><strong>Limit:</strong> {{card.totalLimit | currency}}</p>'+
'<p><strong>Available:</strong> {{card.availableCredit | currency}}</p>'+
'<div ng-if="card.spendAnalysis.currentMonthSpend">'+
'<p><strong>Current Month Spend:</strong> {{card.spendAnalysis.currentMonthSpend | currency}}</p>'+
'<p><strong>Top Category:</strong> {{card.spendAnalysis.topCategory}}</p>'+
'</div>'+
'</div>'+
'</div>',link:function(scope,element,attrs){scope.selectCard=function(){scope.onSelect({cardId:scope.card.cardId});};}}};});})();