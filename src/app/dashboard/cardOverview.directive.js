(function(){'use strict';angular.module('creditCardApp').directive('cardOverview',['$filter',function($filter){return{restrict:'E',scope:{cards:'='},template:'<div class="card-overview">'+
'<div class="card-item" ng-repeat="card in cards track by card.cardId">'+
'<div class="card-header">{{card.cardName}} ****{{card.lastFour}}</div>'+
'<div class="row">'+
'<div class="col-xs-6"><small>Credit Limit:</small><br><strong>{{card.creditLimit|currency}}</strong></div>'+
'<div class="col-xs-6"><small>Available:</small><br><strong>{{card.availableCredit|currency}}</strong></div>'+
'</div>'+
'<div class="row" style="margin-top:10px">'+
'<div class="col-xs-6"><small>Balance:</small><br><strong>{{card.currentBalance|currency}}</strong></div>'+
'<div class="col-xs-6"><small>Monthly Spend:</small><br><strong>{{card.monthlySpend|currency}}</strong></div>'+
'</div>'+
'</div>'+
'<div ng-if="cards.length===0" class="text-center"><p>No credit cards found</p></div>'+
'</div>'};}]);})();