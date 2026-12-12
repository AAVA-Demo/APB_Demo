(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardListItem', [cardListItem]);
  function cardListItem() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      template: '<div class="card-list-item panel" ng-class="getPanelClass()" ng-click="selectCard()">' +
                '  <div class="panel-body">' +
                '    <div class="row">' +
                '      <div class="col-xs-8">' +
                '        <h4>{{card.cardType}} <span class="label" ng-class="getStatusClass()">{{card.status}}</span></h4>' +
                '        <p class="text-muted">{{card.cardNumber}}</p>' +
                '      </div>' +
                '      <div class="col-xs-4 text-right">' +
                '        <p><strong>Limit:</strong> {{formatCurrency(card.creditLimit)}}</p>' +
                '        <p><strong>Available:</strong> {{formatCurrency(card.availableCredit)}}</p>' +
                '      </div>' +
                '    </div>' +
                '    <div class="progress" style="margin-top:10px;">' +
                '      <div class="progress-bar" ng-class="getUsageClass()" role="progressbar" style="width: {{getUsagePercent()}}%"></div>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.selectCard = function() {
          scope.onSelect({cardId: scope.card.cardId});
        };
        scope.formatCurrency = function(amount) {
          return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
        };
        scope.getUsagePercent = function() {
          if (!scope.card.creditLimit) return 0;
          return ((scope.card.outstandingAmount || 0) / scope.card.creditLimit * 100).toFixed(1);
        };
        scope.getUsageClass = function() {
          var percent = scope.getUsagePercent();
          if (percent > 80) return 'progress-bar-danger';
          if (percent > 50) return 'progress-bar-warning';
          return 'progress-bar-success';
        };
        scope.getStatusClass = function() {
          if (scope.card.status === 'active') return 'label-success';
          if (scope.card.status === 'blocked') return 'label-danger';
          return 'label-default';
        };
        scope.getPanelClass = function() {
          return scope.card.status === 'active' ? 'panel-primary' : 'panel-default';
        };
      }
    };
  }
})();