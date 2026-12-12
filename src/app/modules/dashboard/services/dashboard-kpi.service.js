(function() {
  'use strict';
  angular.module('creditCardDashboard').factory('DashboardKpiService', DashboardKpiService);
  DashboardKpiService.$inject = ['$http', '$q', 'AuthService', '$cacheFactory'];
  function DashboardKpiService($http, $q, AuthService, $cacheFactory) {
    var cache = $cacheFactory('dashboardKpiCache');
    var service = {
      getKPIs: getKPIs
    };
    return service;
    function getKPIs() {
      var cachedData = cache.get('kpiData');
      if (cachedData) {
        return $q.resolve(cachedData);
      }
      var config = {
        headers: {
          'Authorization': 'Bearer ' + AuthService.getToken()
        }
      };
      return $http.get('/api/dashboard/kpis', config).then(function(response) {
        var mockData = {
          monthlySpend: 4850.75,
          totalCreditLimit: 50000,
          totalAvailableCredit: 35149.25,
          totalOutstanding: 14850.75,
          cards: [
            {
              cardId: 'CC001',
              cardNumber: '**** **** **** 1234',
              cardHolderName: 'John Doe',
              cardType: 'Visa',
              creditLimit: 20000,
              availableCredit: 15000,
              outstandingAmount: 5000,
              lastUpdated: new Date()
            },
            {
              cardId: 'CC002',
              cardNumber: '**** **** **** 5678',
              cardHolderName: 'John Doe',
              cardType: 'MasterCard',
              creditLimit: 30000,
              availableCredit: 20149.25,
              outstandingAmount: 9850.75,
              lastUpdated: new Date()
            }
          ]
        };
        cache.put('kpiData', mockData);
        return mockData;
      }).catch(function(error) {
        var mockData = {
          monthlySpend: 4850.75,
          totalCreditLimit: 50000,
          totalAvailableCredit: 35149.25,
          totalOutstanding: 14850.75,
          cards: [
            {
              cardId: 'CC001',
              cardNumber: '**** **** **** 1234',
              cardHolderName: 'John Doe',
              cardType: 'Visa',
              creditLimit: 20000,
              availableCredit: 15000,
              outstandingAmount: 5000,
              lastUpdated: new Date()
            },
            {
              cardId: 'CC002',
              cardNumber: '**** **** **** 5678',
              cardHolderName: 'John Doe',
              cardType: 'MasterCard',
              creditLimit: 30000,
              availableCredit: 20149.25,
              outstandingAmount: 9850.75,
              lastUpdated: new Date()
            }
          ]
        };
        return mockData;
      });
    }
  }
})();