(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardItem', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&',
        onViewAnalysis: '&'
      },
      template: '<div class="card-item">' +
        '<div class="row">' +
        '<div class="col-xs-8">' +
        '<h4 style="margin-top:0;">{{card.bankName}}</h4>' +
        '<p class="card-number">{{card.cardNumber}}</p>' +
        '<p><span class="label label-info">{{card.cardType}}</span></p>' +
        '</div>' +
        '<div class="col-xs-4 text-right">' +
        '<button class="btn btn-xs btn-default" ng-click="selectCard()">Select</button>' +
        '<button class="btn btn-xs btn-primary" ng-click="viewAnalysis()" style="margin-top:5px;">Analyze</button>' +
        '</div>' +
        '</div>' +
        '<hr style="margin:10px 0;">' +
        '<div class="row">' +
        '<div class="col-xs-6 col-sm-3">' +
        '<small class="text-muted">Monthly Spend</small>' +
        '<p><strong>₹{{card.currentMonthSpend | number:2}}</strong></p>' +
        '</div>' +
        '<div class="col-xs-6 col-sm-3">' +
        '<small class="text-muted">Total Limit</small>' +
        '<p><strong>₹{{card.totalLimit | number:2}}</strong></p>' +
        '</div>' +
        '<div class="col-xs-6 col-sm-3">' +
        '<small class="text-muted">Available</small>' +
        '<p><strong>₹{{card.availableCredit | number:2}}</strong></p>' +
        '</div>' +
        '<div class="col-xs-6 col-sm-3">' +
        '<small class="text-muted">Outstanding</small>' +
        '<p><strong>₹{{card.outstandingAmount | number:2}}</strong></p>' +
        '</div>' +
        '</div>' +
        '</div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function() {
          scope.onSelect();
        };
        scope.viewAnalysis = function() {
          scope.onViewAnalysis();
        };
      }
    };
  }]);
})();