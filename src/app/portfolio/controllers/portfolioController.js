(function() {
  'use strict';
  angular.module('portfolio.module').controller('portfolioController', PortfolioController);
  PortfolioController.$inject = ['portfolioManagementService', 'authService', '$scope'];
  function PortfolioController(portfolioManagementService, authService, $scope) {
    var vm = this;
    vm.portfolioSummary = null;
    vm.loading = false;
    vm.error = null;
    vm.refreshPortfolio = refreshPortfolio;
    init();
    function init() {
      authService.checkAuthentication().then(function() {
        loadPortfolio();
      }).catch(function(err) {
        vm.error = 'Authentication failed';
      });
    }
    function loadPortfolio() {
      vm.loading = true;
      vm.error = null;
      portfolioManagementService.loadPortfolio().then(function(data) {
        vm.portfolioSummary = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load portfolio';
        vm.loading = false;
      });
    }
    function refreshPortfolio() {
      loadPortfolio();
    }
  }
})();