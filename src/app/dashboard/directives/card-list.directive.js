(function(){'use strict';angular.module('dashboardModule').directive('cardList',cardList);function cardList(){return{restrict:'E',scope:{cards:'='},template:'<div>'+
'<h3>Your Credit Cards ({{cards.length}})</h3>'+
'<div class="row">'+
'<div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId">'+
'<div class="card-item">'+
'<div><strong>{{card.cardType}}</strong></div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div style="margin-top:10px">'+
'<small>Limit: ₹{{card.totalCreditLimit.toLocaleString()}}</small><br>'+
'<small>Available: ₹{{card.availableCredit.toLocaleString()}}</small>'+
'</div>'+
'<div class="progress" style="margin-top:10px">'+
'<div class="progress-bar" role="progressbar" ng-style="{width:((card.usedCredit||card.currentBalance)/(card.totalCreditLimit||card.totalLimit)*100)+\'%\'}">'+
'{{((card.usedCredit||card.currentBalance)/(card.totalCreditLimit||card.totalLimit)*100).toFixed(0)}}% Used'+
'</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'};}}());