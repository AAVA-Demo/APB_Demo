angular.module('dashboardModule', [])
  .controller('DashboardController', ['$scope', 'CreditCardService', 'KPICalculatorFactory', function($scope, CreditCardService, KPICalculatorFactory) {
    const vm = this;
    vm.cards = [];
    vm.kpis = {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstanding: 0};
    vm.loading = true;
    vm.error = null;
    function init() {
      CreditCardService.getMockCards()
        .then(cards => {
          vm.cards = cards;
          vm.kpis = KPICalculatorFactory.calculateKPIs(cards);
          vm.loading = false;
        })
        .catch(error => {
          vm.error = 'Failed to load credit card data';
          vm.loading = false;
        });
    }
    init();
  }]);