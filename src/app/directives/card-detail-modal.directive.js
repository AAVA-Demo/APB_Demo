(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetailModal',[function(){
return{
restrict:'E',
scope:{card:'=',show:'='},
template:'<div class="modal" ng-show="show" style="display:block;" ng-click="closeModal()"><div class="modal-dialog" ng-click="$event.stopPropagation()"><div class="modal-content"><div class="modal-header"><button type="button" class="close" ng-click="closeModal()">&times;</button><h4 class="modal-title">Card Details</h4></div><div class="modal-body"><div class="detail-row"><strong>Card Type:</strong> {{card.cardType}}</div><div class="detail-row"><strong>Card Number:</strong> {{card.cardNumber}}</div><div class="detail-row"><strong>Card Holder:</strong> {{card.cardHolderName}}</div><div class="detail-row"><strong>Credit Limit:</strong> {{card.creditLimit|currency:"₹"}}</div><div class="detail-row"><strong>Available Credit:</strong> {{card.availableCredit|currency:"₹"}}</div><div class="detail-row"><strong>Outstanding Balance:</strong> {{card.outstandingBalance|currency:"₹"}}</div><div class="detail-row"><strong>Expiry Date:</strong> {{card.expiryDate}}</div><div class="detail-row"><strong>Status:</strong> {{card.isActive?"Active":"Inactive"}}</div></div><div class="modal-footer"><button type="button" class="btn btn-default" ng-click="closeModal()">Close</button></div></div></div></div>',
link:function(scope){
scope.closeModal=function(){
scope.show=false;
};
}
};
}]);
})();