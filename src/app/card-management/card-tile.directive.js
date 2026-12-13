(function(){
'use strict';
angular.module('cardManagementModule').directive('cardTile',function(){
return{
restrict:'E',
scope:{card:'=',onClick:'&'},
template:'<div class="card-tile" ng-click="onClick({cardId:card.id})"><div class="card-number">{{card.cardNumber}}</div><div class="card-type">{{card.cardType}}</div><p><strong>Holder:</strong> {{card.cardHolder}}</p><p><strong>Expires:</strong> {{card.expiryDate}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit|currency}}</p><p><strong>Available:</strong> {{card.availableCredit|currency}}</p><p><strong>Balance:</strong> {{card.currentBalance|currency}}</p><p><strong>Status:</strong> <span ng-class="{"text-success":card.status===\'active\',"text-danger":card.status!==\'active\'}">{{card.status}}</span></p></div>'
};
});
})();