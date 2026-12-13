(function() {
  'use strict';
  angular.module('cardManagement.module')
    .directive('cardSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: `
          <div class="card-summary-tile" ng-click="onSelect({cardId: card.cardId})">
            <div class="card-header">
              <h4>{{card.cardName}}</h4>
              <span class="badge" ng-class="{'badge-success': card.status === 'Active', 'badge-danger': card.status === 'Blocked', 'badge-default': card.status === 'Inactive'}">{{card.status}}</span>
            </div>
            <div class="card-body">
              <p><strong>{{card.cardNumber}}</strong></p>
              <p>{{card.cardType}} - {{card.issuer}}</p>
              <div class="card-metrics">
                <div class="metric">
                  <span class="label">Credit Limit</span>
                  <span class="value">₹{{card.creditLimit | number:2}}</span>
                </div>
                <div class="metric">
                  <span class="label">Available</span>
                  <span class="value">₹{{card.availableCredit | number:2}}</span>
                </div>
                <div class="metric">
                  <span class="label">Outstanding</span>
                  <span class="value">₹{{card.outstandingBalance | number:2}}</span>
                </div>
              </div>
              <div class="utilization-bar">
                <div class="progress">
                  <div class="progress-bar" ng-class="{'progress-bar-success': card.utilizationPercentage < 30, 'progress-bar-warning': card.utilizationPercentage >= 30 && card.utilizationPercentage < 70, 'progress-bar-danger': card.utilizationPercentage >= 70}" ng-style="{width: card.utilizationPercentage + '%'}">{{card.utilizationPercentage}}%</div>
                </div>
              </div>
            </div>
          </div>
        `
      };
    }]);
})();