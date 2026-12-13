(function(){'use strict';angular.module('app.cardManagement').directive('cardComparison',['$filter','TransactionHistoryService',function($filter,TransactionHistoryService){return{restrict:'E',scope:{cards:'<'},template:'<div class="card-comparison" ng-if="cards.length>0">'+
'<h3>Card Comparison</h3>'+
'<div class="row">'+
'<div class="col-md-4" ng-repeat="card in cards">'+
'<div class="panel panel-info">'+
'<div class="panel-heading">'+
'<h4>{{card.cardType}} ****{{card.cardNumber.slice(-4)}}</h4>'+
'</div>'+
'<div class="panel-body">'+
'<p><strong>Credit Limit:</strong> {{card.creditLimit | currencyFormat}}</p>'+
'<p><strong>Available:</strong> {{card.availableCredit | currencyFormat}}</p>'+
'<p><strong>Outstanding:</strong> {{card.outstandingAmount | currencyFormat}}</p>'+
'<p><strong>Monthly Spend:</strong> {{card.spendData.monthlySpend | currencyFormat}}</p>'+
'<canvas id="trendChart{{card.cardId}}" width="300" height="200"></canvas>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>',link:function(scope,element){scope.$watchCollection('cards',function(newCards){if(newCards&&newCards.length>0){newCards.forEach(function(card){if(card.spendData&&card.spendData.monthlyTrend){renderTrendChart(card);}});}});function renderTrendChart(card){const ctx=document.getElementById('trendChart'+card.cardId);if(!ctx)return;const labels=card.spendData.monthlyTrend.map(function(t){return t.month;});const data=card.spendData.monthlyTrend.map(function(t){return t.spend;});new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false}});}};};}]);})();