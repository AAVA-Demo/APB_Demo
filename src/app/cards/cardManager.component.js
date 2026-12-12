(function(){'use strict';angular.module('creditCardApp').component('cardManager',{bindings:{cards:'<',onSelect:'&'},template:'<div class="card-manager">'+
'<div class="card-item" ng-repeat="card in $ctrl.cards track by card.cardId" ng-click="$ctrl.selectCard(card.cardId)">'+
'<div class="card-header">{{card.cardType}} - {{card.issuer}}</div>'+
'<div><strong>****{{card.lastFour}}</strong></div>'+
'<div class="row" style="margin-top:10px">'+
'<div class="col-xs-6"><small>Limit:</small> {{card.creditLimit|currency}}</div>'+
'<div class="col-xs-6"><small>Balance:</small> {{card.outstandingBalance|currency}}</div>'+
'</div>'+
'</div>'+
'<div ng-if="$ctrl.cards.length===0" class="text-center"><p>No cards available</p></div>'+
'</div>',controller:function(){this.selectCard=function(cardId){this.onSelect({cardId:cardId});};}});})();