(function() {
  'use strict';
  angular.module('creditCard.management').component('cardDetails', {
    bindings: {
      card: '<',
      onBack: '&'
    },
    template: '<div class="card-details" ng-if="$ctrl.card">' +
              '<button class="btn btn-default" ng-click="$ctrl.onBack()">← Back to Cards</button>' +
              '<h3>{{$ctrl.card.cardNumber}}</h3>' +
              '<div class="row">' +
              '<div class="col-md-6">' +
              '<p><strong>Card Holder:</strong> {{$ctrl.card.cardHolderName}}</p>' +
              '<p><strong>Bank:</strong> {{$ctrl.card.bankName}}</p>' +
              '<p><strong>Type:</strong> {{$ctrl.card.cardType}}</p>' +
              '<p><strong>Expiry:</strong> {{$ctrl.card.expiryDate}}</p>' +
              '<p><strong>Status:</strong> <span class="label label-success">{{$ctrl.card.status}}</span></p>' +
              '</div>' +
              '<div class="col-md-6">' +
              '<p><strong>Credit Limit:</strong> ₹{{$ctrl.card.creditLimit | number:0}}</p>' +
              '<p><strong>Available Credit:</strong> ₹{{$ctrl.card.availableCredit | number:0}}</p>' +
              '<p><strong>Outstanding:</strong> ₹{{$ctrl.card.outstandingAmount | number:0}}</p>' +
              '</div>' +
              '</div>' +
              '<div ng-if="$ctrl.card.spendSummary">' +
              '<h4>Monthly Spend Trend</h4>' +
              '<p><strong>Current Month:</strong> ₹{{$ctrl.card.spendSummary.currentMonthSpend | number:0}}</p>' +
              '<p><strong>Last Month:</strong> ₹{{$ctrl.card.spendSummary.lastMonthSpend | number:0}}</p>' +
              '<div class="chart-container">' +
              '<canvas id="trendChart" width="400" height="200"></canvas>' +
              '</div>' +
              '</div>' +
              '</div>',
    controller: ['$scope', '$timeout', function($scope, $timeout) {
      const ctrl = this;
      ctrl.$onChanges = function(changes) {
        if (changes.card && ctrl.card && ctrl.card.spendSummary) {
          $timeout(function() {
            renderTrendChart(ctrl.card.spendSummary.monthlyTrend);
          }, 100);
        }
      };
      function renderTrendChart(trend) {
        const canvas = document.getElementById('trendChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: trend.map(function(t) { return t.month; }),
            datasets: [{
              label: 'Monthly Spend',
              data: trend.map(function(t) { return t.spend; }),
              borderColor: '#337ab7',
              backgroundColor: 'rgba(51, 122, 183, 0.1)',
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false
          }
        });
      }
    }]
  });
})();