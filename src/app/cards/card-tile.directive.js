(function(){'use strict';angular.module('creditCardApp').directive('cardTile',function(){return{restrict:'A',scope:{cardData:'=',onSelect:'&',isSelected:'='},template:'<div class="card-tile" ng-class="{selected:isSelected}" ng-click="selectCard()">'+
'<div class="card-number">{{cardData.cardNumber}}</div>'+
'<span class="card-type" ng-class="cardData.cardType">{{cardData.cardType}}</span>'+
'<div style="margin-top:10px">'+
'<small><strong>Available:</strong> ₹{{cardData.availableCredit | number:0}}</small><br>'+
'<small><strong>Outstanding:</strong> ₹{{cardData.outstandingAmount | number:0}}</small>'+
'</div>'+
'</div>',link:function(scope){scope.selectCard=function(){scope.onSelect();};}};});})();