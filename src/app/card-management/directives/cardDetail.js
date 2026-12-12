(function(){
'use strict';
angular.module('cardManagement').directive('cardDetail',[function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="panel panel-primary">'+
'<div class="panel-heading"><h4>{{card.cardType}} - {{card.cardNumber}}</h4></div>'+
'<div class="panel-body">'+
'<p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>'+
'<p><strong>Status:</strong> <span class="card-status" ng-class="{\'status-active\':card.status===\'Active\',\'status-blocked\':card.status===\'Blocked\'}">{{card.status}}</span></p>'+
'<p><strong>Expiry:</strong> {{card.expiryDate}}</p>'+
'<hr>'+
'<div class="row">'+
'<div class="col-xs-4"><strong>Total Limit:</strong><br>₹{{card.totalLimit | number:2}}</div>'+
'<div class="col-xs-4"><strong>Available:</strong><br>₹{{card.availableCredit | number:2}}</div>'+
'<div class="col-xs-4"><strong>Outstanding:</strong><br>₹{{card.outstandingBalance | number:2}}</div>'+
'</div>'+
'</div>'+
'</div>'
};
}]);
})();