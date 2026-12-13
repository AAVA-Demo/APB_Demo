(function(){
'use strict';
angular.module('cardManagement').directive('cardComparison',function(){
return{restrict:'E',scope:{cards:'=',comparisonData:'='},template:'<div class="chart-container">'+
'<h3>Card Comparison</h3>'+
'<div ng-if="comparisonData">'+
'<p><strong>Total Spend (Selected Cards):</strong> ${{comparisonData.totalSpend | number:2}}</p>'+
'<p><strong>Average Utilization:</strong> {{comparisonData.avgUtilization | number:1}}%</p>'+
'<table class="table table-striped">'+
'<thead><tr><th>Card</th><th>Limit</th><th>Balance</th><th>Available</th><th>Monthly Spend</th><th>Utilization</th></tr></thead>'+
'<tbody>'+
'<tr ng-repeat="card in cards track by card.cardId">'+
'<td>{{card.cardNumber}}</td>'+
'<td>${{card.creditLimit | number:2}}</td>'+
'<td>${{card.currentBalance | number:2}}</td>'+
'<td>${{card.availableCredit | number:2}}</td>'+
'<td>${{card.monthlySpend | number:2}}</td>'+
'<td>{{(card.currentBalance/card.creditLimit*100) | number:1}}%</td>'+
'</tr>'+
'</tbody>'+
'</table>'+
'</div>'+
'</div>'};
});
})();