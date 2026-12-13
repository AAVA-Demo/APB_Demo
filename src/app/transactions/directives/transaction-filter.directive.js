(function(){
'use strict';
angular.module('creditCardApp.transactions').directive('transactionFilter',[function(){
return{
restrict:'E',scope:{filterCriteria:'=',cards:'=',onApply:'&'},template:'<div class="filter-panel"><h4>Filter Transactions</h4><div class="row"><div class="col-md-3"><label>Card</label><select class="form-control" ng-model="filterCriteria.cardId"><option value="">All Cards</option><option ng-repeat="card in cards" value="{{card.cardId}}">{{card.bankName}} {{card.cardNumber}}</option></select></div><div class="col-md-3"><label>Start Date</label><input type="date" class="form-control" ng-model="filterCriteria.startDate"></div><div class="col-md-3"><label>End Date</label><input type="date" class="form-control" ng-model="filterCriteria.endDate"></div><div class="col-md-3"><label>&nbsp;</label><br><button class="btn btn-primary" ng-click="onApply()">Apply Filter</button></div></div></div>'
};
}]);
})();