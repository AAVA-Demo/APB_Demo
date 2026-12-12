(function(){'use strict';angular.module('cardManagementModule').directive('cardDetails',cardDetails);function cardDetails(){return{restrict:'E',scope:{card:'=',spend:'='},template:'<div ng-if="card" class="kpi-card">'+
'<h2>{{card.cardType}} - {{card.cardNumber}}</h2>'+
'<div class="row" style="margin-top:20px">'+
'<div class="col-xs-6 col-sm-3"><strong>Total Limit:</strong><br>₹{{(card.totalLimit||card.totalCreditLimit).toLocaleString()}}</div>'+
'<div class="col-xs-6 col-sm-3"><strong>Used Credit:</strong><br>₹{{(card.usedCredit||card.currentBalance).toLocaleString()}}</div>'+
'<div class="col-xs-6 col-sm-3"><strong>Available:</strong><br>₹{{card.availableCredit.toLocaleString()}}</div>'+
'<div class="col-xs-6 col-sm-3"><strong>Outstanding:</strong><br>₹{{(card.outstandingAmount||card.currentBalance).toLocaleString()}}</div>'+
'</div>'+
'<div class="progress" style="margin-top:20px;height:30px">'+
'<div class="progress-bar progress-bar-info" role="progressbar" ng-style="{width:((card.usedCredit||card.currentBalance)/(card.totalLimit||card.totalCreditLimit)*100)+\'%\'}">'+
'{{((card.usedCredit||card.currentBalance)/(card.totalLimit||card.totalCreditLimit)*100).toFixed(1)}}% Utilized'+
'</div>'+
'</div>'+
'<div ng-if="spend" style="margin-top:30px">'+
'<h3>Spending Analysis</h3>'+
'<p><strong>Monthly Spend:</strong> ₹{{spend.monthlySpend.toLocaleString()}}</p>'+
'<p><strong>Transaction Count:</strong> {{spend.transactionCount}}</p>'+
'<p><strong>Avg Transaction:</strong> ₹{{spend.averageTransactionAmount.toFixed(2)}}</p>'+
'<h4>Category Breakdown:</h4>'+
'<div ng-repeat="cat in spend.categoryBreakdown" style="margin-bottom:10px">'+
'<strong>{{cat.category}}:</strong> ₹{{cat.amount.toLocaleString()}}'+
'<div class="progress" style="height:20px;margin-top:5px">'+
'<div class="progress-bar progress-bar-success" ng-style="{width:(cat.amount/spend.monthlySpend*100)+\'%\'}"></div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'};}}());