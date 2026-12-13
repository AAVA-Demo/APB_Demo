(function(){'use strict';angular.module('creditCardModule').directive('cardDetails',function(){return{restrict:'E',scope:{card:'='},template:'<div class="card-item">'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-type">{{card.cardType}} - {{card.cardHolderName}}</div>'+
'<div class="row" style="margin-top:15px">'+
'<div class="col-xs-6"><strong>Credit Limit:</strong><br>${{card.creditLimit|number:2}}</div>'+
'<div class="col-xs-6"><strong>Available:</strong><br>${{card.availableCredit|number:2}}</div>'+
'</div>'+
'<div class="row" style="margin-top:10px">'+
'<div class="col-xs-6"><strong>Outstanding:</strong><br>${{card.outstandingBalance|number:2}}</div>'+
'<div class="col-xs-6"><strong>Status:</strong><br><span class="card-status" ng-class="{active:card.status===\'Active\',blocked:card.status===\'Blocked\',inactive:card.status===\'Inactive\'}">{{card.status}}</span></div>'+
'</div>'+
'<div style="margin-top:10px"><small class="text-muted">Expires: {{card.expiryDate}}</small></div>'+
'</div>',link:function(scope){}};});})();