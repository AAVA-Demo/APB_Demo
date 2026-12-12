(function() {
  'use strict';
  angular.module('dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIService', 'AuthService', 'CardService', function($scope, $interval, KPIService, AuthService, CardService) {
      var vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      
      function init() {
        AuthService.validateSession().then(function() {
          loadDashboardData();
          var refreshInterval = $interval(function() {
            KPIService.invalidateCache();
            loadKPIs();
          }, 30000);
          $scope.$on('$destroy', function() {
            $interval.cancel(refreshInterval);
          });
        }).catch(function() {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      }
      
      function loadDashboardData() {
        loadKPIs();
        loadCards();
      }
      
      function loadKPIs() {
        KPIService.getDashboardKPIs().then(function(data) {
          vm.kpis = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load KPIs';
          vm.loading = false;
        });
      }
      
      function loadCards() {
        CardService.getUserCards().then(function(cards) {
          vm.cards = cards;
        }).catch(function(err) {
          vm.error = 'Failed to load cards';
        });
      }
      
      init();
    }]);