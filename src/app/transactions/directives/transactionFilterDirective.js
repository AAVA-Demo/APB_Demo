(function() {
  'use strict';
  angular.module('transactionModule')
    .directive('transactionFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          filter: '=',
          cards: '=',
          onApply: '&',
          onClear: '&'
        },
        template: '<div class="filter-panel"><h4>Filter Transactions</h4><div class="row"><div class="col-xs-12 col-sm-6 col-md-3"><label>Card</label><select class="form-control" ng-model="filter.cardId"><option value="">All Cards</option><option ng-repeat="card in cards" value="{{card.cardId}}">{{card.cardType}} {{card.cardNumber}}</option></select></div><div class="col-xs-12 col-sm-6 col-md-3"><label>Start Date</label><input type="date" class="form-control" ng-model="filter.startDate"></div><div class="col-xs-12 col-sm-6 col-md-3"><label>End Date</label><input type="date" class="form-control" ng-model="filter.endDate"></div><div class="col-xs-12 col-sm-6 col-md-3"><label>Merchant</label><input type="text" class="form-control" ng-model="filter.merchantName" placeholder="Search merchant"></div></div><div class="row" style="margin-top:10px;"><div class="col-xs-12"><button class="btn btn-primary" ng-click="onApply()">Apply Filter</button> <button class="btn btn-default" ng-click="onClear()">Clear</button></div></div></div>'
      };
    }]);
})();